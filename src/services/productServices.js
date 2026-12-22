const Product = require('../models/Product')
const ApiError = require('../../utils/ApiError')

// @desc   Create new product
// @route  POST /api/products
// @access Private
const CreateProduct = async(data)=>{
    const product = await Product.create(data)
    return product
}

// @desc   Get all products
// @route  GET /api/products
// @access Puplic
const GetProduct = async()=>{
    return await Product.find().populate('category' , 'name')
}

// @desc   Get product by ID
// @route  GET /api/products/:id
// @access Puplic
const GetById = async(id)=>{
     const product = await Product.findById(id).populate('category' , 'name')
   if (!product) {
        throw new ApiError('Product not found' , 404);
    }
    return product
}

// @desc   Update product by ID
// @route  Put /api/products/:id
// @access Private
const UpdateProduct = async(id , updateData)=>{
    const product = await Product.findByIdAndUpdate(id , updateData , {
        new: true,
        runValidators: true
    }).populate('category' , 'name')
    if(!product){
        throw new ApiError('Product not found' , 404)
    }
    return product
}

// @desc   Delete product by ID
// @route  Delete /api/products/:id
// @access Private
const DeleteProduct = async(id)=>{
    const product = await Product.findByIdAndDelete(id)
    if(!product){
        throw new ApiError('Product not found' , 404)
    }
    return product
}

// @desc   Get product by  category ID
// @route  GET /api/products/:id
// @access Puplic
const GetProductsByCategory = async (categoryId) => {
    const product = await Product.find({ category: categoryId }).populate('category', 'name');
    if (product.length === 0) {
        throw new ApiError('No products found for this category', 404);
    }
     return product
}

module.exports = {CreateProduct , GetProduct , GetById , UpdateProduct ,DeleteProduct , GetProductsByCategory} 