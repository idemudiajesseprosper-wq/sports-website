import mongoose from "mongoose";

const VoteSchema = new mongoose.Schema({
  option: { type: String, required: true },   // Which option user voted for
  userId: { type: String, required: true },   // Some identifier (IP, email, UUID)
  createdAt: { type: Date, default: Date.now }
});

// Prevents model overwrite in dev
export default mongoose.models.Vote || mongoose.model("Vote", VoteSchema);
