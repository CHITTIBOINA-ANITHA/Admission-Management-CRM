const express = require("express");
const router = express.Router();
const controller = require("../controllers/admissionController");

router.post("/allocate", controller.allocateSeat);
router.post("/fee/:id", controller.updateFee);
router.post("/confirm/:id", controller.confirmAdmission);
router.get("/confirmed", controller.getConfirmedAdmissions);

module.exports = router;