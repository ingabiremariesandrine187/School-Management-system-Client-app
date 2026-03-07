const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const connectDB = require("./config/db");

dotenv.config();

const app = express();

connectDB();

app.use(express.json());
app.use(cors());
app.use(helmet());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});

app.use(limiter);

const authRoutes = require("./routes/authRoutes");
const feeRoutes = require("./routes/feeRoutes");
const academicRoutes = require("./routes/academicRoutes");

app.use("/api/auth", authRoutes);
app.use("/api/fees", feeRoutes);
app.use("/api/academic", academicRoutes);

app.get("/", (req, res) => {
  res.send("School Management API running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});