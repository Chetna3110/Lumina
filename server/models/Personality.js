const mongoose = require("mongoose");

const personalitySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    selected: {
      type: String,
      default: "chill_friend",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Personality", personalitySchema);