const ERROR_CODES = {
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  AUTH_INVALID_CREDENTIALS: 'AUTH_001',
  AUTH_USER_EXISTS: 'AUTH_002',
  AUTH_MISSING_FIELDS: 'AUTH_003',
  AUTH_TOKEN_INVALID: 'AUTH_004',
  AUTH_TOKEN_EXPIRED: 'AUTH_005',
  SERVER_ERROR: 'SERVER_001',
  DATABASE_ERROR: 'DATABASE_001',
};

const errorResponse = (code, message, details = null) => {
  const response = {
    error: {
      code,
      message,
    }
  };
  
  if (details) {
    response.error.details = details;
  }
  
  return response;
};

module.exports = { ERROR_CODES, errorResponse };
