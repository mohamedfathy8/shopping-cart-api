const mongoose = require('mongoose');

const reviewSchema = mongoose.Schema({
    comment: {
        type: String,
        required: [true , 'Review comment is required']
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: true
    },
    rating: {
        type: Number,
        min: 1,
        max: 5,
        required: [true , 'Rating value between 1 and 5 is required']
    }
},
    {
        timestamps: true
    }
)

module.exports = mongoose.model('Review', reviewSchema); 