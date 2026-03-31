const mongoose = require("mongoose");

const institutionSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    code: { type: String, required: true, trim: true, uppercase: true },
  },
  { timestamps: true }
);

institutionSchema.index({ code: 1 }, { unique: true });

module.exports = mongoose.model("Institution", institutionSchema);

