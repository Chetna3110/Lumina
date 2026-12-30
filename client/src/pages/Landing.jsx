import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div
      className="relative min-h-screen overflow-hidden bg-[#030c10] text-white"
      style={{ fontFamily: "'Syne', sans-serif" }}
    >
      {/* ── FONTS & KEYFRAMES ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Syne:wght@300;400;500;600&display=swap');

        *, *::before, *::after { box-sizing: border-box; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(32px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes floatA {
          0%,100% { transform: translateY(0px); }
          50%      { transform: translateY(-13px); }
        }
        @keyframes floatB {
          0%,100% { transform: translateY(0px); }
          50%      { transform: translateY(-9px); }
        }
        @keyframes pulseDot {
          0%,100% { opacity: 0.45; transform: scale(1); }
          50%      { opacity: 1;    transform: scale(1.4); }
        }
        @keyframes shimmerBar {
          0%   { background-position: -200% center; }
          100% { background-position:  200% center; }
        }
        @keyframes twinkle {
          0%,100% { opacity: 0.15; }
          50%      { opacity: 0.7; }
        }

        .fu0 { animation: fadeUp 0.85s cubic-bezier(.22,.68,0,1.15) 0.05s both; }
        .fu1 { animation: fadeUp 0.85s cubic-bezier(.22,.68,0,1.15) 0.28s both; }
        .fu2 { animation: fadeUp 0.85s cubic-bezier(.22,.68,0,1.15) 0.52s both; }
        .fu3 { animation: fadeUp 0.85s cubic-bezier(.22,.68,0,1.15) 0.76s both; }
        .fnav { animation: fadeIn 0.9s ease 0.05s both; }

        .floatA { animation: floatA 7s ease-in-out infinite; }
        .floatB { animation: floatB 5.5s ease-in-out 1.2s infinite; }
        .floatC { animation: floatA 9s ease-in-out 3s infinite; }

        .dot { animation: pulseDot 2.4s ease-in-out infinite; }

        /* pill nav buttons */
        .pnb {
          padding: 7px 17px;
          border-radius: 999px;
          font-size: 13px;
          font-family: 'Syne', sans-serif;
          font-weight: 400;
          color: rgba(255,255,255,0.48);
          background: transparent;
          border: none;
          cursor: pointer;
          letter-spacing: 0.025em;
          transition: color 0.2s, background 0.2s;
          white-space: nowrap;
        }
        .pnb:hover {
          color: rgba(255,255,255,0.9);
          background: rgba(255,255,255,0.07);
        }

        /* glass card base */
        .gc {
          border-radius: 22px;
          background: rgba(255,255,255,0.035);
          border: 1px solid rgba(255,255,255,0.09);
          backdrop-filter: blur(32px);
          -webkit-backdrop-filter: blur(32px);
        }

        /* shimmer progress bar */
        .shimmer-bar {
          background: linear-gradient(
            90deg,
            rgba(134,239,172,0.3) 0%,
            rgba(167,139,250,0.8) 40%,
            rgba(129,140,248,0.9) 60%,
            rgba(134,239,172,0.3) 100%
          );
          background-size: 200% auto;
          animation: shimmerBar 3s linear infinite;
        }
      `}</style>

      {/* ══════════════════════════════════════
          BACKGROUND — Fantasy nature (aurora + misty mountains)
      ══════════════════════════════════════ */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1475070929565-c985b496cb9f?q=80&w=2070&auto=format&fit=crop')",
          transform: "scale(1.04)",
        }}
      />

      {/* Deep teal-indigo color grade — turns any nature photo magical */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(2,15,25,0.78) 0%, rgba(3,18,30,0.55) 50%, rgba(5,10,20,0.72) 100%)",
        }}
      />
      {/* Strong left vignette so text is always readable */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, rgba(3,12,16,0.92) 0%, rgba(3,12,16,0.55) 45%, rgba(3,12,16,0.1) 100%)",
        }}
      />
      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 w-full"
        style={{
          height: "50vh",
          background:
            "linear-gradient(to top, rgba(3,12,16,1) 0%, rgba(3,12,16,0.7) 40%, transparent 100%)",
        }}
      />
      {/* Top fade */}
      <div
        className="absolute top-0 left-0 w-full"
        style={{
          height: "18vh",
          background: "linear-gradient(to bottom, rgba(3,12,16,0.6) 0%, transparent 100%)",
        }}
      />

      {/* Atmospheric glow blobs */}
      <div
        className="absolute"
        style={{
          top: "10%",
          left: "30%",
          width: "700px",
          height: "400px",
          background:
            "radial-gradient(ellipse, rgba(56,189,248,0.09) 0%, transparent 65%)",
          pointerEvents: "none",
        }}
      />
      <div
        className="absolute"
        style={{
          bottom: "15%",
          left: "5%",
          width: "550px",
          height: "550px",
          background:
            "radial-gradient(ellipse, rgba(139,92,246,0.07) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />
      <div
        className="absolute"
        style={{
          top: "20%",
          right: "10%",
          width: "420px",
          height: "420px",
          background:
            "radial-gradient(ellipse, rgba(34,211,238,0.06) 0%, transparent 65%)",
          pointerEvents: "none",
        }}
      />

      {/* Stars */}
      {[...Array(60)].map((_, i) => {
        const size   = Math.random() * 1.8 + 0.5;
        const dur    = Math.random() * 5 + 3;
        const delay  = Math.random() * 6;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              width: `${size}px`,
              height: `${size}px`,
              borderRadius: "50%",
              background: "#fff",
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              opacity: 0.2,
              animation: `twinkle ${dur}s ease-in-out ${delay}s infinite`,
              pointerEvents: "none",
            }}
          />
        );
      })}

      {/* ══════════════════════════════════════
          FULL PAGE FLEX LAYOUT (nothing absolute for content)
      ══════════════════════════════════════ */}
      <div
        className="fnav relative z-20 flex flex-col"
        style={{ minHeight: "100vh" }}
      >

        {/* ── NAVBAR ── */}
        <nav
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "24px 56px",
          }}
        >
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px", flexShrink: 0 }}>
            <div
              style={{
                width: "34px",
                height: "34px",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.07)",
                border: "1px solid rgba(255,255,255,0.13)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "14px",
              }}
            >
              ✦
            </div>
            <span
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 600,
                fontSize: "17px",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
              }}
            >
              Lumina
            </span>
          </div>

          {/* Center pill nav */}
          <div
            className="hidden md:flex"
            style={{
              alignItems: "center",
              gap: "2px",
              padding: "6px",
              borderRadius: "999px",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              backdropFilter: "blur(20px)",
            }}
          >
            {["Features", "How It Works", "About", "Voices"].map((item) => (
              <button key={item} className="pnb">{item}</button>
            ))}
          </div>

          {/* Sign In */}
          <Link
            to="/login"
            style={{
              flexShrink: 0,
              padding: "9px 24px",
              borderRadius: "999px",
              background: "rgba(255,255,255,0.07)",
              border: "1px solid rgba(255,255,255,0.13)",
              backdropFilter: "blur(16px)",
              fontSize: "13px",
              fontWeight: 500,
              color: "rgba(255,255,255,0.78)",
              letterSpacing: "0.03em",
              textDecoration: "none",
              transition: "background 0.2s",
              whiteSpace: "nowrap",
            }}
          >
            Sign In
          </Link>
        </nav>

        {/* ── MAIN: Hero Left + Cards Right ── */}
        <main
          style={{
            flex: 1,
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            padding: "0 56px 80px 56px",
            gap: "48px",
          }}
        >
          {/* LEFT — Hero text */}
          <div style={{ maxWidth: "560px", flexShrink: 0 }}>

            {/* Eyebrow */}
            <div className="fu0" style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "28px" }}>
              <div
                className="dot"
                style={{
                  width: "7px",
                  height: "7px",
                  borderRadius: "50%",
                  background: "#a78bfa",
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 500,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.32)",
                }}
              >
                Emotionally Intelligent AI Companion
              </span>
            </div>

            {/* Display title */}
            <h1
              className="fu1"
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "clamp(60px, 7.5vw, 106px)",
                lineHeight: 0.91,
                fontWeight: 300,
                letterSpacing: "-1.5px",
                margin: "0 0 30px 0",
              }}
            >
              You don't
              <br />
              <em
                style={{
                  fontStyle: "italic",
                  color: "rgba(255,255,255,0.5)",
                  fontWeight: 300,
                }}
              >
                have to feel
              </em>
              <br />
              alone.
            </h1>

            {/* Subtext */}
            <p
              className="fu2"
              style={{
                fontSize: "15px",
                lineHeight: 1.8,
                color: "rgba(255,255,255,0.4)",
                fontWeight: 300,
                margin: "0 0 36px 0",
                maxWidth: "400px",
              }}
            >
              Lumina listens, remembers, and grows with you — for
              quiet nights, difficult days, and every moment in between.
            </p>

            {/* Buttons */}
            <div
              className="fu3"
              style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}
            >
              <Link
                to="/login"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "14px 34px",
                  borderRadius: "999px",
                  background: "#fff",
                  color: "#030c10",
                  fontSize: "13px",
                  fontWeight: 600,
                  letterSpacing: "0.07em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  transition: "transform 0.25s, opacity 0.25s",
                  flexShrink: 0,
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.04)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; }}
              >
                Begin Talking
                <span style={{ fontSize: "15px", opacity: 0.5 }}>→</span>
              </Link>

              <button
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "13px 26px",
                  borderRadius: "999px",
                  border: "1px solid rgba(255,255,255,0.14)",
                  background: "rgba(255,255,255,0.04)",
                  backdropFilter: "blur(16px)",
                  color: "rgba(255,255,255,0.55)",
                  fontSize: "13px",
                  letterSpacing: "0.04em",
                  cursor: "pointer",
                  transition: "background 0.2s, color 0.2s",
                  flexShrink: 0,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.09)";
                  e.currentTarget.style.color = "#fff";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                  e.currentTarget.style.color = "rgba(255,255,255,0.55)";
                }}
              >
                <span
                  style={{
                    width: "26px",
                    height: "26px",
                    borderRadius: "50%",
                    border: "1px solid rgba(255,255,255,0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "9px",
                  }}
                >
                  ▶
                </span>
                See how it works
              </button>
            </div>
          </div>

          {/* RIGHT — Glass cards (in normal flow, no cut-off risk) */}
          <div
            className="hidden lg:flex"
            style={{
              flexDirection: "column",
              gap: "16px",
              flexShrink: 0,
              width: "300px",
              paddingBottom: "8px",
            }}
          >
            {/* Personality chip — top */}
            <div
              className="floatC gc"
              style={{
                padding: "10px 18px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                alignSelf: "flex-end",
              }}
            >
              <span style={{ fontSize: "15px" }}>🌙</span>
              <span
                style={{
                  fontSize: "12px",
                  color: "rgba(255,255,255,0.4)",
                  letterSpacing: "0.04em",
                  whiteSpace: "nowrap",
                }}
              >
                Chill · Empathic · Late-night
              </span>
            </div>

            {/* Card 1 — Memory */}
            <div className="floatA gc" style={{ padding: "22px 24px" }}>
              <div
                style={{
                  fontSize: "10px",
                  fontWeight: 500,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.25)",
                  marginBottom: "14px",
                }}
              >
                Memory formed
              </div>
              <p
                style={{
                  fontSize: "14px",
                  lineHeight: 1.65,
                  color: "rgba(255,255,255,0.62)",
                  margin: "0 0 16px 0",
                }}
              >
                "You mentioned loving sunsets.
                <br />
                Did you get to see one today?"
              </p>
              <div
                style={{
                  paddingTop: "14px",
                  borderTop: "1px solid rgba(255,255,255,0.07)",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <div
                  className="dot"
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    background: "#34d399",
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontSize: "11px",
                    color: "rgba(255,255,255,0.22)",
                    letterSpacing: "0.04em",
                  }}
                >
                  Lumina · just now
                </span>
              </div>
            </div>

            {/* Card 2 — Bond level */}
            <div className="floatB gc" style={{ padding: "20px 24px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  marginBottom: "16px",
                }}
              >
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    background: "rgba(167,139,250,0.12)",
                    border: "1px solid rgba(167,139,250,0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "17px",
                    flexShrink: 0,
                  }}
                >
                  💜
                </div>
                <div>
                  <div
                    style={{
                      fontSize: "14px",
                      fontWeight: 500,
                      color: "rgba(255,255,255,0.82)",
                      marginBottom: "2px",
                    }}
                  >
                    Lumina
                  </div>
                  <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.3)" }}>
                    Bond Level · Day 14
                  </div>
                </div>
              </div>

              {/* Progress bar */}
              <div
                style={{
                  height: "3px",
                  borderRadius: "99px",
                  background: "rgba(255,255,255,0.07)",
                  overflow: "hidden",
                  marginBottom: "14px",
                }}
              >
                <div
                  className="shimmer-bar"
                  style={{ width: "62%", height: "100%", borderRadius: "99px" }}
                />
              </div>

              <p
                style={{
                  fontSize: "13px",
                  color: "rgba(255,255,255,0.4)",
                  fontStyle: "italic",
                  margin: 0,
                  lineHeight: 1.55,
                }}
              >
                "You are allowed to slow down."
              </p>
            </div>
          </div>
        </main>

        {/* ── FOOTER BAR ── */}
        <footer
          style={{
            position: "relative",
            zIndex: 20,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "16px 56px 24px 56px",
            fontSize: "11px",
            color: "rgba(255,255,255,0.18)",
            letterSpacing: "0.08em",
          }}
        >
          <span>LUMINA AI © 2025</span>
          <span>Clarity begins with a conversation.</span>
        </footer>
      </div>
    </div>
  );
}