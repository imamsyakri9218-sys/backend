const express = require("express");
const router = express.Router();

const bookingController = require("../controllers/bookingController");
const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/role.middleware");

// USER
router.post(
  "/",
  authMiddleware,
  bookingController.createBooking
);

// ADMIN
router.get(
  "/",
  authMiddleware,
  roleMiddleware("ADMIN"),
  bookingController.getBookings
);

module.exports = router;
