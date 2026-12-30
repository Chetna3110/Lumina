const Memory = require("../models/Memory");

// Get all memories for logged-in user
exports.getMemories = async (req, res) => {
  try {
    const memories = await Memory.find({ userId: req.user.id })
      .sort({ importanceScore: -1, createdAt: -1 });
    res.json(memories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete a specific memory
exports.deleteMemory = async (req, res) => {
  try {
    await Memory.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id, // ensure user owns it
    });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Clear ALL memories for a user
exports.clearMemories = async (req, res) => {
  try {
    await Memory.deleteMany({ userId: req.user.id });
    res.json({ success: true, message: "All memories cleared" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};