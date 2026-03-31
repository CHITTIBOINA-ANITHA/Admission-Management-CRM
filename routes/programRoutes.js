const express = require("express");
const router = express.Router();
const controller = require("../controllers/programController");

router.post("/", controller.createProgram);
router.get("/", controller.getPrograms);

module.exports = router;