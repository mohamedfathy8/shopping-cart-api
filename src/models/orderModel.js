const mongoose = require('mongoose');

const orderSchema = mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    orderItems: [{
        product: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'Product'
        },
        quantity: {
            type: Number,
            required: true
        },
        price: {
            type: Number
        },
        color: {
            type: String
        },
    }],
    shippingAddress: {
        street: {type: String , required: true},
        city: {type: String , required: true},
        phone: {type: String , required: true},
    },
     taxPrice: {
        type: Number,
        default: 0
    },
    totalOrderPrice: {
        type: Number
    },
    paymentMethod: {
        type: String,
        enum: ['Cash' , 'Card'],
        default: 'Cash'
    },
    isPaid: {
        type: Boolean,
        default: false
    },
    paidAt: Date ,

    status: {
        type: String,
        enum: ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'],
        default: 'Pending'
    },
    isDelivered: {
    type: Boolean,
    default: false
},
shippingPrice: {
  type: Number,
  default: 0,
},
    deliveredAt : Date,
},
    { 
        timestamps: true
    }
);
module.exports = mongoose.model('Order', orderSchema); 