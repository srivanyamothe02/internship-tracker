export function notFound(req, res) {
  res.status(404).json({ message: 'Route not found' });
}

export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);
  const status = error.status || 500; // body-parser sets 400 / 413
  if (status >= 500) console.error(error);
  const message = status >= 500 ? 'Something went wrong on the server' : 'Invalid request body';
  res.status(status).json({ message });
}
