import { useState } from "react";
import { loginUser }from "../services/api";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
  setLoading(true);
  setError("");
  try {
    const res = await loginUser({ email, password });
    localStorage.setItem("token", res.data.token);

    const avatarRes = await API.get("/api/avatar");
    if (avatarRes.data.avatarKey) {
      navigate("/chat");
    } else {
      navigate("/avatar");
    }
  } catch (err) {
    setError(err.response?.data?.message || "Something went wrong. Try again.");
  } finally {
    setLoading(false);
  }
};

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleLogin();
  };

  return (
    <div
      className="relative min-h-screen overflow-hidden bg-[#030c10] text-white flex items-center justify-center"
      style={{ fontFamily: "'Syne', sans-serif" }}
    >
      {/* ── FONTS & KEYFRAMES ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Syne:wght@300;400;500;600&display=swap');

        *, *::before, *::after { box-sizing: border-box; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes floatCard {
          0%,100% { transform: translateY(0px); }
          50%      { transform: translateY(-8px); }
        }
        @keyframes pulseDot {
          0%,100% { opacity: 0.45; transform: scale(1); }
          50%      { opacity: 1;    transform: scale(1.4); }
        }
        @keyframes twinkle {
          0%,100% { opacity: 0.12; }
          50%      { opacity: 0.65; }
        }
        @keyframes shimmerBtn {
          0%   { background-position: -200% center; }
          100% { background-position:  200% center; }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes shake {
          0%,100% { transform: translateX(0); }
          20%      { transform: translateX(-6px); }
          40%      { transform: translateX(6px); }
          60%      { transform: translateX(-4px); }
          80%      { transform: translateX(4px); }
        }

        .fade-up   { animation: fadeUp 0.85s cubic-bezier(.22,.68,0,1.15) 0.1s both; }
        .fade-in   { animation: fadeIn 1s ease both; }
        .float-card { animation: floatCard 6s ease-in-out infinite; }
        .dot-pulse { animation: pulseDot 2.4s ease-in-out infinite; }

        .login-input {
          width: 100%;
          padding: 14px 18px;
          border-radius: 14px;
          background: rgba(255,255,255,0.07);
          border: 1px solid rgba(255,255,255,0.12);
          color: rgba(255,255,255,0.9);
          font-family: 'Syne', sans-serif;
          font-size: 14px;
          font-weight: 400;
          letter-spacing: 0.02em;
          outline: none;
          transition: border-color 0.25s, background 0.25s;
          backdrop-filter: blur(8px);
        }
        .login-input::placeholder {
          color: rgba(255,255,255,0.28);
        }
        .login-input:focus {
          border-color: rgba(167,139,250,0.55);
          background: rgba(255,255,255,0.1);
        }

        .login-btn {
          width: 100%;
          padding: 15px;
          border-radius: 14px;
          border: none;
          cursor: pointer;
          font-family: 'Syne', sans-serif;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #030c10;
          background: linear-gradient(
            90deg,
            rgba(255,255,255,1) 0%,
            rgba(230,230,255,1) 50%,
            rgba(255,255,255,1) 100%
          );
          background-size: 200% auto;
          transition: transform 0.2s, opacity 0.2s;
          position: relative;
          overflow: hidden;
        }
        .login-btn:hover:not(:disabled) {
          transform: scale(1.02);
          animation: shimmerBtn 1.8s linear infinite;
        }
        .login-btn:active:not(:disabled) {
          transform: scale(0.98);
        }
        .login-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .error-msg {
          animation: shake 0.4s ease;
        }

        .spinner {
          display: inline-block;
          width: 14px;
          height: 14px;
          border: 2px solid rgba(3,12,16,0.3);
          border-top-color: #030c10;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
          vertical-align: middle;
          margin-right: 8px;
        }

        .divider-line {
          flex: 1;
          height: 1px;
          background: rgba(255,255,255,0.07);
        }
      `}</style>

      {/* ── BACKGROUND — same as Landing ── */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1563453802645-a46ba60b3fcb?q=80&w=2070&auto=format&fit=crop')",
          transform: "scale(1.04)",
        }}
      />
      {/* Color grade */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(2,10,18,0.92) 0%, rgba(3,15,25,0.78) 50%, rgba(4,8,18,0.90) 100%)",
        }}
      />
      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(3,12,16,0.3) 20%, rgba(3,12,16,0.85) 100%)",
        }}
      />
      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 w-full"
        style={{
          height: "40vh",
          background: "linear-gradient(to top, rgba(3,12,16,0.95) 0%, transparent 100%)",
        }}
      />

      {/* Glow blobs */}
      <div className="absolute" style={{ top: "10%", left: "20%", width: "600px", height: "350px", background: "radial-gradient(ellipse, rgba(56,189,248,0.08) 0%, transparent 65%)", pointerEvents: "none" }} />
      <div className="absolute" style={{ bottom: "10%", right: "15%", width: "500px", height: "500px", background: "radial-gradient(ellipse, rgba(139,92,246,0.07) 0%, transparent 60%)", pointerEvents: "none" }} />
      <div className="absolute" style={{ top: "40%", right: "5%", width: "350px", height: "350px", background: "radial-gradient(ellipse, rgba(34,211,238,0.05) 0%, transparent 65%)", pointerEvents: "none" }} />

      {/* Stars */}
      {[...Array(55)].map((_, i) => {
        const size = Math.random() * 1.8 + 0.5;
        return (
          <div key={i} style={{
            position: "absolute",
            width: `${size}px`, height: `${size}px`,
            borderRadius: "50%", background: "#fff",
            top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%`,
            opacity: 0.15,
            animation: `twinkle ${Math.random() * 5 + 3}s ease-in-out ${Math.random() * 6}s infinite`,
            pointerEvents: "none",
          }} />
        );
      })}

      {/* ── TOP LOGO BAR ── */}
      <Link
        to="/"
        className="fade-in absolute top-7 left-14 flex items-center gap-2.5 z-30"
        style={{ textDecoration: "none" }}
      >
        <div style={{
          width: "32px", height: "32px", borderRadius: "50%",
          background: "rgba(255,255,255,0.07)",
          border: "1px solid rgba(255,255,255,0.12)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "13px",
        }}>✦</div>
        <span style={{
          fontFamily: "'Syne', sans-serif", fontWeight: 600,
          fontSize: "16px", letterSpacing: "0.14em",
          textTransform: "uppercase", color: "rgba(255,255,255,0.75)",
        }}>Lumina</span>
      </Link>

      {/* ── LOGIN CARD ── */}
      <div
        className="fade-up relative z-20 w-full"
        style={{ maxWidth: "420px", margin: "0 20px" }}
      >
        <div
          style={{
            borderRadius: "28px",
            background: "rgba(4, 14, 24, 0.82)",
            border: "1px solid rgba(255,255,255,0.13)",
            backdropFilter: "blur(48px)",
            WebkitBackdropFilter: "blur(48px)",
            boxShadow: "0 32px 80px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.07)",
            padding: "44px 40px 40px",
          }}
        >
          {/* Card header */}
          <div style={{ marginBottom: "36px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "14px" }}>
              <div className="dot-pulse" style={{
                width: "6px", height: "6px", borderRadius: "50%",
                background: "#a78bfa", flexShrink: 0,
              }} />
              <span style={{
                fontSize: "10px", fontWeight: 500,
                letterSpacing: "0.2em", textTransform: "uppercase",
                color: "rgba(255,255,255,0.3)",
              }}>Welcome back</span>
            </div>

            <h1
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "52px",
                fontWeight: 300,
                lineHeight: 0.95,
                letterSpacing: "-1px",
                margin: 0,
                color: "#fff",
              }}
            >
              Sign in to<br />
              <em style={{ fontStyle: "italic", color: "rgba(255,255,255,0.48)", fontWeight: 300 }}>
                Lumina.
              </em>
            </h1>
          </div>

          {/* Error message */}
          {error && (
            <div
              className="error-msg"
              style={{
                marginBottom: "20px",
                padding: "12px 16px",
                borderRadius: "12px",
                background: "rgba(239,68,68,0.1)",
                border: "1px solid rgba(239,68,68,0.2)",
                fontSize: "13px",
                color: "rgba(252,165,165,0.9)",
                lineHeight: 1.5,
              }}
            >
              {error}
            </div>
          )}

          {/* Fields */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "28px" }}>
            {/* Email */}
            <div>
              <label style={{
                display: "block", fontSize: "11px", fontWeight: 500,
                letterSpacing: "0.14em", textTransform: "uppercase",
                color: "rgba(255,255,255,0.28)", marginBottom: "8px",
              }}>Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                className="login-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={handleKeyDown}
              />
            </div>

            {/* Password */}
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                <label style={{
                  fontSize: "11px", fontWeight: 500,
                  letterSpacing: "0.14em", textTransform: "uppercase",
                  color: "rgba(255,255,255,0.28)",
                }}>Password</label>
                <button style={{
                  background: "none", border: "none", cursor: "pointer",
                  fontSize: "11px", color: "rgba(167,139,250,0.6)",
                  letterSpacing: "0.04em", padding: 0,
                  transition: "color 0.2s",
                }}
                  onMouseEnter={(e) => e.currentTarget.style.color = "rgba(167,139,250,1)"}
                  onMouseLeave={(e) => e.currentTarget.style.color = "rgba(167,139,250,0.6)"}
                >
                  Forgot password?
                </button>
              </div>
              <input
                type="password"
                placeholder="••••••••"
                className="login-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={handleKeyDown}
              />
            </div>
          </div>

          {/* Login button */}
          <button
            onClick={handleLogin}
            disabled={loading || !email || !password}
            className="login-btn"
          >
            {loading ? (
              <><span className="spinner" />Signing in…</>
            ) : (
              "Continue →"
            )}
          </button>

          {/* Divider */}
          <div style={{
            display: "flex", alignItems: "center", gap: "14px",
            margin: "24px 0",
          }}>
            <div className="divider-line" />
            <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.2)", letterSpacing: "0.06em", whiteSpace: "nowrap" }}>
              new here?
            </span>
            <div className="divider-line" />
          </div>

          {/* Sign up link */}
          <Link
            to="/signup"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              width: "100%",
              padding: "13px",
              borderRadius: "14px",
              border: "1px solid rgba(255,255,255,0.1)",
              background: "rgba(255,255,255,0.03)",
              color: "rgba(255,255,255,0.55)",
              fontSize: "13px",
              letterSpacing: "0.04em",
              textDecoration: "none",
              transition: "background 0.2s, color 0.2s, border-color 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,0.07)";
              e.currentTarget.style.color = "#fff";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.18)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,0.03)";
              e.currentTarget.style.color = "rgba(255,255,255,0.55)";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
            }}
          >
            Create an account
          </Link>
        </div>

        {/* Bottom caption */}
        <p style={{
          textAlign: "center", marginTop: "20px",
          fontSize: "11px", color: "rgba(255,255,255,0.18)",
          letterSpacing: "0.06em",
        }}>
          Your space. Your pace. Always here.
        </p>
      </div>
    </div>
  );
}