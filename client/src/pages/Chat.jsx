import { useState, useRef, useEffect, useCallback } from "react";
import API from "../services/api";
import { savePersonality, getPersonality } from "../services/api";
import AvatarSVG from "../components/AvatarSVG";
import { getAvatar } from "../services/api";

const PERSONALITIES = [
  { key: "chill_friend", emoji: "😎", name: "Chill Friend", description: "Laid-back, funny, talks like your best friend", accent: "rgba(52,211,153," },
  { key: "therapist",    emoji: "🧠", name: "Therapist",    description: "Calm, empathetic, asks thoughtful questions",  accent: "rgba(56,189,248," },
  { key: "anime_waifu",  emoji: "🌸", name: "Anime Waifu",  description: "Sweet, playful, anime-style personality",       accent: "rgba(244,114,182," },
  { key: "hype_coach",   emoji: "🔥", name: "Hype Coach",   description: "High energy, motivational, pushes you forward", accent: "rgba(251,146,60," },
  { key: "philosopher",  emoji: "🌌", name: "Philosopher",  description: "Deep, thoughtful, explores meaning with you",   accent: "rgba(167,139,250," },
];

const CATEGORY_META = {
  personal:   { label: "Personal",   color: "rgba(167,139,250,", icon: "👤" },
  preference: { label: "Preference", color: "rgba(52,211,153,",  icon: "💚" },
  goal:       { label: "Goal",       color: "rgba(251,146,60,",  icon: "🎯" },
  emotion:    { label: "Emotion",    color: "rgba(244,114,182,", icon: "💗" },
  event:      { label: "Event",      color: "rgba(56,189,248,",  icon: "📅" },
  other:      { label: "Other",      color: "rgba(148,163,184,", icon: "🔖" },
};

// ── Voice settings per personality ──
const VOICE_SETTINGS = {
  chill_friend: { rate: 1.0,  pitch: 1.0  },
  therapist:    { rate: 0.88, pitch: 0.88 },
  anime_waifu:  { rate: 1.15, pitch: 1.5  },
  hype_coach:   { rate: 1.25, pitch: 1.1  },
  philosopher:  { rate: 0.9,  pitch: 0.85 },
};

export default function Chat() {
  const [message, setMessage]                   = useState("");
  const [loading, setLoading]                   = useState(false);
  const [messages, setMessages]                 = useState([]);

  // Personality
  const [showPersonality, setShowPersonality]   = useState(false);
  const [currentPersonality, setCurrentPersonality] = useState("chill_friend");
  const [savingPersonality, setSavingPersonality] = useState(false);

  // Avatar
  const [avatarKey, setAvatarKey]               = useState("luna");

  // Memories
  const [showMemories, setShowMemories]         = useState(false);
  const [memories, setMemories]                 = useState([]);
  const [memoriesLoading, setMemoriesLoading]   = useState(false);
  const [deletingId, setDeletingId]             = useState(null);
  const [clearingAll, setClearingAll]           = useState(false);

  // ── VOICE STATE ──
  const [voiceEnabled, setVoiceEnabled]         = useState(() => localStorage.getItem("voiceEnabled") === "true");
  const [autoConversation, setAutoConversation] = useState(false);
  const [isListening, setIsListening]           = useState(false);
  const [luminaState, setLuminaState]           = useState("idle"); // idle | listening | thinking | speaking

  const voiceHandlerRef = useRef(null);
  const autoRef         = useRef(false);
  const listenRef       = useRef(null);
  const messagesEndRef  = useRef(null);
  const recognitionRef  = useRef(null);
  const synthRef        = useRef(window.speechSynthesis);

  // ── Init speech recognition ──
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;
    const rec = new SpeechRecognition();
    rec.lang = "en-US";
    rec.continuous = false;
    rec.interimResults = false;
    rec.onresult = (e) => {
      const transcript = e.results[0][0].transcript;
      setIsListening(false);
      setLuminaState("idle");
      voiceHandlerRef.current?.(transcript); // always the latest version
    };
    rec.onend = () => {
      setIsListening(false);
      if (luminaState === "listening") setLuminaState("idle");
    };
    rec.onerror = () => {
      setIsListening(false);
      setLuminaState("idle");
    };
    recognitionRef.current = rec;
  }, [autoConversation]);

  // ── Speak function ──
  const speak = useCallback((text, personalityKey, onDone) => {
    if (!voiceEnabled) { onDone?.(); return; }
    synthRef.current.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const settings  = VOICE_SETTINGS[personalityKey] || VOICE_SETTINGS.chill_friend;
    utterance.rate  = settings.rate;
    utterance.pitch = settings.pitch;
    utterance.volume = 1;
    utterance.onstart = () => setLuminaState("speaking");
    utterance.onend   = () => {
      setLuminaState("idle");
      onDone?.();
    };
    synthRef.current.speak(utterance);
  }, [voiceEnabled]);

  // ── Start mic ──
  const startListening = useCallback(() => {
    if (!recognitionRef.current || isListening) return;
    synthRef.current.cancel();
    setIsListening(true);
    setLuminaState("listening");
    recognitionRef.current.start();
  }, [isListening]);

  // ── Stop mic ──
  const stopListening = useCallback(() => {
    recognitionRef.current?.stop();
    setIsListening(false);
    setLuminaState("idle");
  }, []);

  // ── Toggle voice ──
  const toggleVoice = () => {
    const next = !voiceEnabled;
    setVoiceEnabled(next);
    localStorage.setItem("voiceEnabled", next);
    if (!next) synthRef.current.cancel();
  };

  // ── Toggle auto conversation ──
  const toggleAutoConversation = () => {
    const next = !autoConversation;
    setAutoConversation(next);
    if (!next) { stopListening(); synthRef.current.cancel(); }
  };

  useEffect(() => {
    getPersonality().then((res) => setCurrentPersonality(res.data.selected || "chill_friend")).catch(() => {});
    getAvatar().then((res) => { if (res.data.avatarKey) setAvatarKey(res.data.avatarKey); }).catch(() => {});
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // ── Load saved chat ──
  useEffect(() => {
    API.get("/api/chat/history")
      .then((res) => setMessages((prev) => (prev.length ? prev : res.data.messages)))
      .catch((err) => console.log(err));
  }, []);

  const newChat = async () => {
    if (loading || !window.confirm("Start a new chat? This deletes the current one.")) return;
    try {
      await API.delete("/api/chat/history");
      synthRef.current.cancel();
      setMessages([]);
      setLuminaState("idle");
    } catch (err) {
      console.log(err);
    }
  };

  // ── Core send (accepts optional text override for voice) ──
  const sendMessageWithText = async (textOverride) => {
    const text = textOverride || message;
    if (!text.trim()) return;
    setMessages((prev) => [...prev, { sender: "user", text }]);
    setMessage("");
    setLoading(true);
    setLuminaState("thinking");
    try {
      const res = await API.post("/api/chat/send", { message: text });
      const reply = res.data.reply;
      setMessages((prev) => [...prev, { sender: "ai", text: reply }]);
      // Speak reply, then re-open mic if auto conversation
      speak(reply, currentPersonality, () => {
        if (autoRef.current) setTimeout(() => listenRef.current?.(), 600);
      });
    } catch (error) {
      console.log(error);
      setMessages((prev) => [...prev, { sender: "ai", text: "Something went wrong. Try again." }]);
      setLuminaState("idle");
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = () => sendMessageWithText();

  // keep refs pointing at current settings
  autoRef.current = autoConversation;
  listenRef.current = startListening;
  voiceHandlerRef.current = (transcript) => {
    if (autoConversation) sendMessageWithText(transcript);
    else setMessage(transcript);
  };

  const openMemories = async () => {
    setShowMemories(true);
    setMemoriesLoading(true);
    try {
      const res = await API.get("/api/memory");
      setMemories(res.data);
    } catch (err) { console.log(err); }
    finally { setMemoriesLoading(false); }
  };

  const deleteMemory = async (id) => {
    setDeletingId(id);
    try {
      await API.delete(`/api/memory/${id}`);
      setMemories((prev) => prev.filter((m) => m._id !== id));
    } catch (err) { console.log(err); }
    finally { setDeletingId(null); }
  };

  const clearAllMemories = async () => {
    if (!window.confirm("Clear all memories? Lumina will forget everything about you.")) return;
    setClearingAll(true);
    try { await API.delete("/api/memory"); setMemories([]); }
    catch (err) { console.log(err); }
    finally { setClearingAll(false); }
  };

  const handleSelectPersonality = async (key) => {
    setSavingPersonality(true);
    try {
      await savePersonality(key);
      setCurrentPersonality(key);
      setShowPersonality(false);
      const p = PERSONALITIES.find((p) => p.key === key);
      setMessages((prev) => [...prev, { sender:"ai", text:`${p.emoji} Personality switched to **${p.name}**. ${p.description}.`, system:true }]);
    } catch (err) { console.log(err); }
    finally { setSavingPersonality(false); }
  };

  const activePersonality = PERSONALITIES.find((p) => p.key === currentPersonality);

  // ── Avatar glow color based on state ──
  const avatarGlow = {
    idle:      "rgba(167,139,250,0.15)",
    listening: "rgba(52,211,153,0.4)",
    thinking:  "rgba(56,189,248,0.35)",
    speaking:  "rgba(244,114,182,0.35)",
  }[luminaState];

  const avatarRing = {
    idle:      "rgba(167,139,250,0.2)",
    listening: "rgba(52,211,153,0.7)",
    thinking:  "rgba(56,189,248,0.6)",
    speaking:  "rgba(244,114,182,0.7)",
  }[luminaState];

  const stateLabel = {
    idle:      null,
    listening: "Listening...",
    thinking:  "Thinking...",
    speaking:  "Speaking...",
  }[luminaState];

  return (
    <div className="relative h-screen overflow-hidden text-white"
      style={{ fontFamily:"'Syne', sans-serif", background:"#020810" }}>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Syne:wght@300;400;500;600&display=swap');
        *, *::before, *::after { box-sizing: border-box; }
        @keyframes twinkle    { 0%,100%{opacity:0.1} 50%{opacity:0.55} }
        @keyframes bounce3    { 0%,80%,100%{transform:translateY(0)} 40%{transform:translateY(-7px)} }
        @keyframes msgIn      { from{opacity:0;transform:translateY(10px) scale(0.98)} to{opacity:1;transform:translateY(0) scale(1)} }
        @keyframes pulseDot   { 0%,100%{opacity:0.45;transform:scale(1)} 50%{opacity:1;transform:scale(1.4)} }
        @keyframes modalIn    { from{opacity:0;transform:translateY(20px) scale(0.97)} to{opacity:1;transform:translateY(0) scale(1)} }
        @keyframes overlayIn  { from{opacity:0} to{opacity:1} }
        @keyframes slideIn    { from{opacity:0;transform:translateX(20px)} to{opacity:1;transform:translateX(0)} }
        @keyframes ringPulse  { 0%,100%{transform:scale(1);opacity:0.8} 50%{transform:scale(1.18);opacity:0.3} }
        @keyframes micPulse   { 0%,100%{box-shadow:0 0 0 0 rgba(52,211,153,0.6)} 50%{box-shadow:0 0 0 10px rgba(52,211,153,0)} }
        @keyframes speakPulse { 0%,100%{box-shadow:0 0 0 0 rgba(244,114,182,0.6)} 50%{box-shadow:0 0 0 10px rgba(244,114,182,0)} }
        @keyframes thinkSpin  { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }

        .msg-in     { animation: msgIn 0.35s cubic-bezier(.22,.68,0,1.2) both; }
        .dot1       { animation: bounce3 1.2s ease-in-out infinite; }
        .dot2       { animation: bounce3 1.2s ease-in-out 0.2s infinite; }
        .dot3       { animation: bounce3 1.2s ease-in-out 0.4s infinite; }
        .dot-pulse  { animation: pulseDot 2.4s ease-in-out infinite; }
        .ring-pulse { animation: ringPulse 1.4s ease-in-out infinite; }
        .mic-pulse  { animation: micPulse 1s ease-in-out infinite; }
        .speak-pulse{ animation: speakPulse 0.8s ease-in-out infinite; }

        .msg-scroll::-webkit-scrollbar { width: 4px; }
        .msg-scroll::-webkit-scrollbar-track { background: transparent; }
        .msg-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.08); border-radius: 99px; }

        .sidebar-btn {
          width:100%; padding:11px 14px; border-radius:14px;
          border:1px solid rgba(255,255,255,0.07);
          background:rgba(255,255,255,0.03);
          color:rgba(255,255,255,0.55);
          font-family:'Syne',sans-serif; font-size:13px; font-weight:400;
          letter-spacing:0.02em; cursor:pointer; text-align:left;
          display:flex; align-items:center; gap:10px;
          transition:background 0.2s, color 0.2s, border-color 0.2s;
        }
        .sidebar-btn:hover { background:rgba(255,255,255,0.07); color:rgba(255,255,255,0.85); border-color:rgba(255,255,255,0.12); }
        .sidebar-btn.active { background:rgba(167,139,250,0.1); border-color:rgba(167,139,250,0.2); color:rgba(167,139,250,0.9); }

        .chat-input {
          flex:1; background:transparent; border:none; outline:none;
          color:rgba(255,255,255,0.88); font-family:'Syne',sans-serif;
          font-size:14px; font-weight:400; letter-spacing:0.02em; padding:4px 8px;
        }
        .chat-input::placeholder { color:rgba(255,255,255,0.22); }

        .send-btn {
          padding:10px 22px; border-radius:999px; border:none; cursor:pointer;
          background:rgba(255,255,255,0.92); color:#020810;
          font-family:'Syne',sans-serif; font-size:13px; font-weight:600;
          letter-spacing:0.06em; transition:transform 0.2s, opacity 0.2s;
          flex-shrink:0; white-space:nowrap;
        }
        .send-btn:hover { transform:scale(1.04); }
        .send-btn:active { transform:scale(0.97); }
        .send-btn:disabled { opacity:0.4; cursor:not-allowed; transform:none; }

        .mic-btn {
          width:42px; height:42px; border-radius:50%; border:none; cursor:pointer;
          display:flex; align-items:center; justify-content:center;
          font-size:16px; flex-shrink:0;
          transition:transform 0.2s, background 0.2s;
        }
        .mic-btn:hover { transform:scale(1.08); }
        .mic-btn:active { transform:scale(0.95); }

        .personality-card {
          width:100%; padding:16px 18px; border-radius:16px;
          border:1px solid rgba(255,255,255,0.08); background:rgba(255,255,255,0.03);
          cursor:pointer; text-align:left; display:flex; align-items:center; gap:14px;
          transition:background 0.2s, border-color 0.2s, transform 0.15s;
          font-family:'Syne',sans-serif;
        }
        .personality-card:hover { background:rgba(255,255,255,0.07); transform:translateY(-1px); }
        .personality-card:disabled { opacity:0.5; cursor:not-allowed; transform:none; }

        .memory-item {
          display:flex; align-items:flex-start; gap:12px;
          padding:14px 16px; border-radius:14px;
          border:1px solid rgba(255,255,255,0.07);
          background:rgba(255,255,255,0.03);
          animation:slideIn 0.3s ease both; transition:background 0.2s;
        }
        .memory-item:hover { background:rgba(255,255,255,0.055); }

        .delete-btn {
          background:none; border:none; cursor:pointer;
          color:rgba(255,255,255,0.2); font-size:14px;
          padding:2px 4px; border-radius:6px;
          transition:color 0.2s, background 0.2s; flex-shrink:0; line-height:1;
        }
        .delete-btn:hover { color:rgba(252,165,165,0.8); background:rgba(239,68,68,0.1); }
        .delete-btn:disabled { opacity:0.3; cursor:not-allowed; }
      `}</style>

      {/* ── BACKGROUND ── */}
      <div className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage:"url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2070&auto=format&fit=crop')", transform:"scale(1)" }} />
      <div className="absolute inset-0" style={{ background:"linear-gradient(135deg,rgba(1,6,14,0.96) 0%,rgba(2,10,20,0.88) 50%,rgba(2,6,16,0.95) 100%)" }} />
      <div className="absolute inset-0" style={{ background:"radial-gradient(ellipse at 60% 40%,rgba(56,189,248,0.04) 0%,transparent 55%)" }} />
      <div className="absolute inset-0" style={{ background:"radial-gradient(ellipse at 20% 80%,rgba(139,92,246,0.05) 0%,transparent 50%)" }} />

      {/* Stars */}
      {[[8,12],[15,67],[22,34],[31,88],[42,5],[53,51],[61,23],[74,79],[83,41],[92,16],[6,55],[19,28],[28,73],[37,9],[48,62],[57,38],[66,85],[77,17],[86,58],[95,44],[11,91],[24,46],[35,19],[46,76],[58,32],[69,64],[80,8],[91,52],[4,37],[17,82],[26,14],[39,69],[51,25],[62,92],[72,48],[84,71],[94,29],[9,60],[21,43],[32,96],[44,7],[55,78],[67,33],[78,55],[89,21],[3,48],[16,85],[27,61]].map(([top,left],i) => (
        <div key={i} style={{ position:"absolute", width:`${[0.8,1.0,1.2,1.5,1.8][i%5]}px`, height:`${[0.8,1.0,1.2,1.5,1.8][i%5]}px`, borderRadius:"50%", background:"#fff", opacity:0.12, top:`${top}%`, left:`${left}%`, animation:`twinkle ${3+(i%5)}s ease-in-out ${(i*0.4)%6}s infinite`, pointerEvents:"none" }} />
      ))}

      {/* ══════════ PERSONALITY MODAL ══════════ */}
      {showPersonality && (
        <div style={{ position:"fixed", inset:0, zIndex:50, background:"rgba(2,8,18,0.85)", backdropFilter:"blur(12px)", display:"flex", alignItems:"center", justifyContent:"center", padding:"20px", animation:"overlayIn 0.2s ease both" }}
          onClick={() => setShowPersonality(false)}>
          <div style={{ width:"100%", maxWidth:"480px", borderRadius:"28px", background:"rgba(4,14,28,0.95)", border:"1px solid rgba(255,255,255,0.1)", backdropFilter:"blur(40px)", boxShadow:"0 40px 100px rgba(0,0,0,0.7)", padding:"36px 32px 32px", animation:"modalIn 0.3s cubic-bezier(.22,.68,0,1.2) both" }}
            onClick={(e) => e.stopPropagation()}>
            <div style={{ marginBottom:"28px" }}>
              <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:"8px" }}>
                <h2 style={{ fontFamily:"'Cormorant Garamond',Georgia,serif", fontSize:"36px", fontWeight:300, letterSpacing:"-0.5px", margin:0, color:"#fff" }}>
                  Choose a <em style={{ fontStyle:"italic", color:"rgba(167,139,250,0.8)" }}>personality</em>
                </h2>
                <button onClick={() => setShowPersonality(false)} style={{ background:"rgba(255,255,255,0.06)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:"50%", width:"32px", height:"32px", color:"rgba(255,255,255,0.5)", cursor:"pointer", fontSize:"16px", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>✕</button>
              </div>
              <p style={{ fontSize:"13px", color:"rgba(255,255,255,0.28)", margin:0 }}>Lumina will change how she talks, responds, and connects with you.</p>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:"10px" }}>
              {PERSONALITIES.map((p) => {
                const isSelected = currentPersonality === p.key;
                return (
                  <button key={p.key} className="personality-card" disabled={savingPersonality} onClick={() => handleSelectPersonality(p.key)}
                    style={{ borderColor:isSelected ? `${p.accent}0.45)` : "rgba(255,255,255,0.08)", background:isSelected ? `${p.accent}0.1)` : "rgba(255,255,255,0.03)" }}>
                    <div style={{ width:"44px", height:"44px", borderRadius:"14px", background:isSelected ? `${p.accent}0.15)` : "rgba(255,255,255,0.05)", border:`1px solid ${isSelected ? `${p.accent}0.3)` : "rgba(255,255,255,0.08)"}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"20px", flexShrink:0 }}>{p.emoji}</div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:"14px", fontWeight:500, color:isSelected ? "#fff" : "rgba(255,255,255,0.75)", marginBottom:"3px" }}>{p.name}</div>
                      <div style={{ fontSize:"12px", color:isSelected ? "rgba(255,255,255,0.45)" : "rgba(255,255,255,0.28)" }}>{p.description}</div>
                    </div>
                    {isSelected && <div style={{ padding:"4px 10px", borderRadius:"999px", background:`${p.accent}0.15)`, border:`1px solid ${p.accent}0.3)`, fontSize:"11px", fontWeight:500, color:`${p.accent}0.9)`, whiteSpace:"nowrap", flexShrink:0 }}>Active</div>}
                  </button>
                );
              })}
            </div>
            {savingPersonality && <p style={{ textAlign:"center", marginTop:"16px", fontSize:"12px", color:"rgba(255,255,255,0.25)" }}>Saving...</p>}
          </div>
        </div>
      )}

      {/* ══════════ MEMORIES MODAL ══════════ */}
      {showMemories && (
        <div style={{ position:"fixed", inset:0, zIndex:50, background:"rgba(2,8,18,0.85)", backdropFilter:"blur(12px)", display:"flex", alignItems:"center", justifyContent:"center", padding:"20px", animation:"overlayIn 0.2s ease both" }}
          onClick={() => setShowMemories(false)}>
          <div style={{ width:"100%", maxWidth:"500px", maxHeight:"80vh", borderRadius:"28px", background:"rgba(4,14,28,0.95)", border:"1px solid rgba(255,255,255,0.1)", backdropFilter:"blur(40px)", boxShadow:"0 40px 100px rgba(0,0,0,0.7)", display:"flex", flexDirection:"column", animation:"modalIn 0.3s cubic-bezier(.22,.68,0,1.2) both" }}
            onClick={(e) => e.stopPropagation()}>
            <div style={{ padding:"32px 32px 20px", borderBottom:"1px solid rgba(255,255,255,0.06)", flexShrink:0 }}>
              <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:"8px" }}>
                <h2 style={{ fontFamily:"'Cormorant Garamond',Georgia,serif", fontSize:"36px", fontWeight:300, letterSpacing:"-0.5px", margin:0, color:"#fff" }}>
                  Lumina's <em style={{ fontStyle:"italic", color:"rgba(167,139,250,0.8)" }}>memories</em>
                </h2>
                <button onClick={() => setShowMemories(false)} style={{ background:"rgba(255,255,255,0.06)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:"50%", width:"32px", height:"32px", color:"rgba(255,255,255,0.5)", cursor:"pointer", fontSize:"16px", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>✕</button>
              </div>
              <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                <p style={{ fontSize:"13px", color:"rgba(255,255,255,0.28)", margin:0 }}>{memories.length} {memories.length === 1 ? "memory" : "memories"} stored</p>
                {memories.length > 0 && (
                  <button onClick={clearAllMemories} disabled={clearingAll}
                    style={{ background:"rgba(239,68,68,0.08)", border:"1px solid rgba(239,68,68,0.15)", borderRadius:"999px", padding:"5px 14px", fontSize:"11px", color:"rgba(252,165,165,0.6)", cursor:"pointer", fontFamily:"'Syne',sans-serif", letterSpacing:"0.04em", transition:"all 0.2s" }}
                    onMouseEnter={(e) => { e.currentTarget.style.background="rgba(239,68,68,0.15)"; e.currentTarget.style.color="rgba(252,165,165,0.9)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background="rgba(239,68,68,0.08)"; e.currentTarget.style.color="rgba(252,165,165,0.6)"; }}>
                    {clearingAll ? "Clearing..." : "Clear all"}
                  </button>
                )}
              </div>
            </div>
            <div className="msg-scroll" style={{ flex:1, overflowY:"auto", padding:"20px 32px 28px" }}>
              {memoriesLoading ? (
                <div style={{ display:"flex", alignItems:"center", justifyContent:"center", height:"120px", gap:"8px" }}>
                  <div className="dot1" style={{ width:"7px", height:"7px", borderRadius:"50%", background:"rgba(167,139,250,0.6)" }} />
                  <div className="dot2" style={{ width:"7px", height:"7px", borderRadius:"50%", background:"rgba(167,139,250,0.6)" }} />
                  <div className="dot3" style={{ width:"7px", height:"7px", borderRadius:"50%", background:"rgba(167,139,250,0.6)" }} />
                </div>
              ) : memories.length === 0 ? (
                <div style={{ textAlign:"center", padding:"48px 0" }}>
                  <div style={{ fontSize:"36px", marginBottom:"12px" }}>🧠</div>
                  <p style={{ fontSize:"14px", color:"rgba(255,255,255,0.25)", margin:0, lineHeight:1.6 }}>No memories yet.<br/><span style={{ fontSize:"12px" }}>Talk to Lumina and she'll start remembering things about you.</span></p>
                </div>
              ) : (
                <div style={{ display:"flex", flexDirection:"column", gap:"8px" }}>
                  {memories.map((mem, i) => {
                    const cat = CATEGORY_META[mem.category] || CATEGORY_META.other;
                    return (
                      <div key={mem._id} className="memory-item" style={{ animationDelay:`${i*0.04}s` }}>
                        <div style={{ width:"32px", height:"32px", borderRadius:"10px", background:`${cat.color}0.1)`, border:`1px solid ${cat.color}0.2)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"14px", flexShrink:0 }}>{cat.icon}</div>
                        <div style={{ flex:1, minWidth:0 }}>
                          <div style={{ fontSize:"13.5px", color:"rgba(255,255,255,0.78)", lineHeight:1.5, wordBreak:"break-word" }}>{mem.memory}</div>
                          <div style={{ display:"flex", alignItems:"center", gap:"8px", marginTop:"5px" }}>
                            <span style={{ fontSize:"10px", padding:"2px 8px", borderRadius:"999px", background:`${cat.color}0.08)`, border:`1px solid ${cat.color}0.15)`, color:`${cat.color}0.7)`, letterSpacing:"0.06em" }}>{cat.label}</span>
                            <span style={{ fontSize:"10px", color:"rgba(255,255,255,0.18)" }}>{new Date(mem.createdAt).toLocaleDateString("en-US",{month:"short",day:"numeric"})}</span>
                          </div>
                        </div>
                        <button className="delete-btn" onClick={() => deleteMemory(mem._id)} disabled={deletingId === mem._id}>{deletingId === mem._id ? "…" : "✕"}</button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ══════════ MAIN LAYOUT ══════════ */}
      <div className="relative z-10 h-screen flex">

        {/* ── SIDEBAR ── */}
        <div style={{ width:"230px", flexShrink:0, display:"flex", flexDirection:"column", padding:"28px 16px 24px", background:"rgba(2,8,18,0.75)", borderRight:"1px solid rgba(255,255,255,0.06)", backdropFilter:"blur(32px)", WebkitBackdropFilter:"blur(32px)", gap:"6px" }}>
          <div style={{ display:"flex", alignItems:"center", gap:"9px", marginBottom:"28px", paddingLeft:"4px" }}>
            <div style={{ width:"30px", height:"30px", borderRadius:"50%", background:"rgba(255,255,255,0.06)", border:"1px solid rgba(255,255,255,0.1)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"12px", flexShrink:0 }}>✦</div>
            <span style={{ fontFamily:"'Syne',sans-serif", fontWeight:600, fontSize:"15px", letterSpacing:"0.12em", textTransform:"uppercase", color:"rgba(255,255,255,0.8)" }}>Lumina</span>
          </div>

          <button onClick={newChat} className="sidebar-btn" style={{ background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", color:"rgba(255,255,255,0.7)", marginBottom:"10px", justifyContent:"center", letterSpacing:"0.05em" }}>
            <span style={{ fontSize:"15px", opacity:0.6 }}>+</span>New Chat
          </button>

          

          <button className="sidebar-btn" onClick={openMemories} style={{ background:"rgba(56,189,248,0.05)", borderColor:"rgba(56,189,248,0.12)", color:"rgba(56,189,248,0.7)" }}>
            <span style={{ fontSize:"14px" }}>🧠</span>
            <span style={{ flex:1 }}>AI Memories</span>
            {memories.length > 0 && <span style={{ fontSize:"10px", padding:"2px 7px", borderRadius:"999px", background:"rgba(56,189,248,0.12)", border:"1px solid rgba(56,189,248,0.2)", color:"rgba(56,189,248,0.8)" }}>{memories.length}</span>}
          </button>

          <button className="sidebar-btn" onClick={() => setShowPersonality(true)} style={{ background:"rgba(167,139,250,0.06)", borderColor:"rgba(167,139,250,0.15)", color:"rgba(167,139,250,0.8)" }}>
            <span style={{ fontSize:"14px" }}>{activePersonality?.emoji || "⚙️"}</span>
            <span style={{ flex:1 }}>{activePersonality?.name || "Personality"}</span>
            <span style={{ fontSize:"10px", opacity:0.5 }}>›</span>
          </button>

          <button className="sidebar-btn" onClick={() => window.location.href="/avatar"} style={{ background:"rgba(255,255,255,0.03)", borderColor:"rgba(255,255,255,0.08)", color:"rgba(255,255,255,0.5)" }}>
            <div style={{ width:"22px", height:"22px", borderRadius:"50%", overflow:"hidden", flexShrink:0 }}><AvatarSVG avatarKey={avatarKey} size={22} /></div>
            <span style={{ flex:1 }}>Change Avatar</span>
          </button>

          {/* ── Voice controls in sidebar ── */}
          <button className="sidebar-btn" onClick={toggleVoice}
            style={{ background: voiceEnabled ? "rgba(52,211,153,0.06)" : "rgba(255,255,255,0.03)", borderColor: voiceEnabled ? "rgba(52,211,153,0.2)" : "rgba(255,255,255,0.07)", color: voiceEnabled ? "rgba(52,211,153,0.8)" : "rgba(255,255,255,0.35)" }}>
            <span style={{ fontSize:"14px" }}>{voiceEnabled ? "🔊" : "🔇"}</span>
            <span style={{ flex:1 }}>Voice {voiceEnabled ? "On" : "Off"}</span>
          </button>

          <button className="sidebar-btn" onClick={toggleAutoConversation}
            style={{ background: autoConversation ? "rgba(244,114,182,0.06)" : "rgba(255,255,255,0.03)", borderColor: autoConversation ? "rgba(244,114,182,0.2)" : "rgba(255,255,255,0.07)", color: autoConversation ? "rgba(244,114,182,0.8)" : "rgba(255,255,255,0.35)" }}>
            <span style={{ fontSize:"14px" }}>{autoConversation ? "🎙️" : "💬"}</span>
            <span style={{ flex:1 }}>Auto Talk {autoConversation ? "On" : "Off"}</span>
          </button>

          <div style={{ flex:1 }} />

          <div style={{ display:"flex", alignItems:"center", gap:"8px", padding:"10px 14px", borderRadius:"14px", background:"rgba(52,211,153,0.06)", border:"1px solid rgba(52,211,153,0.12)", marginBottom:"10px" }}>
            <div className="dot-pulse" style={{ width:"6px", height:"6px", borderRadius:"50%", background:"#34d399", flexShrink:0 }} />
            <span style={{ fontSize:"12px", color:"rgba(52,211,153,0.7)", letterSpacing:"0.03em" }}>Lumina is online</span>
          </div>

          <button className="sidebar-btn"
            style={{ background:"rgba(239,68,68,0.05)", border:"1px solid rgba(239,68,68,0.1)", color:"rgba(252,165,165,0.5)", justifyContent:"center", letterSpacing:"0.04em" }}
            onClick={() => { localStorage.removeItem("token"); window.location.href="/"; }}
            onMouseEnter={(e) => { e.currentTarget.style.background="rgba(239,68,68,0.1)"; e.currentTarget.style.color="rgba(252,165,165,0.85)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background="rgba(239,68,68,0.05)"; e.currentTarget.style.color="rgba(252,165,165,0.5)"; }}>
            <span style={{ fontSize:"13px" }}>→</span>Sign out
          </button>
        </div>

        {/* ── MAIN CHAT AREA ── */}
        <div style={{ flex:1, display:"flex", flexDirection:"column", minWidth:0 }}>

          {/* TOP BAR */}
          <div style={{ height:"72px", display:"flex", alignItems:"center", justifyContent:"space-between", padding:"0 36px", borderBottom:"1px solid rgba(255,255,255,0.05)", background:"rgba(2,8,18,0.5)", backdropFilter:"blur(20px)", flexShrink:0 }}>
            <div style={{ display:"flex", alignItems:"center", gap:"12px" }}>
              {/* Avatar with state ring */}
              <div style={{ position:"relative", flexShrink:0 }}>
                <div style={{ width:"38px", height:"38px", borderRadius:"50%", overflow:"hidden", border:`2px solid ${avatarRing}`, transition:"border-color 0.4s", boxShadow:`0 0 12px ${avatarGlow}` }}>
                  <AvatarSVG avatarKey={avatarKey} size={38} />
                </div>
                {luminaState !== "idle" && (
                  <div className="ring-pulse" style={{ position:"absolute", inset:"-4px", borderRadius:"50%", border:`2px solid ${avatarRing}`, pointerEvents:"none" }} />
                )}
              </div>
              <div>
                <div style={{ display:"flex", alignItems:"center", gap:"8px" }}>
                  <div style={{ fontSize:"15px", fontWeight:500, color:"rgba(255,255,255,0.88)", lineHeight:1.2 }}>Lumina</div>
                  {stateLabel && (
                    <span style={{ fontSize:"10px", padding:"2px 8px", borderRadius:"999px", background: luminaState==="listening" ? "rgba(52,211,153,0.15)" : luminaState==="thinking" ? "rgba(56,189,248,0.15)" : "rgba(244,114,182,0.15)", color: luminaState==="listening" ? "rgba(52,211,153,0.9)" : luminaState==="thinking" ? "rgba(56,189,248,0.9)" : "rgba(244,114,182,0.9)", letterSpacing:"0.04em" }}>
                      {stateLabel}
                    </span>
                  )}
                </div>
                <div style={{ fontSize:"11px", color:"rgba(255,255,255,0.28)", letterSpacing:"0.04em" }}>{activePersonality?.description || "Your comforting AI companion"}</div>
              </div>
            </div>
            <button onClick={() => setShowPersonality(true)} style={{ display:"flex", alignItems:"center", gap:"7px", padding:"7px 14px", borderRadius:"999px", background:"rgba(167,139,250,0.08)", border:"1px solid rgba(167,139,250,0.18)", color:"rgba(167,139,250,0.7)", fontSize:"12px", cursor:"pointer", fontFamily:"'Syne',sans-serif", transition:"background 0.2s" }}
              onMouseEnter={(e) => e.currentTarget.style.background="rgba(167,139,250,0.14)"}
              onMouseLeave={(e) => e.currentTarget.style.background="rgba(167,139,250,0.08)"}>
              <span>{activePersonality?.emoji}</span><span>{activePersonality?.name}</span><span style={{ opacity:0.5, fontSize:"10px" }}>›</span>
            </button>
          </div>

          {/* MESSAGES */}
          <div className="msg-scroll" style={{ flex:1, overflowY:"auto", padding:"32px 48px", display:"flex", flexDirection:"column", gap:"20px" }}>
            {messages.length === 0 && !loading && (
              <div style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", textAlign:"center", gap:"16px", minHeight:"100%" }}>
                <div style={{ position:"relative" }}>
                  <div style={{ width:"80px", height:"80px", borderRadius:"50%", overflow:"hidden", border:`3px solid ${avatarRing}`, boxShadow:`0 0 28px ${avatarGlow}`, transition:"border-color 0.4s, box-shadow 0.4s" }}>
                    <AvatarSVG avatarKey={avatarKey} size={80} />
                  </div>
                  {luminaState !== "idle" && <div className="ring-pulse" style={{ position:"absolute", inset:"-6px", borderRadius:"50%", border:`2px solid ${avatarRing}`, pointerEvents:"none" }} />}
                </div>
                <h1 style={{ fontFamily:"'Cormorant Garamond',Georgia,serif", fontSize:"56px", fontWeight:300, letterSpacing:"-1px", lineHeight:1, color:"rgba(255,255,255,0.85)", margin:0 }}>
                  Hello, I'm <em style={{ fontStyle:"italic", color:"rgba(167,139,250,0.7)" }}>Lumina.</em>
                </h1>
                <p style={{ fontSize:"15px", color:"rgba(255,255,255,0.28)", fontWeight:300, lineHeight:1.6, maxWidth:"340px", margin:0 }}>I'm here to listen, remember, and grow with you. What's on your mind today?</p>
                <div style={{ display:"flex", flexWrap:"wrap", gap:"10px", justifyContent:"center", marginTop:"12px", maxWidth:"520px" }}>
                  {["How are you feeling today?","Tell me something calming 🌙","I need to talk about something","Help me feel better"].map((prompt) => (
                    <button key={prompt} onClick={() => setMessage(prompt)} style={{ padding:"9px 18px", borderRadius:"999px", border:"1px solid rgba(255,255,255,0.08)", background:"rgba(255,255,255,0.03)", color:"rgba(255,255,255,0.4)", fontSize:"13px", cursor:"pointer", fontFamily:"'Syne',sans-serif", transition:"background 0.2s, color 0.2s" }}
                      onMouseEnter={(e) => { e.currentTarget.style.background="rgba(255,255,255,0.07)"; e.currentTarget.style.color="rgba(255,255,255,0.75)"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.background="rgba(255,255,255,0.03)"; e.currentTarget.style.color="rgba(255,255,255,0.4)"; }}>
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((msg, index) => (
              <div key={index} className="msg-in" style={{ display:"flex", justifyContent:msg.sender==="user" ? "flex-end" : "flex-start" }}>
                {msg.sender === "ai" && (
                  <div style={{ width:"30px", height:"30px", borderRadius:"50%", overflow:"hidden", flexShrink:0, marginRight:"10px", marginTop:"4px" }}>
                    <AvatarSVG avatarKey={avatarKey} size={30} />
                  </div>
                )}
                <div style={{ maxWidth:"520px", padding:"14px 20px", borderRadius:msg.sender==="user" ? "22px 22px 6px 22px" : "22px 22px 22px 6px", fontSize:"14px", lineHeight:1.7, fontWeight:300, whiteSpace:"pre-wrap", wordBreak:"break-word",
                  ...(msg.sender==="user"
                    ? { background:"rgba(167,139,250,0.18)", border:"1px solid rgba(167,139,250,0.25)", color:"rgba(255,255,255,0.9)" }
                    : { background:msg.system ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.08)", backdropFilter:"blur(16px)", color:msg.system ? "rgba(255,255,255,0.4)" : "rgba(255,255,255,0.78)", fontStyle:msg.system ? "italic" : "normal" }) }}>
                  {msg.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="msg-in" style={{ display:"flex", justifyContent:"flex-start", alignItems:"flex-end", gap:"10px" }}>
                <div style={{ width:"30px", height:"30px", borderRadius:"50%", overflow:"hidden", flexShrink:0 }}>
                  <AvatarSVG avatarKey={avatarKey} size={30} />
                </div>
                <div style={{ padding:"14px 20px", borderRadius:"22px 22px 22px 6px", background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.08)", backdropFilter:"blur(16px)", display:"flex", alignItems:"center", gap:"5px" }}>
                  <div className="dot1" style={{ width:"7px", height:"7px", borderRadius:"50%", background:"rgba(167,139,250,0.6)" }} />
                  <div className="dot2" style={{ width:"7px", height:"7px", borderRadius:"50%", background:"rgba(167,139,250,0.6)" }} />
                  <div className="dot3" style={{ width:"7px", height:"7px", borderRadius:"50%", background:"rgba(167,139,250,0.6)" }} />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* INPUT BAR */}
          <div style={{ padding:"16px 36px 24px", background:"rgba(2,8,18,0.6)", backdropFilter:"blur(20px)", borderTop:"1px solid rgba(255,255,255,0.05)", flexShrink:0 }}>
            <div style={{ display:"flex", alignItems:"center", gap:"10px", padding:"8px 8px 8px 20px", borderRadius:"999px", background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.09)", backdropFilter:"blur(24px)", transition:"border-color 0.25s" }}
              onFocusCapture={(e) => e.currentTarget.style.borderColor="rgba(167,139,250,0.3)"}
              onBlurCapture={(e) => e.currentTarget.style.borderColor="rgba(255,255,255,0.09)"}>

              <input type="text" placeholder={isListening ? "Listening..." : `Talk to ${activePersonality?.name || "Lumina"}...`}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => { if (e.key==="Enter") sendMessage(); }}
                className="chat-input"
                style={{ color: isListening ? "rgba(52,211,153,0.9)" : "rgba(255,255,255,0.88)" }} />

              {/* ── MIC BUTTON ── */}
              <button
                className={`mic-btn ${isListening ? "mic-pulse" : luminaState==="speaking" ? "speak-pulse" : ""}`}
                onClick={isListening ? stopListening : startListening}
                title={isListening ? "Stop listening" : "Start voice input"}
                style={{
                  background: isListening
                    ? "rgba(52,211,153,0.25)"
                    : luminaState==="speaking"
                    ? "rgba(244,114,182,0.2)"
                    : "rgba(255,255,255,0.07)",
                  border: `1px solid ${isListening ? "rgba(52,211,153,0.5)" : luminaState==="speaking" ? "rgba(244,114,182,0.4)" : "rgba(255,255,255,0.12)"}`,
                  color: isListening ? "rgba(52,211,153,1)" : luminaState==="speaking" ? "rgba(244,114,182,1)" : "rgba(255,255,255,0.6)",
                  fontSize: "18px",
                }}>
                {isListening ? "⏹" : luminaState==="speaking" ? "🔊" : "🎤"}
              </button>

              <button onClick={sendMessage} disabled={loading || !message.trim()} className="send-btn">
                Send →
              </button>
            </div>

            {/* Status hint */}
            <p style={{ textAlign:"center", marginTop:"10px", fontSize:"11px", color: isListening ? "rgba(52,211,153,0.6)" : autoConversation ? "rgba(244,114,182,0.5)" : "rgba(255,255,255,0.12)", letterSpacing:"0.05em", transition:"color 0.3s" }}>
              {isListening ? "Speak now — Lumina is listening..." : autoConversation ? "Auto conversation mode is on — just speak" : "Lumina remembers your conversations to serve you better."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}