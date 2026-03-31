const express = require("express");
const router = express.Router();
const controller = require("../controllers/masterController");

router.post("/institution", controller.createInstitution);
router.get("/institution", controller.getInstitutions);

router.post("/campus", controller.createCampus);
router.get("/campus", controller.getCampuses);

router.post("/department", controller.createDepartment);
router.get("/department", controller.getDepartments);

router.post("/academic-year", controller.createAcademicYear);
router.get("/academic-year", controller.getAcademicYears);

module.exports = router;

