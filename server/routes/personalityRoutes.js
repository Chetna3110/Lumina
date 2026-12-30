const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const {
  savePersonality,
  getPersonality,
} = require("../controllers/personalityController");

router.post("/save", authMiddleware, savePersonality);
router.get("/", authMiddleware, getPersonality);

module.exports = router;