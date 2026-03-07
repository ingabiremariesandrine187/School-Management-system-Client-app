const FeeBalance = require("../models/FeeBalance");
const FeeTransaction = require("../models/FeeTransaction");

// -------------------- DEPOSIT --------------------
exports.deposit = async (req, res) => {
  try {
    const { amount, description } = req.body;
    const userId = req.user.id;

    if (!amount || amount <= 0) {
      return res.status(400).json({ message: "Invalid amount" });
    }

    let feeBalance = await FeeBalance.findOne({ userId });
    
    if (!feeBalance) {
      feeBalance = new FeeBalance({ userId, balance: 0 });
    }

    feeBalance.balance += amount;
    await feeBalance.save();

    const transaction = new FeeTransaction({
      userId,
      type: "deposit",
      amount,
      balance: feeBalance.balance,
      description
    });
    await transaction.save();

    res.status(201).json({
      message: "Deposit successful",
      balance: feeBalance.balance,
      transaction
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// -------------------- WITHDRAW --------------------
exports.withdraw = async (req, res) => {
  try {
    const { amount, description } = req.body;
    const userId = req.user.id;

    if (!amount || amount <= 0) {
      return res.status(400).json({ message: "Invalid amount" });
    }

    const feeBalance = await FeeBalance.findOne({ userId });

    if (!feeBalance || feeBalance.balance < amount) {
      return res.status(400).json({ message: "Insufficient balance" });
    }

    feeBalance.balance -= amount;
    await feeBalance.save();

    const transaction = new FeeTransaction({
      userId,
      type: "withdraw",
      amount,
      balance: feeBalance.balance,
      status: "pending",
      description
    });
    await transaction.save();

    res.status(201).json({
      message: "Withdrawal request submitted",
      balance: feeBalance.balance,
      transaction
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// -------------------- GET BALANCE --------------------
exports.getBalance = async (req, res) => {
  try {
    const userId = req.user.id;
    
    let feeBalance = await FeeBalance.findOne({ userId });
    
    if (!feeBalance) {
      feeBalance = new FeeBalance({ userId, balance: 0 });
      await feeBalance.save();
    }

    res.json({ balance: feeBalance.balance });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// -------------------- GET TRANSACTION HISTORY --------------------
exports.getTransactions = async (req, res) => {
  try {
    const userId = req.user.id;
    
    const transactions = await FeeTransaction.find({ userId })
      .sort({ createdAt: -1 })
      .limit(50);

    res.json({ transactions });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
