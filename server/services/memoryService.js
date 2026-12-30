const Memory = require("../models/Memory");
const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

const extractMemories = async (userId, userMessage) => {
  try {
    const extraction = await client.chat.completions.create({
      model: "openai/gpt-oss-20b",
      messages: [
        {
          role: "system",
          content: `Extract personal facts worth remembering from the user's message.
Return ONLY a JSON array, no markdown. Each item:
{ "memory": "short fact", "category": "personal|preference|goal|emotion|event|other", "importance": 1-5 }
If there is nothing worth remembering, return []. Ignore filler.`,
        },
        { role: "user", content: userMessage },
      ],
      temperature: 0.2,
      max_tokens: 1000,
      reasoning_effort: "low",
    });

    const raw = extraction.choices[0].message.content || "[]";
    const extracted = JSON.parse(raw.replace(/```json|```/g, "").trim());
    if (!Array.isArray(extracted) || extracted.length === 0) return;

    await Memory.insertMany(
      extracted.map((item) => ({
        userId,
        memory: item.memory,
        category: item.category || "other",
        importanceScore: item.importance || 1,
      }))
    );
  } catch (err) {
    console.log("Memory extraction failed (non-fatal):", err.message);
  }
};

const getMemoriesForPrompt = async (userId) => {
  try {
    const memories = await Memory.find({ userId })
      .sort({ importanceScore: -1, createdAt: -1 })
      .limit(20);
    if (memories.length === 0) return "";

    const list = memories.map((m) => `- ${m.memory}`).join("\n");
    return `\n\nWhat you remember about this user:\n${list}\n\nUse these naturally when relevant. Never recite them all at once.`;
  } catch (err) {
    console.log("Memory fetch failed (non-fatal):", err.message);
    return "";
  }
};

module.exports = { extractMemories, getMemoriesForPrompt };