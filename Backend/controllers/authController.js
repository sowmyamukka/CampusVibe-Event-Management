const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ======================================
// Generate JWT
// ======================================
const generateToken = (id, role) => {
  return jwt.sign(
    { id, role },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );
};

// ======================================
// Register
// ======================================
const register = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      role,

      // Student
      rollNumber,
      department,
      year,

      // Organizer
      organization,
      phone,
    } = req.body;

    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields",
      });
    }

    // Check Email
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already registered",
      });
    }

    // Student Roll Number Validation
    if (role === "student") {
      if (!rollNumber || !department || !year) {
        return res.status(400).json({
          success: false,
          message: "Please fill all student details",
        });
      }

      const existingRoll = await User.findOne({
        rollNumber,
      });

      if (existingRoll) {
        return res.status(400).json({
          success: false,
          message: "Roll Number already exists",
        });
      }
    }

    // Organizer Validation
    if (role === "organizer") {
      if (!organization || !phone) {
        return res.status(400).json({
          success: false,
          message: "Please fill organization details",
        });
      }
    }

    // Hash Password
    const hashedPassword = await bcrypt.hash(
      password,
      10
    );

    // Create User
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,

      rollNumber,
      department,
      year,

      organization,
      phone,
    });

    res.status(201).json({
      success: true,
      message: "Registration Successful",

      token: generateToken(
        user._id,
        user.role
      ),

      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,

        rollNumber: user.rollNumber,
        department: user.department,
        year: user.year,

        organization: user.organization,
        phone: user.phone,
      },
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ======================================
// Login
// ======================================
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and Password are required",
      });
    }

    const user = await User.findOne({
      email,
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid Email",
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid Password",
      });
    }

    res.status(200).json({
      success: true,
      message: "Login Successful",

      token: generateToken(
        user._id,
        user.role
      ),

      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,

        rollNumber: user.rollNumber,
        department: user.department,
        year: user.year,

        organization: user.organization,
        phone: user.phone,

        profileImage: user.profileImage,
      },
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ======================================
// Profile
// ======================================
const getProfile = async (req, res) => {
  try {

    const user = await User.findById(
      req.user._id
    ).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      user,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

module.exports = {
  register,
  login,
  getProfile,
};