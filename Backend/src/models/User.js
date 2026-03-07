const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    unique: true,
    required: true,
    match: [/^\S+@\S+\.\S+$/, "Please enter a valid email"]
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ["student", "parent", "teacher", "admin"],
    default: "student"
  },
  classId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Class"
  },
  deviceId: String,
  deviceVerified: {
    type: Boolean,
    default: false
  }
}, { timestamps: true, collection: 'user' });

// Hash password before saving
userSchema.pre("save", async function() {
  if (this.isModified("password")) {
    this.password = await bcrypt.hash(this.password, 10);
  }
});

module.exports = mongoose.model("User", userSchema);