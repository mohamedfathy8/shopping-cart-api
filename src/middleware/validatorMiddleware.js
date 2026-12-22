const { validationResult } = require('express-validator');

// @desc    Find and return validation errors from express-validator before reaching the controller
// @route   N/A (Middleware)
// @access  Internal
const validatorMiddleware = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({errors: errors.array()});
  }
  next();
};

module.exports = validatorMiddleware