const mongoose = require("mongoose");

const departmentSchema = new mongoose.Schema(
  {
    institutionId: { type: mongoose.Schema.Types.ObjectId, ref: "Institution", required: true },
    campusId: { type: mongoose.Schema.Types.ObjectId, ref: "Campus", required: true },
    name: { type: String, required: true, trim: true },
    code: { type: String, required: true, trim: true, uppercase: true },
  },
  { timestamps: true }
);

departmentSchema.index({ campusId: 1, code: 1 }, { unique: true });

module.exports = mongoose.model("Department", departmentSchema);

