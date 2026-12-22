// Express recognises an error handler by its four arguments.
const errorHandler = (err, req, res, next) => {
  if (res.headersSent) return next(err);

  const status = err.status ?? 500;
  if (status === 500) console.error(err);
  res.status(status).json({ message: status === 500 ? 'Server error' : err.message });
};

module.exports = errorHandler;
