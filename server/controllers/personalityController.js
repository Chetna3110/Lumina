const Personality = require("../models/Personality");

// Save or update personality
exports.savePersonality = async (req, res) => {
  try {
    const userId = req.user.id;
    const { selected } = req.body;

    const personality = await Personality.findOneAndUpdate(
      { userId },
      { selected },
      { upsert: true, new: true }
    );

    res.json({ success: true, personality });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};

// Get personality for user
exports.getPersonality = async (req, res) => {
  try {
    const userId = req.user.id;
    const personality = await Personality.findOne({ userId });
    res.json({ selected: personality?.selected || "chill_friend" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};