const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/role.middleware.js");
const userController = require("../controllers/userController");

// GET all users (ADMIN ONLY)
router.get(
  "/",
  authMiddleware,
  roleMiddleware("ADMIN"),
  userController.getUsers
);

// UPDATE user role (ADMIN ONLY)
router.patch(
  "/:id/role",
  authMiddleware,
  roleMiddleware("ADMIN"),
  userController.updateRole
);

module.exports = router;
