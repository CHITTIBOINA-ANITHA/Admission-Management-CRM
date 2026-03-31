const Program = require("../models/Program");
const { COURSE_TYPES } = require("../utils/constants");
const { badRequest } = require("../utils/http");
const { isNonEmptyString, isPositiveNumber, oneOf } = require("../utils/validate");

// Create Program
exports.createProgram = async (req, res) => {
  const {
    institutionId,
    campusId,
    departmentId,
    academicYearId,
    name,
    code,
    courseType,
    intake,
    quotas
  } = req.body;

  if (!institutionId || !campusId || !departmentId || !academicYearId) {
    return badRequest(res, "Institution, campus, department and academic year are required");
  }

  if (!isNonEmptyString(name) || !isNonEmptyString(code)) {
    return badRequest(res, "Program name and code are required");
  }

  if (!oneOf(courseType, COURSE_TYPES)) {
    return badRequest(res, "courseType must be UG or PG");
  }

  if (!isPositiveNumber(intake)) {
    return badRequest(res, "Intake must be a positive number");
  }

  if (!quotas || typeof quotas.KCET !== "number" || typeof quotas.COMEDK !== "number" || typeof quotas.Management !== "number") {
    return badRequest(res, "All quota values (KCET, COMEDK, Management) are required");
  }

  const total = quotas.KCET + quotas.COMEDK + quotas.Management;

  if (total !== intake) {
    return badRequest(res, "Quota must equal intake");
  }

  try {
    const program = await Program.create({
      ...req.body,
      remainingSeats: {
        KCET: quotas.KCET,
        COMEDK: quotas.COMEDK,
        Management: quotas.Management
      }
    });
    res.json(program);
  } catch (e) {
    badRequest(res, "Create program failed", { error: e.message });
  }
};

// Get Programs
exports.getPrograms = async (req, res) => {
  const programs = await Program.find()
    .populate("institutionId", "name code")
    .populate("campusId", "name code")
    .populate("departmentId", "name code")
    .populate("academicYearId", "label startYear");
  res.json(programs);
};