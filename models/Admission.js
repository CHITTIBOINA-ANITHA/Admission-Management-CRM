const mongoose = require("mongoose");

const admissionSchema = new mongoose.Schema({
  applicantId: { type: mongoose.Schema.Types.ObjectId, ref: "Applicant", required: true },
  programId: { type: mongoose.Schema.Types.ObjectId, ref: "Program", required: true },
  quotaType: { type: String, enum: ["KCET", "COMEDK", "Management"], required: true },
  admissionMode: { type: String, enum: ["Government", "Management"], required: true },
  allotmentNumber: { type: String, trim: true },

  admissionNumber: { type: String, trim: true },
  feeStatus: {
    type: String,
    enum: ["Pending", "Paid"],
    default: "Pending"
  },
  seatLockedAt: { type: Date, default: Date.now },
  confirmed: {
    type: Boolean,
    default: false
  }
});

admissionSchema.index({ admissionNumber: 1 }, { unique: true, sparse: true });
// One seat per applicant is enforced in controller logic (not unique index) to
// avoid startup index-build failures on existing/legacy duplicate data.

module.exports = mongoose.model("Admission", admissionSchema);