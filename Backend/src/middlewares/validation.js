exports.validateRegistration = (req, res, next) => {
  const { name, email, password, role, deviceId } = req.body;

  if (!name || !email || !password || !deviceId) {
    return res.status(400).json({ message: "All fields are required" });
  }

  if (password.length < 6) {
    return res.status(400).json({ message: "Password must be at least 6 characters" });
  }

  const emailRegex = /^\S+@\S+\.\S+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ message: "Invalid email format" });
  }

  if (role && !["student", "parent", "teacher", "admin"].includes(role)) {
    return res.status(400).json({ message: "Invalid role" });
  }

  next();
};

exports.validateLogin = (req, res, next) => {
  const { email, password, deviceId } = req.body;

  if (!email || !password || !deviceId) {
    return res.status(400).json({ message: "All fields are required" });
  }

  next();
};

exports.validateAmount = (req, res, next) => {
  const { amount } = req.body;

  if (!amount || isNaN(amount) || amount <= 0) {
    return res.status(400).json({ message: "Valid amount is required" });
  }

  next();
};
