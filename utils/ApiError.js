
// @desc    Custom error class for handling operational API errors with status codes
// @route   N/A (Utility Class)
// @access  Internal
class ApiError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith("4") ? "fail" : "error";
    this.isOperational = true; 
  }
}

module.exports = ApiError; 