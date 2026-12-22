const {check} = require('express-validator')
const validatorMiddleware = require('../../src/middleware/validatorMiddleware')

exports.createCategoryValidator = [
  check('name')
    .notEmpty()
    .withMessage('Category name is required')
    .bail()
    .isLength({ min: 3, max: 50 })
    .withMessage('Category name must be between 3 and 50 characters'),

  check('description')
    .notEmpty()
    .withMessage('Category description is required')
    .bail()
    .isLength({ max: 200 })
    .withMessage('Description must not exceed 200 characters'),

  validatorMiddleware,
];

exports.getCategoryValidator = [
  check('id')
    .isMongoId()
    .withMessage('Invalid Category ID format'),

  validatorMiddleware,
];

exports.updateCategoryValidator = [
  check('id')
    .isMongoId()
    .withMessage('Invalid Category ID format')
    .bail(),

  check('name')
    .optional()
    .isLength({ min: 3, max: 50 })
    .withMessage('Category name must be between 3 and 50 characters'),

  check('description')
    .optional()
    .notEmpty()
    .withMessage('Category description cannot be empty')
    .bail()
    .isLength({ max: 200 })
    .withMessage('Description must not exceed 200 characters'),

  validatorMiddleware,
];

exports.deleteCategoryValidator = [
  check('id')
    .isMongoId()
    .withMessage('Invalid Category ID format'),

  validatorMiddleware,
];