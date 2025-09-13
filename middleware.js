import Listing from "./models/listing.js";
import Review from "./models/review.js";
import { listingSchema } from "./schema.js";

import { reviewSchema } from "./schema.js";
import ExpressError from "./utils/ExpressError.js";

export function validateReview(req, res, next) {
  const { error } = reviewSchema.validate(req.body);
  if (error) {
    const errMsg = error.details.map(el => el.message).join(",");
    throw new ExpressError(400, errMsg);
  }
  next();
}


export function validateListing(req, res, next) {
  const { error } = listingSchema.validate(req.body);
  if (error) {
    const errMsg = error.details.map(el => el.message).join(",");
    throw new ExpressError(400, errMsg);
  }
  next();
}

export function isLoggedIn(req, res, next) {
    if(!req.isAuthenticated()) {
        req.session.redirectUrl = req.originalUrl;
        req.flash("error", "You must be logged in to create new listing!");
        return res.redirect("/login");
    }
    next();
}

export function saveRedirectUrl(req, res, next) {
    if(req.session.redirectUrl) {
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
}

export async function isOnwer(req, res, next) {
    let {id} = req.params;
    let listing = await Listing.findById(id);
    if(!listing.owner.equals(res.locals.currUser._id)) {
        req.flash("error", "You are not the Owner of this listing");
        return res.redirect(`/listings/${id}`);
    }
    next();
}

export async function isReviewAuthor(req, res, next) {
    let {id, reviewId} = req.params;
    let review = await Review.findById(reviewId);
    if(!review.author.equals(res.locals.currUser._id)) {
        req.flash("error", "You are not the author of this review");
        return res.redirect(`/listings/${id}`);
    }
    next();
}

