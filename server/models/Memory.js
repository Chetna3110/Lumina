const mongoose = require("mongoose");

const memorySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    memory: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: ["personal", "preference", "goal", "emotion", "event", "other"],
      default: "other",
    },
    importanceScore: {
      type: Number,
      default: 1,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Memory", memorySchema);