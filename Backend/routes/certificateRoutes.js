const express = require("express");
const router = express.Router();

const {
  generateCertificate,
  getStudentCertificates,
} = require("../controllers/certificateController");

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// ========================================
// Organizer Routes
// ========================================

// Generate Certificate
router.post(
  "/generate",
  protect,
  authorizeRoles("organizer"),
  generateCertificate
);

// ========================================
// Student Routes
// ========================================

// View My Certificates
router.get(
  "/student/:studentId",
  protect,
  authorizeRoles("student"),
  getStudentCertificates
);

module.exports = router;