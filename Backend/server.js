const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const connectDB = require("./config/db");

// Import Routes
const authRoutes = require("./routes/authRoutes");
const eventRoutes = require("./routes/eventRoutes");
const registrationRoutes = require("./routes/registrationRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const certificateRoutes = require("./routes/certificateRoutes");

const app = express();
console.log("MONGO_URI =", process.env.MONGO_URI);
console.log("MONGODB_URI =", process.env.MONGODB_URI);
// Connect Database
connectDB();

// =========================
// Middleware
// =========================
app.use(cors());
app.use(express.json({limit:"50mb"}));
app.use(express.urlencoded({ limit: "50mb" ,extended: true }));

// =========================
// Static Folder (Certificates)
// =========================
app.use(
  "/uploads",
  express.static(path.join(__dirname, "uploads"))
);

// =========================
// API Routes
// =========================
app.use("/api/auth", authRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/registrations", registrationRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/certificates", certificateRoutes);

// =========================
// Default Route
// =========================
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "🎉 College Event Management Backend Running Successfully...",
  });
});

// =========================
// 404 Route
// =========================
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API Route Not Found",
  });
});
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is running",
  });
});
// =========================
// Global Error Handler
// =========================
app.use((err, req, res, next) => {
  console.error(err.stack);

  res.status(500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

// =========================
// Start Server
// =========================


const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`
======================================================
  🚀 Event Backend Server Running on Port ${PORT}
  📡 Environment: ${process.env.NODE_ENV || 'development'}
  🔗 API URL: http://localhost:${PORT}
  HEALTH CHECK: http://localhost:${PORT}/api/health
======================================================
  `);
});

// Handle unhandled promise rejections gracefully
process.on('unhandledRejection', (err, promise) => {
  console.error(`[Unhandled Rejection Error]: ${err.message}`);
});