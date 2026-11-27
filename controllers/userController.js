const jwt = require('jsonwebtoken');
const User = require('../models/user');
const crudController = require('./crudController');

function createToken(user) {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error('JWT_SECRET is not configured.');
  return jwt.sign({ id: user._id.toString(), role: user.role }, secret, { expiresIn: process.env.JWT_EXPIRES_IN || '1h' });
}

const controller = crudController(User);

controller.create = async (req, res, next) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json(user.toJSON());
  } catch (error) {
    next(error);
  }
};

controller.update = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'Resource not found' });

    Object.assign(user, req.body);
    await user.save();
    res.json(user.toJSON());
  } catch (error) {
    next(error);
  }
};

controller.signIn = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: typeof email === 'string' ? email.toLowerCase() : email });
    if (!user || typeof password !== 'string' || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    res.json({ token: createToken(user), user: user.toJSON() });
  } catch (error) {
    next(error);
  }
};

controller.signUp = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }
    const normalizedEmail = email.toLowerCase();
    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) return res.status(409).json({ message: 'A user already exists with that email' });
    const user = await User.create({ name, email: normalizedEmail, password, role: 'user' });
    res.status(201).json({ token: createToken(user), user: user.toJSON() });
  } catch (error) {
    next(error);
  }
};

controller.signOut = (req, res) => res.status(204).send();

module.exports = controller;
