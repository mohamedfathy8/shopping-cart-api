const Order = require("../services/orderServices");
const asyncHandler = require("express-async-handler");

// @desc   Create Order
// @route  POST /api/orders
// @access Private/User
const CreateOrder = asyncHandler(async (req, res) => {
  const Create = await Order.createOrderService(
    req.user._id,
    req.body.shippingAddress,
    "Cash",
  );
  res.status(201).json({
    status: "Success",
    message: "Order created successfully",
    data: Create,
  });
});

// @desc   Get All Orders
// @route  GET /api/orders
// @access Private/Admin
const GetAllOrder = asyncHandler(async (req, res) => {
  const orders = await Order.GetAllOrders();
  res.status(200).json({
    status: "Success",
    results: orders.length,
    message: "Orders retrieved successfully",
    data: orders,
  });
});

// @desc   Get Orders By Logged User
// @route  GET /api/orders/my-orders
// @access Private/User
const GetMyOrders = asyncHandler(async (req, res) => {
  const myOrder = await Order.getUserOrdersService(req.user._id);
  res.status(200).json({
    status: "Success",
    results: myOrder.length,
    message: "User orders retrieved successfully",
    data: myOrder,
  });
});

// @desc   Update Order Status
// @route  PUT /api/orders/:id/status
// @access Private/Admin
const UpdateOrderStatus = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const UpdateOrder = await Order.updateOrderStatusService(id, status);
  res.status(200).json({
    status: "Success",
    message: "Order status updated successfully",
    data: UpdateOrder,
  });
});

// @desc   Soft Delete Order
// @route  DELETE /api/orders/:id
// @access Private/User or Admin
const SoftDeleteOrder = asyncHandler(async (req, res) => {
  const DeleteOrder = await Order.softDeleteOrderService(req.params.id);
  res.status(200).json({
    status: "Success",
    message: "Order deleted successfully",
    data: DeleteOrder,
  });
});

// @desc    Update order status to paid
// @route   PUT /api/orders/:id/pay
// @access  Private/Admin
const updateOrderToPaid = asyncHandler(async (req, res) => {
  const updateOrder = await Order.updateOrderToPaid(req.params.id);
  res.status(200).json({
    status: "Success",
    message: "Order marked as paid successfully",
    data: updateOrder,
  });
});

// @desc    Update order status to delivered
// @route   PUT /api/orders/:id/deliver
// @access  Private/Admin
const updateOrderToDelivered = asyncHandler(async (req, res) => {
  const updateOrder = await Order.updateOrderToDelivered(req.params.id);
  res.status(200).json({
    status: "Success",
    message: "Order marked as delivered successfully",
    data: updateOrder,
  });
});

// @desc   Check Out Session
// @route  DELETE /api/orders/:id
// @access Private/User or Admin
const CheckoutSession = asyncHandler(async (req, res) => {
  const cartId = req.params.cartId || req.params.id;
  const userEmail = req.user?.email;
  const checkout = await Order.CheckoutSession(cartId, userEmail);
  res.status(200).json({
    status: "Success",
    message: "Checkout session created successfully",
    data: checkout,
  });
});

// @desc   WebHoock CheckOut
// @route  DELETE /api/orders/:id
// @access Private/User or Admin
const webHoockCheckOut = asyncHandler(async (req, res) => {
  const signature = req.headers["stripe-signature"];
  const result = await Order.webHoockCheckOut(req.body, signature);
  res.status(200).json({
    status: "Success",
    message: "Webhook processed successfully",
    data: result,
  });
});

module.exports = {
  CreateOrder,
  GetAllOrder,
  GetMyOrders,
  UpdateOrderStatus,
  SoftDeleteOrder,
  updateOrderToPaid,
  updateOrderToDelivered,
  webHoockCheckOut,
  CheckoutSession,
};
