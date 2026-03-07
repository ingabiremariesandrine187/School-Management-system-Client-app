const mongoose = require("mongoose");
const dotenv = require("dotenv");
const User = require("../models/User");

dotenv.config();

const checkDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB\n");

    const users = await User.find({});
    console.log(`Total users in database: ${users.length}\n`);

    if (users.length > 0) {
      console.log("All registered emails:");
      users.forEach((user, index) => {
        console.log(`${index + 1}. Email: ${user.email}, Name: ${user.name}, Role: ${user.role}`);
      });
    } else {
      console.log("No users found in database");
    }

    mongoose.connection.close();
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  }
};

checkDatabase();
