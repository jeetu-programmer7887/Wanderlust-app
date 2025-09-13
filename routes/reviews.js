const express = require("express");
const router = express.Router({ mergeParams: true }); 
// mergeParams is IMPORTANT so we can access :id from /listings/:id/reviews

const wrapAsync = require("../utils/wrapAsync.js");
// Middleware for validation
const { validateReview, isLoggedIn, isReviewAuthor } = require("../middleware.js");

//MVC(model, views, Controller) route
const reviewController = require("../controllers/reviews.js");

// Create Review
router.post("/",isLoggedIn, validateReview, wrapAsync(reviewController.createReview));

// Delete Review
router.delete("/:reviewId", isLoggedIn, isReviewAuthor, wrapAsync(reviewController.destroyReview));

module.exports = router;
