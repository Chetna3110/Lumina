const OpenAI = require("openai");
const Personality = require("../models/Personality");
const Conversation = require("../models/Conversation");
const { getPersonalityPrompt } = require("../services/personalityService");
const { extractMemories, getMemoriesForPrompt } = require("../services/memoryService");

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

const sendMessage = async (req, res) => {
  try {
    const { message } = req.body;
    const userId = req.user.id;

    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({ message: "Message is empty" });
    }

    extractMemories(userId, message); // runs in background

    const personalityDoc = await Personality.findOne({ userId });
    const personalityKey = personalityDoc?.selected || "chill_friend";
    const systemPrompt =
      getPersonalityPrompt(personalityKey) + (await getMemoriesForPrompt(userId));

    let conversation = await Conversation.findOne({ userId });
    if (!conversation) {
      conversation = await Conversation.create({ userId, messages: [] });
    }

    const history = conversation.messages.slice(-10).map((m) => ({
      role: m.sender === "user" ? "user" : "assistant",
      content: m.text,
    }));

    const completion = await client.chat.completions.create({
      model: "openai/gpt-oss-20b",
      messages: [
        { role: "system", content: systemPrompt },
        ...history,
        { role: "user", content: message },
      ],
      temperature: 0.85,
      max_tokens: 1000,
      reasoning_effort: "low",
    });

    const reply = completion.choices[0].message.content || "Hmm, can you say that again?";

    conversation.messages.push(
      { sender: "user", text: message },
      { sender: "ai", text: reply }
    );
    await conversation.save();

    res.json({ reply, personality: personalityKey });
  } catch (error) {
    console.log("CHAT ERROR:", error);
    res.status(500).json({ message: "Chat failed" });
  }
};

const getHistory = async (req, res) => {
  const conversation = await Conversation.findOne({ userId: req.user.id });
  const messages = (conversation?.messages || []).slice(-100);
  res.json({ messages: messages.map(({ sender, text }) => ({ sender, text })) });
};

const clearHistory = async (req, res) => {
  await Conversation.deleteMany({ userId: req.user.id });
  res.json({ success: true });
};

module.exports = { sendMessage, getHistory, clearHistory };