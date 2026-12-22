const { model } = require('mongoose')
const Category = require('../models/category')
const ApiError = require('../../utils/ApiError')

// @desc   create a Category 
// @route  POST api/category
// @access Private/Admin
const CreateCategory = async(data)=>{
    return await Category.create(data)
}

// @desc   Get All a Category
// @route  GET api/category
// @access public
const GetAllCategory = async()=>{
    return await Category.find() 
}

// @desc   Get Category By Id
// @route  GET api/category
// @access public
const GetCategoryById = async(id)=>{
    const category = await Category.findById(id)
      if(!category){
        throw new ApiError("Category not found", 404);        
    }
        return category
}

// @desc   Update a category
// @route  POST api/category
// @access Private/Admin
const UpdateCategory = async(id , updateData)=>{
    const category = await Category.findByIdAndUpdate(id , updateData , {
        new: true,
        runValidators: true
    })
    if(!category){
        throw new ApiError("Category not found", 404);        
    }
    return category;
}

// @desc   Delete a Category
// @route  DELETE api/category
// @access Private/Admin
const DeleteCategory = async(id)=>{
    const category = await Category.findByIdAndDelete(id)
    if(!category){
        throw new ApiError("Category not found", 404);        
    }
    return category;
}

module.exports = {CreateCategory , GetAllCategory ,GetCategoryById , UpdateCategory , DeleteCategory};