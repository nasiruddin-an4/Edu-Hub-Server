const mongoose = require("mongoose");

const facultySchema = new mongoose.Schema(
  {
    imageUrl: String,
    fullName: { type: String, required: true },
    designation: { type: String, required: true },
    department: { type: String, required: true },
    education: String,
    socialMediaLink: String,
    about: String,
    publications: [String],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Faculty", facultySchema, "faculty");
