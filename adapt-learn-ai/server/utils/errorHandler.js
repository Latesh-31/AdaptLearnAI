class AppError extends Error {
  constructor(code, message, statusCode = 400) {
    super(message);
    this.code = code;
    this.statusCode = statusCode;
  }
}

const errorResponse = (code, message, statusCode = 400) => {
  return {
    error: {
      code,
      message,
    },
  };
};

const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = {
  AppError,
  errorResponse,
  asyncHandler,
};
