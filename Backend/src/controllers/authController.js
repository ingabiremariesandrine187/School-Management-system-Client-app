const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// -------------------- REGISTER --------------------
exports.register = async (req, res) => {
  try {
    const { name, email, password, role, deviceId } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }

    // Create user
    const user = new User({
      name,
      email,
      password,
      role,
      deviceId
    });

    await user.save();

    res.status(201).json({
      message: "Account created. Wait for admin verification."
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};

// -------------------- LOGIN --------------------
exports.login = async (req, res) => {
  try {
    const { email, password, deviceId } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Compare password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Check device ID
    if (user.deviceId !== deviceId) {
      return res.status(403).json({ message: "Device not recognized" });
    }

    // Check if device is verified
    if (!user.deviceVerified) {
      return res.status(403).json({ message: "Device not verified by admin" });
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    res.json({ token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};