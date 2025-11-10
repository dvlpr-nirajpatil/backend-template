const mongoose = require("mongoose");
const logger = require("../core/logger");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.DB_URL);

    logger.info("🟢 MongoDB connected successfully.");
  } catch (error) {
    logger.error("🔴 MongoDB connection error:", error);
    process.exit(1); // Exit if DB connection fails
  }
};

module.exports = connectDB;
