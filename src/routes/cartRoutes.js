const express = require('express')
const router = express.Router()
const {createProductToCartValidator , updateCartValidator , removeCartValidator , getCartValidator} = require('../../utils/validations/CartValidations')

const {getCart , addToCart , DeleteCart , ChangeProductQuantity , clearCart} = require('../controllers/cartController')
const { protect } = require('../middleware/authMiddleware')

router.post('/' ,  protect  , createProductToCartValidator , addToCart)
router.get('/' , protect , getCart)
router.delete('/' , protect , createProductToCartValidator , clearCart)
router.delete('/:id' ,  protect ,removeCartValidator , DeleteCart )
router.put('/:id' ,  protect , updateCartValidator , ChangeProductQuantity)

module.exports = router 