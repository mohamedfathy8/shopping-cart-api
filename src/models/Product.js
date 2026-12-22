const mongoose = require ('mongoose');


const productSchema = new mongoose.Schema(
    {
    name: {
        type: String,
        required: [true , 'Please add a product name'],
        minlength: [5 , 'Too short product name'],
        maxlength: [100 , 'Too long product name'],
        trim: true
    },
    slug: {
        type: String,
        lowercase: true
    },
    price: {
        type: Number,
        required: [true , 'Please add a product price'],
        min: [0, "Price cannot be negative"],
        max: [200000, "Price is too high"]
    },
    priceAfterDiscount: {
      type: Number,
      min: [0, "Discount price cannot be negative"],
    },
    averageRate: {
        type: Number,
        min: [1 , 'Rating must be above or equal to 1'],
        max: [5 , 'Rating must be below or equal to 5']
    },
    description: {
        type: String, 
        required: [true , 'Please add a product description'],
        minlength: [20 , 'Too short product description'],
        maxlength: [1000 , 'Too long product description']
    },
    category: {
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Category',
        required: [true , 'Please add a category']
    },
    subCategory: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'subCategory'
    },
    brand: {
       type: mongoose.Schema.Types.ObjectId,
       ref: 'brand' 
    },
    sold: {
        type: Number,
        default: 0
    },
    stock: {
        type: Number,
        default: 0,
        required: [true , 'Please add product stock'],
       min: [0, "Stock cannot be negative"]
    },
    rateQuantaty: {
        type: Number,
        default: 0 
    },
    colors: String,
    images: {
        type: String
    },
    coverImage: {
        type: String
    },
},
{
    timestamps: true
},


);
module.exports = mongoose.model('product' , productSchema)
  