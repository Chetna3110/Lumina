const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const { sendMessage, getHistory, clearHistory } = require("../controllers/chatController");

router.post("/send", authMiddleware, sendMessage);
router.get("/history", authMiddleware, getHistory);
router.delete("/history", authMiddleware, clearHistory);

module.exports = router;