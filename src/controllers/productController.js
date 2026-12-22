const { json } = require("express");
const ProductServices = require("../services/productServices.js");
require("../models/category.js");
const asyncHandler = require("express-async-handler");

// @desc   Create new product
// @route  POST /api/products
// @access Private
const CreateProduct = asyncHandler(async (req, res) => {
  const product = await ProductServices.CreateProduct(req.body);
  res.status(201).json({
    status: 'Success',
    message: "Product Created Successfully",
    data: product,
});
});

// @desc   Get all products
// @route  GET /api/products
// @access Puplic
const GetProducts = asyncHandler(async (req, res) => {
  const product = await ProductServices.GetProduct();
  res.status(200).json({
    status: 'Success',
    message: 'Products retrieved Successfully',
    data: product});
});

// @desc   Get product by ID
// @route  GET /api/products/:id
// @access Puplic
const GetProductById = asyncHandler(async (req, res) => {
  const product = await ProductServices.GetById(req.params.id);
   res.status(200).json({
    status: 'Success',
    message: "Product retrieved Successfully",
    data: product});
});

// @desc   Update product by ID
// @route  Put /api/products/:id
// @access Private
const UpdateProductById = asyncHandler(async (req, res) => {
  const product = await ProductServices.UpdateProduct(req.params.id, req.body);

  res.status(200).json({
    status: 'Success',
    message: 'Product updated Successfully',
    data: product});
});

// @desc   Delete product by ID
// @route  Delete /api/products/:id
// @access Private
const DeleteProductById = asyncHandler(async (req, res) => {
  const product = await ProductServices.DeleteProduct(req.params.id);

  res.status(200).json({
    status: 'Success',
    message: 'Product deleted Succssefully',
    data: product });
});

// @desc   Get product by  category ID
// @route  GET /api/products/:id
// @access Puplic
const GetProductsByCategory = asyncHandler(async (req, res) => {
  const product = await ProductServices.GetProductsByCategory(
    req.params.categoryId,
  );
  res.status(200).json({
    status: 'Success',
    message: 'Products retrieved successfully',
    data: product});
});

module.exports = {
  GetProducts,
  CreateProduct,
  GetProductById,
  UpdateProductById,
  DeleteProductById,
  GetProductsByCategory,
};
 