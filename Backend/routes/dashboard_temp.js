const express = require("express");
const router = express.Router();

const {
  studentDashboard,
  organizerDashboard,
} = require("../controllers/dashboardController");

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// Student Dashboard
router.get(
  "/student",
  protect,
  authorizeRoles("student"),
  studentDashboard
);

// Organizer Dashboard
router.get(
  "/organizer",
  protect,
  authorizeRoles("organizer"),
  organizerDashboard
);

module.exports = router;