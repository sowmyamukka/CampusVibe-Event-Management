const Certificate = require("../models/Certificate");
const User = require("../models/User");
const Event = require("../models/Event");

const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");

// ============================================
// Generate Certificate
// ============================================
const generateCertificate = async (req, res) => {
  try {
    const { studentId, eventId } = req.body;

    const existing = await Certificate.findOne({
      student: studentId,
      event: eventId,
    });

    if (existing) {
      return res.status(400).json({
        success: false,
        message: "Certificate already generated",
      });
    }

    const student = await User.findById(studentId);
    const event = await Event.findById(eventId);

    if (!student || !event) {
      return res.status(404).json({
        success: false,
        message: "Student or Event not found",
      });
    }

    const certificateNumber =
      "CERT-" +
      Date.now() +
      "-" +
      Math.floor(Math.random() * 1000);

    // PDF Folder
    const certificateFolder = path.join(
      __dirname,
      "..",
      "uploads",
      "certificates"
    );

    if (!fs.existsSync(certificateFolder)) {
      fs.mkdirSync(certificateFolder, { recursive: true });
    }

    const pdfFileName = `${certificateNumber}.pdf`;

    const pdfPath = path.join(
      certificateFolder,
      pdfFileName
    );

    // Create PDF
    const doc = new PDFDocument({
      size: "A4",
      layout: "landscape",
    });

    doc.pipe(fs.createWriteStream(pdfPath));

    doc
      .fontSize(30)
      .text("Certificate of Participation", {
        align: "center",
      });

    doc.moveDown();

    doc
      .fontSize(18)
      .text("This certificate is proudly presented to", {
        align: "center",
      });

    doc.moveDown();

    doc
      .fontSize(28)
      .fillColor("blue")
      .text(student.name, {
        align: "center",
      });

    doc.moveDown();

    doc
      .fillColor("black")
      .fontSize(18)
      .text(
        `For successfully participating in "${event.title}"`,
        {
          align: "center",
        }
      );

    doc.moveDown();

    doc.text(`Venue : ${event.venue}`, {
      align: "center",
    });

    doc.text(
      `Date : ${new Date(
        event.date
      ).toLocaleDateString()}`,
      {
        align: "center",
      }
    );

    doc.moveDown();

    doc.text(
      `Certificate No : ${certificateNumber}`,
      {
        align: "center",
      }
    );

    doc.end();

    const certificate = await Certificate.create({
      student: studentId,
      event: eventId,
      certificateNumber,
      certificateUrl: `/uploads/certificates/${pdfFileName}`,
    });

    res.status(201).json({
      success: true,
      message: "Certificate Generated Successfully",
      certificate,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ============================================
// Student Certificates
// ============================================
const getStudentCertificates = async (
  req,
  res
) => {
  try {
    const certificates =
      await Certificate.find({
        student: req.params.studentId,
      })
        .populate("student", "name email")
        .populate(
          "event",
          "title venue date"
        );

    res.status(200).json({
      success: true,
      certificates,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  generateCertificate,
  getStudentCertificates,
};