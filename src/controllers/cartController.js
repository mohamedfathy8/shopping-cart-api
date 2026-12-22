const CartServices = require("../services/cartServices");
const asyncHandler = require("express-async-handler");

// @desc Get Cart By Logged User
// @route GET /api/cart
// @access Private/User
const getCart = asyncHandler(async (req, res) => {
  const cart = await CartServices.getCart(req.user._id);
 res.status(200).json({
    status: 'success',
    message: 'Cart fetched successfully',
    data: cart,
  });
});

// @desc Add Product To Cart
// @route POST /api/cart
// @access Private/User
const addToCart = asyncHandler(async (req, res) => {
  const addCart = await CartServices.addToCart(req.user._id, req.body);
  res.status(201).json({
    status: 'success',
    message: 'Product added to cart successfully',
    data: addCart});
});

// @desc Delete Product From Cart
// @route DELETE /api/cart/:id
// @access Private/User
const DeleteCart = asyncHandler(async (req, res) => {
  const Delete = await CartServices.removeFromCart(req.user._id, req.params.id);
  res.status(200).json({
    status: 'success',
    message: 'Product removed from cart successfully',
    data: Delete});
});

// @desc Change Product Quantity in Cart
// @route PUT /api/cart/:id
// @access Private/User
const ChangeProductQuantity = asyncHandler(async (req, res) => {
  const ChangeProduct = await CartServices.ChangeProductQuantity(
    req.params.id,
    req.body.quantity,
    req.user._id,
  );
  res.status(200).json({ 
    status: 'success',
    message: 'Product quantity updated successfully',
    data: ChangeProduct});
}); 

// @desc    Clear logged-in user cart
// @route   DELETE /api/cart
// @access  Private/User
const clearCart = asyncHandler(async (req, res) => {
  const cart = await CartServices.clearCart(req.user._id);

  res.status(200).json({
    status: 'success',
    message: 'Cart cleared successfully',
    data: cart,
  });
});

module.exports = { getCart, addToCart, DeleteCart, ChangeProductQuantity , clearCart };
