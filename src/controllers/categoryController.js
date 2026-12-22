const CategoryServices = require("../services/categoryServices");
const asyncHandler = require("express-async-handler");

// @desc   create a Category 
// @route  POST api/category
// @access Private/Admin
const CreateCategory = asyncHandler(async (req, res) => {
  const category = await CategoryServices.CreateCategory(req.body);
  res.status(201).json({
    status: 'Success',
    message: 'Category created successfully',
    data: category
  });
});

// @desc   Get All a Category
// @route  GET api/category
// @access public
const GetAllCategory = asyncHandler(async (req, res) => {
  const category = await CategoryServices.GetAllCategory();
  res.status(200).json({
    status: 'Success',
    results: category.length,
    message: "Categories retrieved successfully",
    data: category
  });
});

// @desc   Get Category By Id
// @route  GET api/category
// @access public
const GetCategoryById = asyncHandler(async (req, res) => {
  const category = await CategoryServices.GetCategoryById(req.params.id);
  res.status(200).json({
    status: 'Success',
    message: 'Category retrieved successfully',
    data: category
  });
});

// @desc   Update a category
// @route  POST api/category
// @access Private/Admin
const UpdateCategory = asyncHandler(async (req, res) => {
  const category = await CategoryServices.UpdateCategory(
    req.params.id,
    req.body,
  );
  res.status(200).json({
    status: 'Success',
    message: 'Category updated successfully',
    data: category
  });
});

// @desc   Delete a Category
// @route  DELETE api/category
// @access Private/Admin
const DeleteCategory = asyncHandler(async (req, res) => {
  const category = await CategoryServices.DeleteCategory(req.params.id);
  res.status(200).json({
    status: 'Success',
    message: 'Category deleted successfully',
    data: null
  });
});

module.exports = {
  CreateCategory,
  GetAllCategory,
  GetCategoryById,
  UpdateCategory,
  DeleteCategory,
};
