const { check } = require('express-validator');
const validatorMiddleware = require('../../src/middleware/validatorMiddleware'); 

exports.createProductToCartValidator = [
  check('productId')
    .notEmpty()
    .withMessage('Product is required')
    .bail()
    .isMongoId()
    .withMessage('Invalid Product ID format'),

  check('quantity')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Quantity must be at least 1'),

  check('color')
    .optional()
    .isString()
    .withMessage('Color must be a string'),

  validatorMiddleware,
];

exports.updateCartValidator = [
  check('id')
    .isMongoId()
    .withMessage('Invalid Product ID format'),

  check('quantity')
    .notEmpty()
    .withMessage('Quantity is required')
    .bail()
    .isInt({ min: 1 })
    .withMessage('Quantity must be at least 1'),

  validatorMiddleware,
];

exports.removeCartValidator = [
  check('id')
    .isMongoId()
    .withMessage('Invalid Product ID format'),

  validatorMiddleware,
];

 