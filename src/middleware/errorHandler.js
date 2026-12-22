// Central error handler. Express recognises it by its four parameters.
function errorHandler(err, req, res, _next) {
  let status = err.status || err.statusCode || 500;
  let message = err.message;

  if (err.name === 'ValidationError' || err.name === 'CastError') {
    status = 400;
    message = 'Invalid input';
  } else if (err.code === 11000) {
    status = 409;
    message = 'Resource already exists';
  } else if (status >= 500) {
    console.error(err);
    message = 'Internal server error';
  }

  res.status(status).json({ message });
}

module.exports = errorHandler;
