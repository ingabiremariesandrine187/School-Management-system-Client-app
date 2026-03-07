const mongoose = require("mongoose");
const dotenv = require("dotenv");
const User = require("../models/User");
const Class = require("../models/Class");
const Grade = require("../models/Grade");
const Attendance = require("../models/Attendance");
const Timetable = require("../models/Timetable");
const FeeBalance = require("../models/FeeBalance");

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB\n");

    // Clear existing data
    await User.deleteMany({ email: { $in: ["student@test.com", "parent@test.com"] } });
    await Class.deleteMany({});
    await Grade.deleteMany({});
    await Attendance.deleteMany({});
    await Timetable.deleteMany({});

    // Create a class
    const class1 = await Class.create({
      name: "Grade 10A",
      grade: "10",
      section: "A",
      academicYear: "2024"
    });

    // Create a student
    const student = await User.create({
      name: "Test Student",
      email: "student@test.com",
      password: "123456",
      role: "student",
      deviceId: "device123",
      deviceVerified: true,
      classId: class1._id
    });

    // Create fee balance
    await FeeBalance.create({
      userId: student._id,
      balance: 10000
    });

    // Create grades
    await Grade.create([
      { studentId: student._id, subject: "Mathematics", score: 85, term: "Term 1", academicYear: "2024" },
      { studentId: student._id, subject: "English", score: 90, term: "Term 1", academicYear: "2024" },
      { studentId: student._id, subject: "Science", score: 88, term: "Term 1", academicYear: "2024" }
    ]);

    // Create attendance
    const today = new Date();
    await Attendance.create([
      { studentId: student._id, date: today, status: "present" },
      { studentId: student._id, date: new Date(today.setDate(today.getDate() - 1)), status: "present" },
      { studentId: student._id, date: new Date(today.setDate(today.getDate() - 2)), status: "absent" }
    ]);

    // Create timetable
    await Timetable.create([
      { classId: class1._id, subject: "Mathematics", dayOfWeek: "Monday", startTime: "08:00", endTime: "09:00" },
      { classId: class1._id, subject: "English", dayOfWeek: "Monday", startTime: "09:00", endTime: "10:00" },
      { classId: class1._id, subject: "Science", dayOfWeek: "Tuesday", startTime: "08:00", endTime: "09:00" }
    ]);

    console.log("✅ Test data seeded successfully!");
    console.log("\nTest Credentials:");
    console.log("Email: student@test.com");
    console.log("Password: 123456");
    console.log("DeviceId: device123");

    mongoose.connection.close();
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  }
};

seedData();
