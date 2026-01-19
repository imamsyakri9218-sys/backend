const express = require("express");
const router = express.Router();

const dashboardController = require("../controllers/dashboardController");
const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/role.middleware.js");

router.get(
  "/summary",
  authMiddleware,
  roleMiddleware("ADMIN"),
  dashboardController.getSummary
);

module.exports = router;
