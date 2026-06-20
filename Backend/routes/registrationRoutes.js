const express = require("express");
const router = express.Router();

const {
  registerEvent,
  getMyRegistrations,
  getEventRegistrations,
  cancelRegistration,
  getRegistrationById,
} = require("../controllers/registrationController");

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// ==============================
// Student Routes
// ==============================

// Register for an event
router.post(
  "/",
  protect,
  authorizeRoles("student"),
  registerEvent
);

// View all my registrations
router.get(
  "/my",
  protect,
  authorizeRoles("student"),
  getMyRegistrations
);

// Get a single registration (Ticket API)
router.get(
  "/:id",
  protect,
  authorizeRoles("student"),
  getRegistrationById
);

// Cancel registration
router.delete(
  "/:id",
  protect,
  authorizeRoles("student"),
  cancelRegistration
);

// ==============================
// Organizer Routes
// ==============================

// View students registered for an event
router.get(
  "/event/:eventId",
  protect,
  authorizeRoles("organizer"),
  getEventRegistrations
);

module.exports = router;