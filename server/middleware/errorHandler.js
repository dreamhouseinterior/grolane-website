// Wraps async route handlers so a thrown error goes to the error handler
// instead of crashing the Node process (Express 4 does not do this itself).
export const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

export const notFound = (req, res) => res.status(404).json({ message: 'Route not found' });

// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, req, res, next) => {
  if (res.headersSent) return next(err);

  if (err.name === 'CastError') return res.status(400).json({ message: 'Invalid ID' });
  if (err.type === 'entity.parse.failed') return res.status(400).json({ message: 'Invalid JSON' });
  if (err.type === 'entity.too.large') return res.status(413).json({ message: 'Request too large' });

  const status = err.status && err.status < 600 ? err.status : 500;
  if (status >= 500) console.error('[error]', req.method, req.originalUrl, err);
  // never leak internals or stack traces to the browser
  res.status(status).json({ message: status >= 500 ? 'Something went wrong. Please try again.' : err.message });
};