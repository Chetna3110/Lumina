const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const { saveAvatar, getAvatar } = require("../controllers/avatarController");

router.get("/", authMiddleware, getAvatar);
router.post("/save", authMiddleware, saveAvatar);

module.exports = router;