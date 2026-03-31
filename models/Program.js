const mongoose = require("mongoose");

const programSchema = new mongoose.Schema({
  institutionId: { type: mongoose.Schema.Types.ObjectId, ref: "Institution", required: true },
  campusId: { type: mongoose.Schema.Types.ObjectId, ref: "Campus", required: true },
  departmentId: { type: mongoose.Schema.Types.ObjectId, ref: "Department", required: true },
  academicYearId: { type: mongoose.Schema.Types.ObjectId, ref: "AcademicYear", required: true },

  name: { type: String, required: true, trim: true }, // Branch name, e.g. "Computer Science"
  code: { type: String, required: true, trim: true, uppercase: true }, // e.g. "CSE"

  courseType: { type: String, enum: ["UG", "PG"], required: true },
  intake: { type: Number, required: true, min: 0 },

  quotas: {
    KCET: { type: Number, required: true, min: 0 },
    COMEDK: { type: Number, required: true, min: 0 },
    Management: { type: Number, required: true, min: 0 }
  },

  // For atomic, race-safe allocation we maintain remainingSeats as the source of truth.
  remainingSeats: {
    KCET: { type: Number, required: true, min: 0 },
    COMEDK: { type: Number, required: true, min: 0 },
    Management: { type: Number, required: true, min: 0 }
  },

  filledSeats: {
    KCET: { type: Number, default: 0, min: 0 },
    COMEDK: { type: Number, default: 0, min: 0 },
    Management: { type: Number, default: 0, min: 0 }
  }
});

programSchema.index(
  { institutionId: 1, campusId: 1, departmentId: 1, academicYearId: 1, code: 1, courseType: 1 },
  { unique: true }
);

module.exports = mongoose.model("Program", programSchema);