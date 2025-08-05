const { CustomAPIError } = require('../errors/custom-error');
const { StatusCodes } = require('http-status-codes');

const errorHandlerMiddleware = (err, req, res, next) => {
  console.log('🌐🌐🐳🐳ERRORTYPE:', typeof err);
  console.log('🌐🌐🐳🐳STRIGIFY:', JSON.stringify(err, null, 2));
  // console.log('🌐🌐🐳🐳NORMAL:', err);

  if (err instanceof CustomAPIError) {
    return res.status(err.statusCode).json({ msg: err.message });
  }

  if (err.name && err.name === 'ValidationError') {
    return res.status(400).json({
      msg: Object.values(err.errors)
        .map((path) => path.message)
        .join(' '),
    });
  }

  if (err.code && err.code === 11000) {
    return res.status(400).json({ msg: 'Email already exists!' });
  }

  if (err.name && err.name === 'CastError') {
    return res.status(400).json({ msg: 'Invalid jobId' });
  }

  return res
    .status(err.status || StatusCodes.INTERNAL_SERVER_ERROR)
    .json({ err });
};

module.exports = errorHandlerMiddleware;
