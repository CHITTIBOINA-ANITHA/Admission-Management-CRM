const Institution = require("../models/Institution");
const Campus = require("../models/Campus");
const Department = require("../models/Department");
const AcademicYear = require("../models/AcademicYear");

async function safe(handler) {
  try {
    return await handler();
  } catch (e) {
    return { error: e.message };
  }
}

exports.createInstitution = async (req, res) => {
  const result = await safe(() => Institution.create(req.body));
  if (result?.error) return res.status(400).json({ message: "Create failed", error: result.error });
  res.json(result);
};

exports.getInstitutions = async (req, res) => {
  res.json(await Institution.find().sort({ createdAt: -1 }));
};

exports.createCampus = async (req, res) => {
  const result = await safe(() => Campus.create(req.body));
  if (result?.error) return res.status(400).json({ message: "Create failed", error: result.error });
  res.json(result);
};

exports.getCampuses = async (req, res) => {
  const filter = {};
  if (req.query.institutionId) filter.institutionId = req.query.institutionId;
  res.json(await Campus.find(filter).sort({ createdAt: -1 }));
};

exports.createDepartment = async (req, res) => {
  const result = await safe(() => Department.create(req.body));
  if (result?.error) return res.status(400).json({ message: "Create failed", error: result.error });
  res.json(result);
};

exports.getDepartments = async (req, res) => {
  const filter = {};
  if (req.query.campusId) filter.campusId = req.query.campusId;
  res.json(await Department.find(filter).sort({ createdAt: -1 }));
};

exports.createAcademicYear = async (req, res) => {
  const result = await safe(() => AcademicYear.create(req.body));
  if (result?.error) return res.status(400).json({ message: "Create failed", error: result.error });
  res.json(result);
};

exports.getAcademicYears = async (req, res) => {
  res.json(await AcademicYear.find().sort({ startYear: -1 }));
};

