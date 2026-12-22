const {check} = require('express-validator')
const validatorMiddleware = require('../../src/middleware/validatorMiddleware')

exports.createReviewValidator = [
    check('comment')
        .optional()
        .bail()
        .isLength({max: 200})
        .withMessage('Comment is too long (max 200 characters)'),
    check('user')    
        .optional()
        .isMongoId()
        .withMessage('Invalid User ID format')
        .bail(),
    check('product')
        .notEmpty()
        .withMessage('Product ID is required')
        .isMongoId()
        .withMessage('Invalid Product ID format')
        .bail(),
    check('rating')
        .notEmpty()
        .withMessage('Rating value is required')
        .bail()
        .isFloat({ min: 1, max: 5 })
        .withMessage('Rating value must be between 1 and 5'),

   validatorMiddleware     
]

exports.getReviewValidator = [
    check('productId')
        .isMongoId()
        .withMessage('Invalid Review ID format'),

    validatorMiddleware    
]

exports.UpdateReviewValidator = [
    check('id')
        .isMongoId()
        .withMessage('Invalid Review ID format'),
    check('comment')
        .optional()
        .bail()
        .isLength({max: 200})
        .withMessage('Comment is too long (max 200 characters)'),
    check('rating')
        .optional() 
        .isFloat({ min: 1, max: 5 })
        .withMessage('Rating value must be between 1 and 5')
        .bail(),

   validatorMiddleware
]

exports.DeleteReviewValidator = [
    check('id')
        .isMongoId()
        .withMessage('Invalid Review ID format'),

   validatorMiddleware
] 