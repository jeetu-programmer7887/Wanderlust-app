const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const {isLoggedIn, isOnwer, validateListing} = require("../middleware.js"); //middlewares

const listingController = require("../controllers/listings.js");

//for file upload to cloud
const multer  = require('multer');
const {storage} = require("../cloudConfig.js");
const upload = multer({ storage });



//router.route implementation
router
    .route("/")
    .get(wrapAsync(listingController.index)) //Index route
    .post( 
        isLoggedIn, 
        upload.single("listing[image]"), 
        validateListing, 
        wrapAsync(listingController.createListing)
    );


// New route
router.get("/new", isLoggedIn, listingController.renderNewForm);

router
    .route("/:id")
    .get(wrapAsync(listingController.showLisiting)) //show listings
    .put(isLoggedIn, 
        isOnwer, 
        upload.single("listing[image]"),
        validateListing, 
        wrapAsync(listingController.updateListing)) //for updating listings
    .delete(isLoggedIn, isOnwer, wrapAsync(listingController.destroyListing)); //for deleting listing


// Edit route
router.get("/:id/edit", isLoggedIn, isOnwer, wrapAsync(listingController.renderEditForm));

module.exports = router;
