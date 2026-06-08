import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "./config/mongodb.js";
import router from "./routes/routes.js";

dotenv.config();

const app = express();

app.use(express.json());

app.use("/api/testing", router);

app.get("/", (req, res) => {
  res.send("Hi DEBARUP, Server is running Successfully! ");
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
