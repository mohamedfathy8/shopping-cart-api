const {check} = require('express-validator')
const validatorMiddleware = require('../../src/middleware/validatorMiddleware')

exports.createOrderValidator = [
  check('orderItems')
    .isArray({ min: 1 })
    .withMessage('Order items must be an array and contain at least one item')
    .bail(),

  check('orderItems.*.product')
    .notEmpty()
    .withMessage('Product ID is required for each item')
    .isMongoId()
    .withMessage('Invalid Product ID format')
    .bail(),

  check('orderItems.*.quantity')
    .notEmpty()
    .withMessage('Quantity is required for each item')
    .isInt({ min: 1 })
    .withMessage('Quantity at least must be 1')
    .bail(),

  check('shippingAddress')
    .notEmpty()
    .withMessage('Shipping address is required')
    .isObject()
    .withMessage('Shipping address must be an object')
    .bail(),

  check('shippingAddress.street')
    .notEmpty()
    .withMessage('Street is required')
    .isString()
    .withMessage('Street must be a string')
    .bail(),

  check('shippingAddress.city')
    .notEmpty()
    .withMessage('City is required')
    .isString()
    .withMessage('City must be a string')
    .bail(),

  check('shippingAddress.phone')
    .notEmpty()
    .withMessage('Phone number is required')
    .isMobilePhone(['ar-EG', 'ar-SA']) // يمكنك تعديل نطاق الدول حسب رغبت، أو حذفه لو رقم عادي
    .withMessage('Invalid phone number format')
    .bail(),

  check('paymentMethod')
    .optional()
    .isIn(['Cash', 'Card'])
    .withMessage('Payment method must be either Cash or Card')
    .bail(),

  validatorMiddleware,
];


exports.updateOrderValidator = [
  check('id')
    .isMongoId()
    .withMessage('Invalid Order ID format'),
  
  check('status')
    .notEmpty()
    .withMessage('Order status is required')
    .isIn(['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'])
    .withMessage('Invalid order status'),
  
  validatorMiddleware,
]; 

exports.orderIdValidator = [
  check('id')
    .isMongoId()
    .withMessage('Invalid Order ID format'),
  validatorMiddleware,
];

exports.checkoutSessionValidator = [
  check('cartId')
    .isMongoId()
    .withMessage('Invalid Cart ID format'),
  validatorMiddleware,
];