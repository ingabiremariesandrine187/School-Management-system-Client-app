const mongoose = require("mongoose");
const dotenv = require("dotenv");
const User = require("../models/User");

dotenv.config();

const deleteUser = async () => {
  try {
    const emailToDelete = process.argv[2];
    
    if (!emailToDelete) {
      console.log("Usage: node deleteUser.js <email>");
      process.exit(1);
    }

    await mongoose.connect(process.env.MONGO_URI);
    
    const result = await User.deleteOne({ email: emailToDelete });
    
    if (result.deletedCount > 0) {
      console.log(`User with email ${emailToDelete} deleted successfully`);
    } else {
      console.log(`No user found with email ${emailToDelete}`);
    }

    mongoose.connection.close();
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  }
};

deleteUser();
