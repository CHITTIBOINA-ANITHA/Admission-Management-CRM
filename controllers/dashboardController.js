const Program = require("../models/Program");
const Applicant = require("../models/Applicant");
const Admission = require("../models/Admission");

exports.getDashboard = async (req, res) => {
  const programs = await Program.find()
    .populate("institutionId", "name code")
    .populate("academicYearId", "label startYear")
    .sort({ createdAt: -1 });

  const applicantsPendingDocs = await Applicant.find({ documentsStatus: { $ne: "Verified" } }).sort({ createdAt: -1 });
  const feePending = await Admission.find({ feeStatus: "Pending" })
    .populate("applicantId", "fullName phone category quotaType admissionMode")
    .populate("programId", "name code courseType");

  const totalConfirmed = await Admission.countDocuments({ confirmed: true });

  res.json({
    totalConfirmed,
    programs,
    applicantsPendingDocsCount: applicantsPendingDocs.length,
    applicantsPendingDocs,
    feePendingCount: feePending.length,
    feePending
  });
};

