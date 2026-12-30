import React, {
  useState,
} from "react";

import {
  savePersonality,
} from "../services/api";

const personalities = [
  {
    name: "Chill Friend",
    description:
      "Funny, casual and supportive",
    emoji: "😎",
  },

  {
    name: "Study Buddy",
    description:
      "Focused and motivating",
    emoji: "📚",
  },

  {
    name: "Therapist",
    description:
      "Calm and emotionally supportive",
    emoji: "🫂",
  },
];

const Personality = () => {
  const [selected, setSelected] =
    useState("");

  const userId =
    localStorage.getItem("userId");

  const handleSelect = async (
    personality
  ) => {
    try {
      await savePersonality({
        userId,
        personalityName:
          personality.name,

        speakingStyle: "casual",

        humorLevel: 5,

        emojiUsage: true,
      });

      setSelected(
        personality.name
      );

      alert(
        `${personality.name} selected`
      );
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold text-center mb-12">
        Choose Your AI Personality
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        {personalities.map(
          (personality, index) => (
            <div
              key={index}
              className={`border rounded-3xl p-8 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_#00ffff]
              
              ${
                selected ===
                personality.name
                  ? "border-cyan-400"
                  : "border-gray-700"
              }`}
            >

              <div className="text-6xl mb-5">
                {personality.emoji}
              </div>

              <h2 className="text-3xl font-bold mb-3">
                {personality.name}
              </h2>

              <p className="text-gray-400 mb-6">
                {
                  personality.description
                }
              </p>

              <button
                onClick={() =>
                  handleSelect(
                    personality
                  )
                }
                className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-xl w-full transition-all"
              >
                Select Personality
              </button>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default Personality;