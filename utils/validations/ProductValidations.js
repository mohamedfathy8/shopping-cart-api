const { check } = require('express-validator');
const validatorMiddleware = require('../../src/middleware/validatorMiddleware')

exports.createProductValidator = [
    check('name')
        .notEmpty()
        .withMessage('Please add a product name')
        .bail()
        .isLength({min: 5, max: 100})
        .withMessage('Product name must be between 5 and 100 characters'),
    check('price')
        .notEmpty()
        .withMessage('Please add a product price')
        .bail()
        .isFloat({min: 0, max: 200000})
        .withMessage('Product price must be a valid number between 0 and 200000'),
        check("priceAfterDiscount")
        .optional()
        .isFloat({ min: 0 })
        .withMessage("Price after discount must be a positive number"),
    check('description')
        .notEmpty()
        .withMessage('Please add a product description')
        .bail()
        .isLength({min: 20, max: 1000})
        .withMessage('Product description must be between 20 and 1000 characters'),
    check('category')
        .notEmpty()
        .withMessage('Please add a category')
        .bail()
        .isMongoId()
        .withMessage('Invalid category ID format'),
    check("subCategory")
        .optional()
        .isMongoId()
        .withMessage("Invalid subCategory ID format"),
    check("brand")
        .optional()
        .isMongoId()
        .withMessage("Invalid brand ID format"),
    check('stock')   
        .optional()
        .isNumeric()
        .withMessage('Stock must be a number')
        .bail()
        .isInt({ min: 0 })
        .withMessage('Stock must be a non-negative integer'), 
   check("colors")
    .optional()
    .isArray()
    .withMessage("Colors must be an array of strings"),

  check("coverImage")
    .optional()
    .isString()
    .withMessage("Cover image must be a string"),

  check("images")
    .optional()
    .isArray()
    .withMessage("Images must be an array of strings"),

  validatorMiddleware,
];

exports.getProductValidator = [
    check('id')
        .isMongoId()
        .withMessage('Invalid Product ID format'),
        
  validatorMiddleware
];

exports.updateProductValidator = [
  check("id").isMongoId()
    .withMessage("Invalid Product ID format"),
  check("name")
    .optional()
    .isLength({ min: 5, max: 100 })
    .withMessage("Product name must be between 5 and 100 characters"),
  check("price")
    .optional()
    .isFloat({ min: 0, max: 200000 })
    .withMessage("Product price must be a valid number"),
  check("description")
    .optional()
    .isLength({ min: 20, max: 1000 })
    .withMessage("Product description must be between 20 and 1000 characters"),
  check("category")
    .optional()
    .isMongoId()
    .withMessage("Invalid category ID format"),
  check("stock")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Stock must be a non-negative integer"),
  validatorMiddleware,
];

exports.deleteProductValidator = [
    check('id')
        .isMongoId()
        .withMessage('Invalid Product ID format'),

  validatorMiddleware
]; 