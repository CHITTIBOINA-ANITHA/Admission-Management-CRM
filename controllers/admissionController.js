const Program = require("../models/Program");
const Admission = require("../models/Admission");
const Counter = require("../models/Counter");
const Institution = require("../models/Institution");
const ProgramModel = require("../models/Program");
const { QUOTA_TYPES, ADMISSION_MODES } = require("../utils/constants");
const { badRequest, notFound } = require("../utils/http");
const { oneOf, isNonEmptyString } = require("../utils/validate");

function padNumber(n, width) {
  const s = String(n);
  return s.length >= width ? s : "0".repeat(width - s.length) + s;
}

async function nextAdmissionSequence({ institutionCode, startYear, courseType, programCode, quotaType }) {
  const key = `${institutionCode}/${startYear}/${courseType}/${programCode}/${quotaType}`;
  const counter = await Counter.findOneAndUpdate(
    { key },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );
  return { key, seq: counter.seq };
}

// 🚨 Allocate Seat
exports.allocateSeat = async (req, res) => {
  const { applicantId, programId, quotaType, admissionMode, allotmentNumber } = req.body;

  if (!applicantId || !programId) {
    return badRequest(res, "applicantId and programId are required");
  }

  if (!oneOf(quotaType, QUOTA_TYPES)) {
    return badRequest(res, "Invalid quotaType", { allowed: QUOTA_TYPES });
  }
  if (!oneOf(admissionMode, ADMISSION_MODES)) {
    return badRequest(res, "Invalid admissionMode", { allowed: ADMISSION_MODES });
  }
  if (admissionMode === "Government" && !isNonEmptyString(allotmentNumber)) {
    return badRequest(res, "Allotment number required for Government flow");
  }

  const existing = await Admission.findOne({ applicantId });
  if (existing) {
    return badRequest(res, "Applicant already has an allocated seat");
  }

  // Rule: No seat allocation if quota full (race-safe via remainingSeats atomic update)
  const program = await Program.findOneAndUpdate(
    { _id: programId, [`remainingSeats.${quotaType}`]: { $gt: 0 } },
    {
      $inc: {
        [`remainingSeats.${quotaType}`]: -1,
        [`filledSeats.${quotaType}`]: 1
      }
    },
    { new: true }
  );

  if (!program) {
    return badRequest(res, "Quota Full");
  }

  try {
    const admission = await Admission.create({
      applicantId,
      programId,
      quotaType,
      admissionMode,
      allotmentNumber: allotmentNumber || undefined
    });
    res.json(admission);
  } catch (e) {
    // If applicant already has an admission, rollback the seat counter to avoid leakage.
    await Program.updateOne(
      { _id: programId },
      {
        $inc: {
          [`remainingSeats.${quotaType}`]: 1,
          [`filledSeats.${quotaType}`]: -1
        }
      }
    );
    res.status(400).json({ message: "Allocation failed", error: e.message });
  }
};

// 💰 Pay Fee
exports.updateFee = async (req, res) => {
  const admission = await Admission.findById(req.params.id);
  if (!admission) return notFound(res);
  admission.feeStatus = "Paid";
  await admission.save();
  res.json(admission);
};

// ✅ Confirm Admission
exports.confirmAdmission = async (req, res) => {
  const admission = await Admission.findById(req.params.id);
  if (!admission) return notFound(res);

  // Rule 2: Fee must be paid
  if (admission.feeStatus !== "Paid") {
    return badRequest(res, "Fee not paid");
  }

  // Rule: Admission number generated only once (immutable)
  if (admission.admissionNumber) {
    return badRequest(res, "Admission already confirmed");
  }

  const program = await ProgramModel.findById(admission.programId).populate("academicYearId", "startYear");
  if (!program) return badRequest(res, "Invalid program");

  const institution = await Institution.findById(program.institutionId);
  if (!institution) return badRequest(res, "Invalid institution");

  const startYear = program.academicYearId?.startYear;
  if (!startYear) return badRequest(res, "Academic year missing");

  const { seq } = await nextAdmissionSequence({
    institutionCode: institution.code,
    startYear,
    courseType: program.courseType,
    programCode: program.code,
    quotaType: admission.quotaType
  });

  // Format: INST/2026/UG/CSE/KCET/0001
  admission.admissionNumber = `${institution.code}/${startYear}/${program.courseType}/${program.code}/${admission.quotaType}/${padNumber(seq, 4)}`;
  admission.confirmed = true;

  await admission.save();
  res.json(admission);
};

// 📋 List confirmed admissions (for Admissions screen)
exports.getConfirmedAdmissions = async (req, res) => {
  const filter = { confirmed: true };

  if (req.query.academicYearId) {
    const programIds = await ProgramModel.find({ academicYearId: req.query.academicYearId }).distinct("_id");
    filter.programId = { $in: programIds };
  }

  const items = await Admission.find(filter)
    .populate("applicantId", "fullName category quotaType admissionMode")
    .populate("programId", "name code courseType")
    .sort({ seatLockedAt: -1 });

  res.json(items);
};