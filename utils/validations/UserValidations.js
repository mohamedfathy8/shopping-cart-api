const { check } = require('express-validator');
const validatorMiddleware = require('../../src/middleware/validatorMiddleware')

exports.createUserValidator = [
    check('name')
        .notEmpty()
        .withMessage('User name is required')
        .bail()
        .isLength({min: 3})
        .withMessage('User name must be at least 3 characters long'),
    
    check('password')   
        .notEmpty()
        .withMessage('Password is required')
        .bail()
        .isLength({min: 12}) 
        .withMessage('Password must be at least 12 characters long'),
    
    check('email')  
        .notEmpty()
        .withMessage('Email is required')
        .bail()
        .isEmail()
        .withMessage('Invalid email address'),

    check('role')      
        .optional()
        .isIn(['user', 'admin'])
        .withMessage('Role must be either user or admin'),

    validatorMiddleware    
]

exports.loginValidator = [
    check('email')
        .notEmpty()
        .withMessage('Please add an email')
        .bail()
        .isEmail()
        .withMessage('Invalid email address'),

    check('password')
        .notEmpty()
        .withMessage('Please add a password')
        .bail()
        .isLength({ min: 12 })
        .withMessage('Password must be at least 12 characters long'),
    
    validatorMiddleware    
]


exports.updateUserValidator = [
        check('name')
        .optional()
        .isLength({ min: 3 })
        .withMessage('User name must be at least 3 characters long')
        .bail(),

    check('email')
        .optional()
        .isEmail()
        .withMessage('Invalid email address')
        .bail(),

    check('password')
        .optional()
        .bail()
        .isLength({min: 12})
        .withMessage('Password must be at least 12 characters long'),   

    check('role')
        .optional()
        .isIn(['user', 'admin'])
        .withMessage('Role must be either user or admin')
        .bail(),

  validatorMiddleware,
];

exports.deleteUserValidator = [
    check('id')
        .isMongoId()
        .withMessage('Invalid User ID format'),

  validatorMiddleware,
];

exports.changePasswordValidator = [
  check('currentPassword')
    .notEmpty()
    .withMessage('Current password is required'),

  check('newPassword')
    .notEmpty()
    .withMessage('New password is required')
    .bail()
    .isLength({ min: 12 })
    .withMessage('New password must be at least 12 characterslong'),

  validatorMiddleware,
];

exports.forgotPasswordValidator = [
    check('email')
        .notEmpty()
        .withMessage('Email is required')
        .isEmail()
        .withMessage('Invalid email address'),
    validatorMiddleware 
];
exports.resetPasswordValidator = [
  check('email')
    .notEmpty()
    .withMessage('Email is required')
    .bail()
    .isEmail()
    .withMessage('Invalid email address'),

  check('newPassword')
    .notEmpty()
    .withMessage('New password is required')
    .bail()
    .isLength({ min: 12 })
    .withMessage('Password must be at least 12 characters long'),

  validatorMiddleware,
];

exports.verifyResetCodeValidator = [
    check('email')
        .notEmpty()
        .withMessage('Email is required')
        .isEmail()
        .withMessage('Invalid email address'),
    
    check('resetCode')
        .notEmpty()
    .withMessage('Reset code is required')
    .bail()
    .isNumeric()
    .withMessage('Reset code must be numeric')
    .bail()
    .isLength({ min: 6, max: 6 })
    .withMessage('Reset code must be 6 digits'),
    validatorMiddleware 
];
