const mongoose = require("mongoose");

const applicantSchema = new mongoose.Schema({
  // Keep the applicant form minimal (<= 15 fields)
  fullName: { type: String, required: true, trim: true }, // 1
  phone: { type: String, trim: true }, // 2
  email: { type: String, trim: true, lowercase: true }, // 3
  category: { type: String, required: true, trim: true }, // 4 (GM/SC/ST/etc.)
  entryType: { type: String, enum: ["Regular", "Lateral"], required: true }, // 5
  admissionMode: { type: String, enum: ["Government", "Management"], required: true }, // 6
  quotaType: { type: String, enum: ["KCET", "COMEDK", "Management"], required: true }, // 7
  qualifyingExam: { type: String, trim: true }, // 8
  marks: { type: Number, min: 0 }, // 9
  allotmentNumber: { type: String, trim: true }, // 10 (Gov flow)
  preferredProgramId: { type: mongoose.Schema.Types.ObjectId, ref: "Program" }, // 11

  documentsStatus: {
    type: String,
    enum: ["Pending", "Submitted", "Verified"],
    default: "Pending"
  } // 12
});

module.exports = mongoose.model("Applicant", applicantSchema);