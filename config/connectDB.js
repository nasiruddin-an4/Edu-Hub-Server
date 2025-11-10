const mongoose = require("mongoose");
require("dotenv").config();

const connectDB = async () => {
  try {
    await mongoose.connect(
      // `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@facultydb.ptg8qx3.mongodb.net/dynamicEdu`
      `mongodb+srv://dynamiceduDB:${process.env.DB_PASSWORD}@facultydb.ptg8qx3.mongodb.net/dynamicEdu?appName=facultydb`
    );
    console.log("✅ Connected to MongoDB with Mongoose");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
