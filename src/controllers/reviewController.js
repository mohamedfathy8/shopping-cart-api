const { models } = require("mongoose");
const Review = require("../services/reviewsServices");
const asyncHandler = require("express-async-handler");

// @desc    Create a new product review
// @route   POST /api/reviews
// @access  Private (Logged-in user)
const CreateReview = asyncHandler(async (req, res) => {
  // حط الـ user والـ product من المكان الصح
  req.body.user = req.user._id;

  const review = await Review.createReviewService(req.body);
  res.status(201).json({
    status: "success",
    message: "Review created successfully",
    data: review,
  });
});

// @desc    Update a specific review by ID
// @route   PUT /api/reviews/:reviewId
// @access  Private (Review owner)
const UpdateReview = asyncHandler(async (req, res) => {
  const review = await Review.UpdateReview(
    req.params.id,
    req.user._id,
    req.body,
  );
 res.status(200).json({
    status: "success",
    message: "Review updated successfully",
    data: review,
  });
});

// @desc    Get all reviews for a specific product
// @route   GET /api/products/:productId/reviews
// @access  Public 
const GetReview = asyncHandler(async (req, res) => {
  const review = await Review.getReviewsByProductService(
    req.params.productId,
  );
res.status(200).json({
    status: "success",
    results: review.length,
    message: "Reviews retrieved successfully",
    data: review,
  });});

// @desc    Delete a specific review by ID
// @route   DELETE /api/reviews/:reviewId
// @access  Private (Review owner) 
const DeleteReview = asyncHandler(async (req, res) => {
  const deletedReview = await Review.deleteReviewService(req.params.id, req.user._id, req.user.role);
res.status(200).json({
    status: "success",
    message: "Review deleted successfully",
    data: deletedReview,
  });
});

module.exports = { CreateReview, GetReview, UpdateReview, DeleteReview };
