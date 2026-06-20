const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    // ==========================
    // Basic Details
    // ==========================
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },

    // ==========================
    // Role
    // ==========================
    role: {
      type: String,
      enum: ["student", "organizer"],
      default: "student",
    },

    // ==========================
    // Student Details
    // ==========================
    rollNumber: {
      type: String,
      unique: true,
      sparse: true,
      uppercase: true,
      trim: true,
    },

    department: {
      type: String,
      default: "",
      trim: true,
    },

    year: {
      type: Number,
      default: null,
    },

    // ==========================
    // Organizer Details
    // ==========================
    organization: {
      type: String,
      default: "",
      trim: true,
    },

    phone: {
      type: String,
      default: "",
      trim: true,
    },

    // ==========================
    // Profile
    // ==========================
    profileImage: {
      type: String,
      default: "",
    },

    // ==========================
    // Account Status
    // ==========================
    isVerified: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("User", userSchema);