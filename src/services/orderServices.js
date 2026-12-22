const cartModel = require("../models/cartModel");
const Cart = require("../models/cartModel");
const Product = require("../models/Product");
const User = require("../models/user");
const Order = require("../models/orderModel");
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);
const ApiError = require("../../utils/ApiError");

// @desc Create Order
// @route POST /api/orders
// @access Private/User
const createOrderService = async (userId, shippingAddress, paymentMethod) => {
  const taxPrice = 0;
  const shippingPrice = 0;
  // 1. جلب عربة التسوق الخاصة باليوزر
  const cart = await Cart.findOne({ user: userId }).populate(
    "cartItems.product",
  );

  if (!cart || cart.cartItems.length === 0) {
    throw new ApiError("Cart is empty", 400);
  }

  for (const item of cart.cartItems) {
    if (!item.product) {
      throw new ApiError(
        "One of the products in your cart is no longer available",
        404,
      );
    }
    if (item.product.stock < item.quantity) {
      throw new ApiError(
        `Insufficient stock for ${item.product.name || item.product._id}`,
        400,
      );
    }
  }
  const cartPrice =
    cart.totalPriceAfterDiscount > 0
      ? cart.totalPriceAfterDiscount
      : cart.totalCartPrice;
  const totalOrderPrice = cartPrice + taxPrice + shippingPrice;
  // 2. إنشاء الطلب (مع التأكد من مطابقة اسم orderItems للموديل)
  const order = await Order.create({
    user: userId,
    orderItems: cart.cartItems, // تأكد إنها بـ s زي الموديل
    totalOrderPrice,
    shippingAddress: shippingAddress || "",
    paymentMethod: paymentMethod || "cash",
    isPaid: false,
  });

  const bulkOps = cart.cartItems.map((item) => {
    const productId = item.product._id || item.product;
    return {
      updateOne: {
        filter: { _id: productId, stock: { $gte: item.quantity } },
        update: { $inc: { stock: -item.quantity, sold: item.quantity } },
      },
    };
  });
  await Product.bulkWrite(bulkOps);

  // 3. تفريغ السلة بعد إتمام الطلب بالطريقة الصحيحة من الموديل
  await Cart.findByIdAndDelete(cart._id);

  return order;
};

// @desc    Update order status to paid
// @route   PUT /api/orders/:id/pay
// @access  Private/Admin
const updateOrderToPaid = async (orderId) => {
  const order = await Order.findById(orderId);

  if (!order) {
    throw new ApiError("There is no order for this id", 404);
  }

  order.isPaid = true;
  order.paidAt = Date.now();

  const updatedOrder = await order.save();
  return updatedOrder;
};

// @desc    Update order status to delivered
// @route   PUT /api/orders/:id/deliver
// @access  Private/Admin
const updateOrderToDelivered = async (orderId) => {
  const order = await Order.findById(orderId);

  if (!order) {
    throw new ApiError("There is no order for this id", 404);
  }

  order.isDelivered = true;
  order.deliveredAt = Date.now();

  const updatedOrder = await order.save();
  return updatedOrder;
};

// @desc Get All Orders
// @route GET /api/orders
// @access Private/Admin
const GetAllOrders = async () => {
  return await Order.find({ isDeleted: false }).populate("user", "name email");
};

// @desc Get Orders By Logged User
// @route GET /api/orders/my-orders
// @access Private/User
const getUserOrdersService = async (userId) => {
  const userExists = await User.findById(userId);
  if (!constExists) {
    throw new ApiError("User not found", 404);
  }
  return await Order.find({ user: userId, isDeleted: false }).populate(
    "cartItems.product",
  );
};

// @desc Update Order Status
// @route PUT /api/orders/:id/status
// @access Private/Admin
const updateOrderStatusService = async (orderId, status) => {
  const updatedOrder = await Order.findByIdAndUpdate(
    orderId,
    { status },
    { new: true, runValidators: true },
  );
  if (!updatedOrder) {
    throw new ApiError("Order not found or invalid ID", 404);
  }
  return updatedOrder;
};

// @desc Soft Delete Order
// @route DELETE /api/orders/:id
// @access Private/User or Admin
const softDeleteOrderService = async (orderId) => {
  const deletedOrder = await Order.findByIdAndUpdate(
    orderId,
    { isDeleted: true },
    { new: true },
  );
  if (!deletedOrder) {
    throw new ApiError("Order not found or already deleted", 404);
  }

  return deletedOrder;
};

// @desc   Check Out Session
// @route  DELETE /api/orders/:id
// @access Private/User or Admin
const CheckoutSession = async (cartId, userEmail) => {
  const cart = await Cart.findById(cartId).populate("cartItems.product");
  if (!cart) {
    throw new ApiError("Cart not found", 404);
  }
  if (!cart.cartItems || cart.cartItems.length === 0) {
    throw new ApiError("Cart is empty", 400);
  }
  const basePrice = cart.totalPriceAfterDiscount ?? cart.totalCartPrice;

  if (!basePrice || basePrice <= 0) {
    throw new ApiError("Cart total price must be greater than 0", 400);
  }

  const session = await stripe.checkout.sessions.create({
    success_url: "https://example.com/success",
    cancel_url: "https://example.com/success",
    line_items: [
      {
        price_data: {
          currency: "usd",
          unit_amount: Math.round(basePrice * 100),
          product_data: {
            name: "order_payment",
          },
        },
        quantity: 1,
      },
    ],
    customer_email: userEmail,
    client_reference_id: cartId,
    mode: "payment",
  });
  return session;
};

// @desc   WebHoock CheckOut
// @route  DELETE /api/orders/:id
// @access Private/User or Admin
const webHoockCheckOut = async (rawBody, signature) => {
  const event = stripe.webhooks.constructEvent(
    rawBody,
    signature,
    process.env.WEBHOOK_SECRET,
  );

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const cartId = session.client_reference_id;
    let shippingAddress = {
      street: "N/A",
      city: "N/A",
      phone: "N/A",
    };

    if (session.metadata?.shippingAddress) {
      try {
        const parsed =
          typeof session.metadata.shippingAddress === "string"
            ? JSON.parse(session.metadata.shippingAddress)
            : session.metadata.shippingAddress;

        shippingAddress = {
          street: parsed.street || "N/A",
          city: parsed.city || "N/A",
          phone: parsed.phone || "N/A",
        };
      } catch {}
    }
    const cart = await Cart.findById(cartId);
    if (cart) {
      await createOrderService(cart.user, shippingAddress, "Card", {
        isPaid: true,
        paidAt: Date.now(),
        cartId: cart._id,
      });
    }
  }

  return { received: true };
};

module.exports = {
  createOrderService,
  getUserOrdersService,
  updateOrderStatusService,
  softDeleteOrderService,
  GetAllOrders,
  updateOrderToPaid,
  updateOrderToDelivered,
  CheckoutSession,
  webHoockCheckOut,
};
