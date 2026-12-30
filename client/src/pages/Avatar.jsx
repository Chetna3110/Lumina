import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AvatarSVG, { AVATARS } from "../components/AvatarSVG";
import API from "../services/api";

export default function AvatarSelect() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState("luna");
  const [saving, setSaving] = useState(false);
  const [hovering, setHovering] = useState(null);

  // If user already has an avatar, skip to chat
 // Only redirect on first-time login, not when changing avatar
useEffect(() => {
  const comingFromChat = document.referrer.includes("/chat") ||
    sessionStorage.getItem("changingAvatar") === "true";
  if (comingFromChat) return; // let them stay to change

  API.get("/api/avatar").then((res) => {
    if (res.data.avatarKey) {
      setSelected(res.data.avatarKey); // pre-select current avatar
    }
  }).catch(() => {});
}, []);
  const handleConfirm = async () => {
    setSaving(true);
    try {
      await API.post("/api/avatar/save", { avatarKey: selected });
      navigate("/chat");
    } catch (err) {
      console.log(err);
    } finally {
      setSaving(false);
    }
  };

  const activeAvatar = AVATARS.find((a) => a.key === selected);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#030810",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Syne', sans-serif",
        color: "#fff",
        padding: "24px",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Syne:wght@300;400;500;600&display=swap');
        *, *::before, *::after { box-sizing: border-box; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes floatAvatar {
          0%,100% { transform: translateY(0px); }
          50%      { transform: translateY(-8px); }
        }
        @keyframes pulseDot {
          0%,100% { opacity: 0.45; transform: scale(1); }
          50%      { opacity: 1;    transform: scale(1.4); }
        }
        @keyframes twinkle {
          0%,100% { opacity: 0.08; }
          50%      { opacity: 0.5; }
        }

        .fade-up-1 { animation: fadeUp 0.8s cubic-bezier(.22,.68,0,1.2) 0.1s both; }
        .fade-up-2 { animation: fadeUp 0.8s cubic-bezier(.22,.68,0,1.2) 0.3s both; }
        .fade-up-3 { animation: fadeUp 0.8s cubic-bezier(.22,.68,0,1.2) 0.5s both; }
        .fade-up-4 { animation: fadeUp 0.8s cubic-bezier(.22,.68,0,1.2) 0.7s both; }

        .float-avatar { animation: floatAvatar 4s ease-in-out infinite; }
        .dot-pulse     { animation: pulseDot 2.4s ease-in-out infinite; }

        .avatar-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          padding: 18px 14px 14px;
          border-radius: 20px;
          cursor: pointer;
          border: 2px solid rgba(255,255,255,0.07);
          background: rgba(255,255,255,0.03);
          transition: transform 0.2s, border-color 0.2s, background 0.2s;
          min-width: 100px;
        }
        .avatar-card:hover {
          transform: translateY(-4px);
          background: rgba(255,255,255,0.06);
        }
        .avatar-card.selected {
          border-color: rgba(167,139,250,0.6);
          background: rgba(167,139,250,0.08);
        }

        .confirm-btn {
          padding: 15px 48px;
          border-radius: 999px;
          border: none;
          background: #fff;
          color: #030810;
          font-family: 'Syne', sans-serif;
          font-size: 14px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          cursor: pointer;
          transition: transform 0.2s, opacity 0.2s;
        }
        .confirm-btn:hover:not(:disabled) { transform: scale(1.04); }
        .confirm-btn:disabled { opacity: 0.5; cursor: not-allowed; }
      `}</style>

      {/* Background */}
      <div style={{ position:"absolute", inset:0, backgroundImage:"url('https://images.unsplash.com/photo-1519608487953-e999c86e7455?q=80&w=2070&auto=format&fit=crop')", backgroundSize:"cover", backgroundPosition:"center", transform:"scale(1.04)" }} />
      <div style={{ position:"absolute", inset:0, background:"linear-gradient(135deg, rgba(3,8,16,0.95) 0%, rgba(4,12,24,0.88) 100%)" }} />
      <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse at 50% 30%, rgba(100,60,200,0.12) 0%, transparent 65%)" }} />

      {/* Stars */}
      {[[8,12],[20,55],[35,8],[50,80],[65,20],[78,65],[90,35],[15,75],[45,45],[72,10],[88,80],[5,40]].map(([top,left],i) => (
        <div key={i} style={{ position:"absolute", width:`${[1,1.2,1.5,0.8][i%4]}px`, height:`${[1,1.2,1.5,0.8][i%4]}px`, borderRadius:"50%", background:"#fff", opacity:0.15, top:`${top}%`, left:`${left}%`, animation:`twinkle ${3+(i%4)}s ease-in-out ${i*0.5}s infinite`, pointerEvents:"none" }} />
      ))}

      {/* Content */}
      <div style={{ position:"relative", zIndex:10, width:"100%", maxWidth:"640px", display:"flex", flexDirection:"column", alignItems:"center", gap:"0" }}>

        {/* Logo */}
        <div className="fade-up-1" style={{ display:"flex", alignItems:"center", gap:"10px", marginBottom:"36px" }}>
          <div style={{ width:"32px", height:"32px", borderRadius:"50%", background:"rgba(255,255,255,0.07)", border:"1px solid rgba(255,255,255,0.12)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"14px" }}>✦</div>
          <span style={{ fontWeight:600, fontSize:"17px", letterSpacing:"0.14em", textTransform:"uppercase", color:"rgba(255,255,255,0.75)" }}>Lumina</span>
        </div>

        {/* Selected avatar preview */}
        <div className="fade-up-1 float-avatar" style={{ marginBottom:"28px" }}>
          <AvatarSVG avatarKey={selected} size={110} />
        </div>

        {/* Heading */}
        <div className="fade-up-2" style={{ textAlign:"center", marginBottom:"8px" }}>
          <h1 style={{ fontFamily:"'Cormorant Garamond', Georgia, serif", fontSize:"clamp(40px,6vw,60px)", fontWeight:300, lineHeight:0.95, letterSpacing:"-1px", margin:0 }}>
            Choose your<br/>
            <em style={{ fontStyle:"italic", color:"rgba(167,139,250,0.8)" }}>companion.</em>
          </h1>
        </div>

        <p className="fade-up-2" style={{ fontSize:"14px", color:"rgba(255,255,255,0.3)", marginBottom:"36px", letterSpacing:"0.02em", textAlign:"center" }}>
          Each has a unique look and feel. You can change this anytime.
        </p>

        {/* Avatar cards */}
        <div className="fade-up-3" style={{ display:"flex", gap:"12px", flexWrap:"wrap", justifyContent:"center", marginBottom:"40px" }}>
          {AVATARS.map((av) => {
            const isSelected = selected === av.key;
            return (
              <div
                key={av.key}
                className={`avatar-card${isSelected ? " selected" : ""}`}
                onClick={() => setSelected(av.key)}
                onMouseEnter={() => setHovering(av.key)}
                onMouseLeave={() => setHovering(null)}
                style={{
                  borderColor: isSelected ? `${av.accent}0.55)` : "rgba(255,255,255,0.07)",
                  background: isSelected ? `${av.accent}0.1)` : "rgba(255,255,255,0.03)",
                  boxShadow: isSelected ? `0 0 24px ${av.accent}0.2)` : "none",
                }}
              >
                {/* Avatar SVG */}
                <div style={{ transition:"transform 0.2s", transform: (hovering === av.key || isSelected) ? "scale(1.08)" : "scale(1)" }}>
                  <AvatarSVG avatarKey={av.key} size={68} />
                </div>

                {/* Name */}
                <div style={{ fontSize:"14px", fontWeight:500, color: isSelected ? "#fff" : "rgba(255,255,255,0.65)", letterSpacing:"0.04em" }}>
                  {av.name}
                </div>

                {/* Tagline */}
                <div style={{ fontSize:"11px", color: isSelected ? `${av.accent}0.8)` : "rgba(255,255,255,0.25)", letterSpacing:"0.04em", textAlign:"center" }}>
                  {av.tagline}
                </div>

                {/* Selected indicator */}
                {isSelected && (
                  <div style={{ width:"6px", height:"6px", borderRadius:"50%", background:`${av.accent}0.9)`, marginTop:"2px" }} className="dot-pulse" />
                )}
              </div>
            );
          })}
        </div>

        {/* Confirm button */}
        <div className="fade-up-4">
          <button className="confirm-btn" onClick={handleConfirm} disabled={saving}>
            {saving ? "Saving..." : `Meet ${activeAvatar?.name} →`}
          </button>
        </div>

        <p className="fade-up-4" style={{ marginTop:"20px", fontSize:"11px", color:"rgba(255,255,255,0.18)", letterSpacing:"0.06em" }}>
          Your choice is saved to your account.
        </p>
      </div>
    </div>
  );
}