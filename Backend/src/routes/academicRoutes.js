const express = require("express");
const router = express.Router();
const academicController = require("../controllers/academicController");
const { verifyToken } = require("../middlewares/auth");

router.get("/grades", verifyToken, academicController.getGrades);
router.get("/attendance", verifyToken, academicController.getAttendance);
router.get("/timetable", verifyToken, academicController.getTimetable);

module.exports = router;
