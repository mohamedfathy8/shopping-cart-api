const Cart = require('../models/cartModel')
const Product = require('../models/Product')
const ApiError = require('../../utils/ApiError')


// @desc Get Cart By Logged User
// @route GET /api/cart
// @access Private/User
const getCart = async (userId) => {
    const cart = await Cart.findOne({ user: userId }).populate('cartItems.product');
    if (!cart) {
    
        throw new ApiError('Cart not found for this user', 404);    }
    
    return cart;
};

// @desc Add Product To Cart
// @route POST /api/cart
// @access Private/User
const addToCart = async (userId, body) => {
    const prodId = body.productId;
    const qty = body.quantity || 1;

    const product = await Product.findById(prodId);
    if (!product) {
        throw new ApiError('Product not found', 404);    }

    // التحقق من توفر الكمية المطلوبة في المخزون قبل التعديل
    if (product.stock < qty) {
        throw new ApiError('Sorry, the requested quantity is not available in stock', 400);    }

    let cart = await Cart.findOne({ user: userId });

    if (!cart) {
        cart = await Cart.create({
            user: userId,
            cartItems: [{ product: prodId, quantity: qty, price: product.price }],
            totalCartPrice: product.price * qty
        });
    } else {
        if (!cart.cartItems) {
            cart.cartItems = [];
        }
    // البحث هل المنتج موجود مسبقًا داخل السلة أم لا
        const itemsIndex = cart.cartItems.findIndex(item => item.product.toString() === prodId);
        
        if (itemsIndex > -1) {
    // زيادة الكمية إذا كان المنتج موجودًا بالفعل في السلة        
            cart.cartItems[itemsIndex].quantity += qty;
        } else {
    // إضافة عنصر جديد إلى مصفوفة منتجات السلة        
            cart.cartItems.push({ product: prodId, quantity: qty, price: product.price });
        }
    // إعادة حساب السعر الإجمالي للسلة بعد التحديث    
        cart.totalCartPrice = cart.cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
        
        await cart.save();
    }

    // خصم الكمية من مخزون المنتج الأساسي وحفظه
    product.stock -= qty;
    await product.save();

    return cart;
};

// @desc Delete Product From Cart
// @route DELETE /api/cart/:productId
// @access Private/User
const removeFromCart = async (userId, productId) => {
    const cart = await Cart.findOne({ user: userId });
    if (!cart) {
    throw new ApiError('Cart not found', 404);    }
         // البحث عن العنصر المطلوب حذفه لإرجاع كميته إلى المخزون
    const itemToRemove = cart.cartItems.find((item )=> item.product.toString() === productId);
    
    if (itemToRemove) {
        const product = await Product.findById(productId);
        if (product) {
            // إرجاع كمية المنتج المحذوف إلى المخزون الأساسي
            product.stock += itemToRemove.quantity;
            await product.save();
        }
    }
        // استبعاد المنتج من السلة وإعادة حساب الإجمالي
    cart.cartItems = cart.cartItems.filter((item) => item.product.toString() !== productId);
    cart.totalCartPrice = cart.cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    
    await cart.save();
    return cart;
};

// @desc Change Product Quantity in Cart
// @route PUT /api/cart/:productId
// @access Private/User
const ChangeProductQuantity = async (productId, quantity, userId) => {
    const cart = await Cart.findOne({ user: userId });
    if (!cart) {
        throw new ApiError('Cart not found', 404);
    }
    // البحث عن المنتج داخل السلة
    const item = cart.cartItems.find(item => item.product.toString() === productId);
    if (!item) {
       throw new ApiError('Product not found in cart', 404);
    }
    // التحقق من أن الكمية الجديدة أكبر من الصفر
    const newQuantity = Number(quantity);
    if (newQuantity <= 0) {
       throw new ApiError('Quantity must be greater than 0', 400);
    }

    // حساب الفرق بين الكمية الجديدة والقديمة
    const quantityDifference = newQuantity - item.quantity;

    //  تحديث الـ Stock الخاص بالمنتج
    const product = await Product.findById(productId);
    if (!product) {
        throw new ApiError('Product not found', 404);    }

    // لو الزيادة أكبر من المتاح في المخزون
    if (quantityDifference > 0 && product.stock < quantityDifference) {
        throw new ApiError('Requested quantity is not available in stock', 400);
    }

    // خصم أو إرجاع الفرق في المخزون
    product.stock -= quantityDifference;
    await product.save();

    // تحديث الكمية في العربة
    item.quantity = newQuantity;

    // إعادة حساب السعر الإجمالي للعربة
    cart.totalCartPrice = cart.cartItems.reduce((acc, currItem) => acc + (currItem.price * currItem.quantity), 0);
    
    await cart.save();

    return cart;
};

// @desc clear Cart
// @route Delete /api/cart
// @access Private/User
const clearCart = async (userId) => {
  const cart = await Cart.findOne({ user: userId });
  if (!cart) {
    throw new ApiError("Cart not found for this user", 404);
  }

  for (const item of cart.cartItems) {
    const product = await Product.findById(item.product);
    if (product) {
      product.stock += item.quantity;
      await product.save();
    }
  }

  cart.cartItems = [];
  cart.totalCartPrice = 0;
  cart.totalPriceAfterDiscount = undefined;

  await cart.save();
  return cart;
};

module.exports = {getCart , addToCart , removeFromCart , ChangeProductQuantity , clearCart}; 