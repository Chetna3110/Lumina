const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const {
  getMemories,
  deleteMemory,
  clearMemories,
} = require("../controllers/memoryController");

router.get("/", authMiddleware, getMemories);
router.delete("/:id", authMiddleware, deleteMemory);
router.delete("/", authMiddleware, clearMemories);

module.exports = router;