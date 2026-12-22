const express = require('express');
const router = express.Router();
const {CreateReview , GetReview , UpdateReview , DeleteReview} = require('../controllers/reviewController');
const {createReviewValidator , UpdateReviewValidator , getReviewValidator , DeleteReviewValidator} = require('../../utils/validations/ReviewValidations')
const { protect } = require('../middleware/authMiddleware')


router.post('/' ,  protect , createReviewValidator , CreateReview)
router.get('/product/:productId',  protect , getReviewValidator , GetReview);
router.put('/:id',  protect , UpdateReviewValidator ,UpdateReview);
router.delete('/:id',  protect , DeleteReviewValidator , DeleteReview)

module.exports = router; 