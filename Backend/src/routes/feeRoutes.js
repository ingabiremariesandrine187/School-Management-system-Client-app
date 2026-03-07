const express = require("express");
const router = express.Router();
const feeController = require("../controllers/feeController");
const { verifyToken } = require("../middlewares/auth");
const { validateAmount } = require("../middlewares/validation");

router.post("/deposit", verifyToken, validateAmount, feeController.deposit);
router.post("/withdraw", verifyToken, validateAmount, feeController.withdraw);
router.get("/balance", verifyToken, feeController.getBalance);
router.get("/transactions", verifyToken, feeController.getTransactions);

module.exports = router;
