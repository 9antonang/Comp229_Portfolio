function notFound(req, res) {
  res.status(404).json({ message: 'Resource not found' });
}

function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);
  if (error.name === 'ValidationError') {
    return res.status(400).json({ message: 'Validation failed', errors: error.errors });
  }
  if (error.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid resource ID' });
  }
  if (error.code === 11000) {
    return res.status(409).json({ message: 'Email already exists' });
  }
  console.error(error);
  res.status(500).json({ message: 'Internal server error' });
}

module.exports = { notFound, errorHandler };
