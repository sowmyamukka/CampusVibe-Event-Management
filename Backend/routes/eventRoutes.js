const express = require("express");
const router = express.Router();

const {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
} = require("../controllers/eventController");

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// Public Routes
router.get("/", getAllEvents);
router.get("/:id", getEventById);

// Organizer Protected Routes
// router.post(
//   "/",
//   protect,
//   authorizeRoles("organizer"),
//   createEvent
// );
router.post("/", createEvent);

router.put(
  "/:id",
  protect,
  authorizeRoles("organizer"),
  updateEvent
);

router.delete(
  "/:id",
  protect,
  authorizeRoles("organizer"),
  deleteEvent
);

module.exports = router;