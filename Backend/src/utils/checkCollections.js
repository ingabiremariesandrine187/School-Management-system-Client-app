const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const checkCollections = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB\n");

    const collections = await mongoose.connection.db.listCollections().toArray();
    
    console.log(`Total collections: ${collections.length}\n`);
    
    for (const collection of collections) {
      const count = await mongoose.connection.db.collection(collection.name).countDocuments();
      console.log(`📁 ${collection.name}: ${count} documents`);
    }

    mongoose.connection.close();
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  }
};

checkCollections();
