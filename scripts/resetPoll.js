// scripts/resetPoll.js
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

// Adjust the import if your Vote model is inside src/models
import { connectMongoDB } from "../lib/connect.js";
import Vote from "../models/Vote.js";

async function resetPoll() {
  try {
    await connectMongoDB();
    const result = await Vote.deleteMany({});
    console.log(`✅ Poll reset successful. ${result.deletedCount} votes deleted.`);
  } catch (error) {
    console.error("❌ Error resetting poll:", error);
  } finally {
    mongoose.connection.close();
  }
}

resetPoll();
