const Applicant = require("../models/Applicant");
const { ENTRY_TYPES, ADMISSION_MODES, QUOTA_TYPES } = require("../utils/constants");
const { badRequest, notFound } = require("../utils/http");
const { isNonEmptyString, isNonNegativeNumber, oneOf } = require("../utils/validate");

exports.createApplicant = async (req, res) => {
  try {
    const {
      fullName,
      category,
      entryType,
      admissionMode,
      quotaType,
      marks
    } = req.body;

    if (!isNonEmptyString(fullName)) {
      return badRequest(res, "fullName is required");
    }
    if (!isNonEmptyString(category)) {
      return badRequest(res, "category is required");
    }
    if (!oneOf(entryType, ENTRY_TYPES)) {
      return badRequest(res, "entryType must be Regular or Lateral");
    }
    if (!oneOf(admissionMode, ADMISSION_MODES)) {
      return badRequest(res, "admissionMode must be Government or Management");
    }
    if (!oneOf(quotaType, QUOTA_TYPES)) {
      return badRequest(res, "quotaType must be KCET, COMEDK or Management");
    }
    if (marks != null && !isNonNegativeNumber(marks)) {
      return badRequest(res, "marks must be a positive number");
    }

    const applicant = await Applicant.create(req.body);
    res.json(applicant);
  } catch (e) {
    badRequest(res, "Create failed", { error: e.message });
  }
};

exports.getApplicants = async (req, res) => {
  const applicants = await Applicant.find();
  res.json(applicants);
};

exports.updateDocumentsStatus = async (req, res) => {
  const { documentsStatus } = req.body;
  const { DOCUMENT_STATUSES } = require("../utils/constants");
  if (!DOCUMENT_STATUSES.includes(documentsStatus)) {
    return badRequest(res, "Invalid documentsStatus");
  }
  const applicant = await Applicant.findByIdAndUpdate(req.params.id, { documentsStatus }, { new: true });
  if (!applicant) return notFound(res);
  res.json(applicant);
};