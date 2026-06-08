// created this mongoDB config incase we need to store the result in the DB

import mongoose from "mongoose";

const connectDB = async (retries = 3, delay = 2000) => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      dbName: "subspace",
    });
    console.log("✅ DB connected");
  } catch (error) {
    console.error("❌ DB connection failed");

    if (retries === 0) {
      console.error("❌ All retries failed. Exiting...");
      process.exit(1);
    }

    console.log(`🔁 Retrying in ${delay / 1000}s...`);

    await new Promise((res) => setTimeout(res, delay));

    return connectDB(retries - 1, delay * 2);
  }
};

export default connectDB;
