const mongoose = require("mongoose");

const academicYearSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true }, // e.g. "2026-27" or "2026"
    startYear: { type: Number, required: true }, // 2026
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

academicYearSchema.index({ startYear: 1 }, { unique: true });

module.exports = mongoose.model("AcademicYear", academicYearSchema);

