const Avatar = require("../models/Avatar");

const VALID_AVATARS = {
  luna:  { name: "Luna",  emoji: "🌙" },
  nova:  { name: "Nova",  emoji: "✨" },
  aiko:  { name: "Aiko",  emoji: "🌸" },
  astra: { name: "Astra", emoji: "⭐" },
  echo:  { name: "Echo",  emoji: "🔮" },
};

// Save or update avatar
exports.saveAvatar = async (req, res) => {
  try {
    const userId = req.user.id;
    const { avatarKey } = req.body;

    if (!VALID_AVATARS[avatarKey]) {
      return res.status(400).json({ message: "Invalid avatar" });
    }

    const avatar = await Avatar.findOneAndUpdate(
      { userId },
      { avatarKey, avatarName: VALID_AVATARS[avatarKey].name },
      { upsert: true, returnDocument: "after", new: true }
    );

    res.json({ success: true, avatar });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get avatar for logged-in user
exports.getAvatar = async (req, res) => {
  try {
    const userId = req.user.id;
    const avatar = await Avatar.findOne({ userId });
    res.json({
      avatarKey:  avatar?.avatarKey  || null,
      avatarName: avatar?.avatarName || null,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};