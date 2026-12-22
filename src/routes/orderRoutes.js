const express = require('express')
const router = express.Router()
const {CreateOrder , GetAllOrder , GetMyOrders , updateOrderToPaid , updateOrderToDelivered , UpdateOrderStatus , SoftDeleteOrder , webHoockCheckOut,  CheckoutSession} = require('../controllers/orderController')
const {createOrderValidator , updateOrderValidator , orderIdValidator , checkoutSessionValidator} = require('../../utils/validations/OrderValidations')
const { protect } = require('../middleware/authMiddleware')


router.get('/my-orders', protect , GetMyOrders)
router.post('/webhook', webHoockCheckOut);
router.post('/',  protect , createOrderValidator , CreateOrder)
router.get('/' ,protect, GetAllOrder)
router.get('/checkout-session/:cartId', protect , checkoutSessionValidator , CheckoutSession);
router.put("/:id/pay", protect , orderIdValidator , updateOrderToPaid);
router.put("/:id/deliver", protect , orderIdValidator , updateOrderToDelivered);
router.patch('/:id' , protect , orderIdValidator , SoftDeleteOrder)
router.put('/:id' , protect, updateOrderValidator , UpdateOrderStatus)


module.exports = router
 