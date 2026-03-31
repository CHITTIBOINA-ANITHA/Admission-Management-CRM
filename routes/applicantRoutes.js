const express = require("express");
const router = express.Router();
const controller = require("../controllers/applicantController");

router.post("/", controller.createApplicant);
router.get("/", controller.getApplicants);
router.patch("/:id/documents", controller.updateDocumentsStatus);

module.exports = router;