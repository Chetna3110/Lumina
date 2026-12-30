const mongoose = require("mongoose");

const avatarSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    avatarKey: {
      type: String,
      default: "luna",
    },
    avatarName: {
      type: String,
      default: "Luna",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Avatar", avatarSchema);