const express = require('express');
const cors = require('cors');
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const contactRoutes = require('./routes/contactRoutes');
const projectRoutes = require('./routes/projectRoutes');
const qualificationRoutes = require('./routes/qualificationRoutes');
const userRoutes = require('./routes/userRoutes');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');
const User = require('./models/user');

const app = express();
const HTTP_PORT = process.env.PORT || 8080;
const mongoUri = process.env.MONGODB_URI;
const clientDistPath = path.join(__dirname, 'client', 'dist');

app.use(cors());
app.use(express.json());

app.use(express.static(clientDistPath));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' });
});

app.use('/api/contacts', contactRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/qualifications', qualificationRoutes);
app.use('/api/educations', qualificationRoutes);
app.use('/api/users', userRoutes);
app.use('/api/auth', userRoutes);

app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api/')) return next();
  res.sendFile(path.join(clientDistPath, 'index.html'), (error) => {
    if (error) next();
  });
});

app.use(notFound);
app.use(errorHandler);

async function startServer() {
  if (process.env.NODE_ENV === 'production') {
    const required = ['MONGODB_URI', 'JWT_SECRET', 'ADMIN_EMAIL', 'ADMIN_PASSWORD'];
    const missing = required.filter((name) => !process.env[name]);
    if (missing.length) {
      throw new Error(`Missing production environment variables: ${missing.join(', ')}`);
    }
  }

  if (!mongoUri) {
    throw new Error('MONGODB_URI is not configured. Add it to a .env file before starting the server.');
  }

  await mongoose.connect(mongoUri, { dbName: process.env.MONGODB_DATABASE || 'Portfolio' });
  console.log(`Connected to MongoDB database "${mongoose.connection.name}"`);

  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@portfolio.com').toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || 'Admin123!';
  const admin = await User.findOne({ email: adminEmail });
  if (!admin) {
    await User.create({
      name: 'Portfolio Administrator',
      email: adminEmail,
      password: adminPassword,
      role: 'admin'
    });
  } else if (admin.role !== 'admin') {
    admin.role = 'admin';
    await admin.save();
  }
  console.log(`Administrator account ready: ${adminEmail}`);

  app.listen(HTTP_PORT, () => {
    console.log(`Ready to handle requests on port ${HTTP_PORT}`);
  });
}

if (require.main === module) {
  startServer().catch((error) => {
    console.error(`Unable to start server: ${error.message}`);
    process.exitCode = 1;
  });
}

module.exports = { app, startServer };
