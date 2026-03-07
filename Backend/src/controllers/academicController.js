const Grade = require("../models/Grade");
const Attendance = require("../models/Attendance");
const Timetable = require("../models/Timetable");
const User = require("../models/User");

// -------------------- GET GRADES --------------------
exports.getGrades = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await User.findById(userId);

    let studentId = userId;
    
    if (user.role === "parent") {
      const { childId } = req.query;
      if (!childId) {
        return res.status(400).json({ message: "Child ID required for parents" });
      }
      studentId = childId;
    }

    const grades = await Grade.find({ studentId })
      .populate("teacherId", "name")
      .sort({ createdAt: -1 });

    res.json({ grades });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// -------------------- GET ATTENDANCE --------------------
exports.getAttendance = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await User.findById(userId);

    let studentId = userId;
    
    if (user.role === "parent") {
      const { childId } = req.query;
      if (!childId) {
        return res.status(400).json({ message: "Child ID required for parents" });
      }
      studentId = childId;
    }

    const attendance = await Attendance.find({ studentId })
      .sort({ date: -1 })
      .limit(30);

    res.json({ attendance });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// -------------------- GET TIMETABLE --------------------
exports.getTimetable = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await User.findById(userId);

    let studentId = userId;
    
    if (user.role === "parent") {
      const { childId } = req.query;
      if (!childId) {
        return res.status(400).json({ message: "Child ID required for parents" });
      }
      studentId = childId;
    }

    const student = await User.findById(studentId).populate("classId");
    
    if (!student || !student.classId) {
      return res.status(404).json({ message: "Class not assigned" });
    }

    const timetable = await Timetable.find({ classId: student.classId })
      .populate("teacherId", "name")
      .sort({ dayOfWeek: 1, startTime: 1 });

    res.json({ timetable });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
