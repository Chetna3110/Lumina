import { useEffect, useState } from "react";

export default function LuminaCore({
  personality = "Chill Friend",
  state = "idle",
}) {
  const [glowColor, setGlowColor] =
    useState("#38bdf8");

  useEffect(() => {
    switch (personality) {
      case "Study Buddy":
        setGlowColor("#facc15");
        break;

      case "Therapist":
        setGlowColor("#a78bfa");
        break;

      case "Creative Muse":
        setGlowColor("#ec4899");
        break;

      default:
        setGlowColor("#38bdf8");
    }
  }, [personality]);

  return (
    <div className="lumina-wrapper">
      <div
        className={`lumina-core ${state}`}
        style={{
          boxShadow: `
            0 0 20px ${glowColor},
            0 0 50px ${glowColor},
            0 0 90px ${glowColor}
          `,
          background: glowColor,
        }}
      />

      <h3 className="lumina-title">
        Lumina
      </h3>

      <p className="lumina-status">
        {state === "thinking"
          ? "Thinking..."
          : state === "responding"
          ? "Responding..."
          : "Listening"}
      </p>

      <style>{`
        .lumina-wrapper{
          display:flex;
          flex-direction:column;
          align-items:center;
          margin-bottom:20px;
        }

        .lumina-core{
          width:90px;
          height:90px;
          border-radius:50%;
          animation: breathe 4s infinite;
        }

        .lumina-core.thinking{
          animation:pulse 1s infinite;
        }

        .lumina-core.responding{
          animation:pulse 0.6s infinite;
        }

        .lumina-title{
          margin-top:12px;
          color:white;
          font-size:20px;
        }

        .lumina-status{
          color:#aaa;
          font-size:12px;
        }

        @keyframes breathe{
          0%,100%{
            transform:scale(1);
          }
          50%{
            transform:scale(1.08);
          }
        }

        @keyframes pulse{
          0%{
            transform:scale(1);
          }

          50%{
            transform:scale(1.25);
          }

          100%{
            transform:scale(1);
          }
        }
      `}</style>
    </div>
  );
}