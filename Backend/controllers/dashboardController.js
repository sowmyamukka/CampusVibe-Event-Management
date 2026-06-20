const Event = require("../models/Event");
const Registration = require("../models/Registration");
const Certificate = require("../models/Certificate");

// Student Dashboard
const studentDashboard = async (req, res) => {
  try {
    const totalRegistrations = await Registration.countDocuments({
      student: req.user._id,
    });

    const upcomingEvents = await Registration.find({
      student: req.user._id,
    }).populate("event");

    res.status(200).json({
      success: true,
      totalRegistrations,
      upcomingEvents,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Organizer Dashboard
const organizerDashboard = async (req, res) => {
  try {
    const totalEvents = await Event.countDocuments();

    const totalRegistrations =
      await Registration.countDocuments();

    const certificatesIssued =
      await Certificate.countDocuments();

    const upcomingEvents = await Event.countDocuments({
      date: { $gte: new Date() },
    });

    const recentEvents = await Event.find()
      .sort({ createdAt: -1 })
      .limit(4);

    res.status(200).json({
      success: true,

      totalEvents,

      totalRegistrations,

      certificatesIssued,

      upcomingEvents,

      recentEvents,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

module.exports = {
  studentDashboard,
  organizerDashboard,
};