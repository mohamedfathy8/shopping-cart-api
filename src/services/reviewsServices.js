const Reviews = require('../models/reviewsModel')
const ApiError = require('../../utils/ApiError')


// @desc    Create a new product review
// @route   POST /api/reviews
// @access  Private (Logged-in user)
const createReviewService = async(data)=>{
    const existingReview = await Reviews.findOne({
    user: data.user,
    product: data.product,
  });
  if (existingReview) {
throw new ApiError("You have already reviewed this product", 400);  }
    const review = await Reviews.create(data);
    await calcProductRatings(review.product);
    return review;
};

// @desc    Get all reviews for a specific product
// @route   GET /api/products/:productId/reviews
// @access  Public 
const getReviewsByProductService = async(productId)=>{
     const review = await Reviews.find({product: productId}).populate('user' , 'name')
     if (review.length === 0) {
    throw new ApiError("No reviews found for this product yet", 404);
  }
     return review
}

// @desc    Update a specific review by ID
// @route   PUT /api/reviews/:reviewId
// @access  Private (Review owner)
const UpdateReview = async (reviewId, userId, data) => {
    const review = await Reviews.findById(reviewId);
    if (!review){
          throw new ApiError('Review not found', 404);
        }

    // التأكد أن المستخدم هو صاحب التقييم
    if (review.user.toString() !== userId.toString()) {
throw new ApiError("Not authorized to update this review", 403);    }

    review.rating = data.rating || review.rating;
    review.comment = data.comment || review.comment;

    await review.save();
    await calcProductRatings(review.product);
    return review;
};

// @desc    Delete a specific review by ID
// @route   DELETE /api/reviews/:reviewId
// @access  Private (Review owner) 
const deleteReviewService = async (reviewId, userId, userRole) => {
  const review = await Reviews.findById(reviewId);

  if (!review) {
    throw new ApiError("Review not found", 404);
  }

  if (review.user.toString() !== userId.toString() && userRole !== "admin") {
    throw new ApiError("Not authorized to delete this review", 403);
  }

  await review.deleteOne();
  await calcProductRatings(review.product);

  return review;
};

module.exports = {createReviewService , getReviewsByProductService , UpdateReview , deleteReviewService};