// ── Inline SVG avatars — no image files needed ──

const Luna = ({ size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="luna-bg" cx="50%" cy="40%" r="65%">
        <stop offset="0%" stopColor="#3b2480"/>
        <stop offset="100%" stopColor="#0f0724"/>
      </radialGradient>
    </defs>
    <circle cx="50" cy="50" r="50" fill="url(#luna-bg)"/>
    {/* Stars */}
    <circle cx="14" cy="18" r="1.2" fill="white" opacity="0.7"/>
    <circle cx="83" cy="13" r="1.5" fill="white" opacity="0.6"/>
    <circle cx="78" cy="38" r="1"   fill="white" opacity="0.5"/>
    <circle cx="18" cy="72" r="1"   fill="white" opacity="0.4"/>
    <circle cx="88" cy="68" r="1.2" fill="white" opacity="0.5"/>
    {/* Hair back */}
    <ellipse cx="50" cy="28" rx="23" ry="21" fill="#b8a9e8"/>
    {/* Face */}
    <ellipse cx="50" cy="54" rx="17" ry="19" fill="#f5e0cc"/>
    {/* Hair sides */}
    <ellipse cx="30" cy="52" rx="9"  ry="15" fill="#b8a9e8"/>
    <ellipse cx="70" cy="52" rx="9"  ry="15" fill="#b8a9e8"/>
    {/* Neck */}
    <rect x="44" y="70" width="12" height="10" rx="4" fill="#f0d4bc"/>
    {/* Eyes */}
    <ellipse cx="43" cy="51" rx="4"   ry="4.5" fill="#5b3fa0"/>
    <ellipse cx="57" cy="51" rx="4"   ry="4.5" fill="#5b3fa0"/>
    <circle  cx="44.5" cy="49.5" r="1.4" fill="white" opacity="0.95"/>
    <circle  cx="58.5" cy="49.5" r="1.4" fill="white" opacity="0.95"/>
    {/* Nose */}
    <path d="M49 56 Q50 58 51 56" stroke="#c9957a" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
    {/* Smile */}
    <path d="M44 61 Q50 65.5 56 61" stroke="#c47c72" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
    {/* Cheeks */}
    <ellipse cx="40" cy="59" rx="5" ry="3" fill="#ffb3a5" opacity="0.35"/>
    <ellipse cx="60" cy="59" rx="5" ry="3" fill="#ffb3a5" opacity="0.35"/>
    {/* Crescent moon accessory */}
    <path d="M62 23 Q70 18 69 28 Q61 27 62 23Z" fill="#ffd700" opacity="0.95"/>
  </svg>
);

const Nova = ({ size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="nova-bg" cx="50%" cy="40%" r="65%">
        <stop offset="0%" stopColor="#7c3a00"/>
        <stop offset="100%" stopColor="#2a0f00"/>
      </radialGradient>
    </defs>
    <circle cx="50" cy="50" r="50" fill="url(#nova-bg)"/>
    {/* Sparkles */}
    <path d="M15 20 L16.5 17 L18 20 L15 20Z" fill="#ffd700" opacity="0.8"/>
    <path d="M80 12 L81.5 9  L83 12 L80 12Z" fill="#ffd700" opacity="0.7"/>
    <path d="M85 60 L86.5 57 L88 60 L85 60Z" fill="#ffd700" opacity="0.6"/>
    <circle cx="20" cy="75" r="1.2" fill="#ffcc44" opacity="0.6"/>
    {/* Hair back - golden */}
    <ellipse cx="50" cy="26" rx="24" ry="22" fill="#e8a020"/>
    {/* Hair flow */}
    <ellipse cx="28" cy="50" rx="9"  ry="16" fill="#d4901a"/>
    <ellipse cx="72" cy="50" rx="9"  ry="16" fill="#d4901a"/>
    {/* Face */}
    <ellipse cx="50" cy="54" rx="17" ry="19" fill="#fde8cc"/>
    {/* Neck */}
    <rect x="44" y="70" width="12" height="10" rx="4" fill="#f8d8b8"/>
    {/* Eyes - amber */}
    <ellipse cx="43" cy="51" rx="4"   ry="4.5" fill="#c06010"/>
    <ellipse cx="57" cy="51" rx="4"   ry="4.5" fill="#c06010"/>
    <circle  cx="44.5" cy="49.5" r="1.4" fill="white" opacity="0.9"/>
    <circle  cx="58.5" cy="49.5" r="1.4" fill="white" opacity="0.9"/>
    {/* Nose */}
    <path d="M49 56 Q50 58 51 56" stroke="#c8906a" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
    {/* Wide bright smile */}
    <path d="M43 61 Q50 67 57 61" stroke="#c06848" strokeWidth="2" fill="none" strokeLinecap="round"/>
    {/* Cheeks */}
    <ellipse cx="40" cy="58" rx="5" ry="3" fill="#ffb080" opacity="0.4"/>
    <ellipse cx="60" cy="58" rx="5" ry="3" fill="#ffb080" opacity="0.4"/>
    {/* Star in hair */}
    <path d="M57 20 L58.2 23.6 L62 23.6 L59 25.8 L60.2 29.4 L57 27.2 L53.8 29.4 L55 25.8 L52 23.6 L55.8 23.6Z" fill="#fff" opacity="0.9" transform="scale(0.7) translate(25,10)"/>
  </svg>
);

const Aiko = ({ size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="aiko-bg" cx="50%" cy="40%" r="65%">
        <stop offset="0%" stopColor="#6b1a3a"/>
        <stop offset="100%" stopColor="#240a18"/>
      </radialGradient>
    </defs>
    <circle cx="50" cy="50" r="50" fill="url(#aiko-bg)"/>
    {/* Petals bg */}
    <circle cx="20" cy="22" r="3" fill="#ff8fbe" opacity="0.25"/>
    <circle cx="80" cy="18" r="2" fill="#ff8fbe" opacity="0.2"/>
    <circle cx="15" cy="65" r="2" fill="#ff8fbe" opacity="0.2"/>
    <circle cx="85" cy="72" r="3" fill="#ff8fbe" opacity="0.25"/>
    {/* Hair back - black */}
    <ellipse cx="50" cy="27" rx="23" ry="21" fill="#1a1018"/>
    {/* Hair sides */}
    <ellipse cx="29" cy="51" rx="9"  ry="16" fill="#1a1018"/>
    <ellipse cx="71" cy="51" rx="9"  ry="16" fill="#1a1018"/>
    {/* Face */}
    <ellipse cx="50" cy="54" rx="17" ry="19" fill="#fce8d8"/>
    {/* Neck */}
    <rect x="44" y="70" width="12" height="10" rx="4" fill="#f8dcc8"/>
    {/* Eyes - soft brown */}
    <ellipse cx="43" cy="51" rx="4"   ry="4.5" fill="#4a2010"/>
    <ellipse cx="57" cy="51" rx="4"   ry="4.5" fill="#4a2010"/>
    <circle  cx="44.5" cy="49.5" r="1.4" fill="white" opacity="0.95"/>
    <circle  cx="58.5" cy="49.5" r="1.4" fill="white" opacity="0.95"/>
    {/* Nose */}
    <path d="M49 56 Q50 58 51 56" stroke="#c8906a" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
    {/* Gentle smile */}
    <path d="M45 61 Q50 65 55 61" stroke="#c06070" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
    {/* Rosy cheeks */}
    <ellipse cx="40" cy="58" rx="5.5" ry="3.5" fill="#ff90b0" opacity="0.35"/>
    <ellipse cx="60" cy="58" rx="5.5" ry="3.5" fill="#ff90b0" opacity="0.35"/>
    {/* Cherry blossom hair pin */}
    <circle cx="65" cy="26" r="5" fill="#ff6ea0" opacity="0.9"/>
    <circle cx="65" cy="21" r="2" fill="#ff9abe" opacity="0.8"/>
    <circle cx="70" cy="26" r="2" fill="#ff9abe" opacity="0.8"/>
    <circle cx="65" cy="31" r="2" fill="#ff9abe" opacity="0.8"/>
    <circle cx="60" cy="26" r="2" fill="#ff9abe" opacity="0.8"/>
    <circle cx="65" cy="26" r="1.5" fill="#ffe0ee"/>
  </svg>
);

const Astra = ({ size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="astra-bg" cx="50%" cy="40%" r="65%">
        <stop offset="0%" stopColor="#0a1a3a"/>
        <stop offset="100%" stopColor="#020810"/>
      </radialGradient>
    </defs>
    <circle cx="50" cy="50" r="50" fill="url(#astra-bg)"/>
    {/* Constellation dots */}
    <circle cx="15" cy="15" r="1.5" fill="#a8d8ff" opacity="0.8"/>
    <circle cx="25" cy="20" r="1"   fill="#a8d8ff" opacity="0.6"/>
    <line x1="15" y1="15" x2="25" y2="20" stroke="#a8d8ff" strokeWidth="0.5" opacity="0.3"/>
    <circle cx="80" cy="20" r="1.5" fill="#a8d8ff" opacity="0.7"/>
    <circle cx="88" cy="30" r="1"   fill="#a8d8ff" opacity="0.5"/>
    <line x1="80" y1="20" x2="88" y2="30" stroke="#a8d8ff" strokeWidth="0.5" opacity="0.3"/>
    <circle cx="10" cy="65" r="1"   fill="#a8d8ff" opacity="0.5"/>
    <circle cx="90" cy="60" r="1.2" fill="#a8d8ff" opacity="0.6"/>
    {/* Hair back - dark navy */}
    <ellipse cx="50" cy="26" rx="23" ry="21" fill="#0e2044"/>
    {/* Hair sides - sleek */}
    <ellipse cx="29" cy="50" rx="8"  ry="15" fill="#0e2044"/>
    <ellipse cx="71" cy="50" rx="8"  ry="15" fill="#0e2044"/>
    {/* Face */}
    <ellipse cx="50" cy="54" rx="17" ry="19" fill="#ecdccc"/>
    {/* Neck */}
    <rect x="44" y="70" width="12" height="10" rx="4" fill="#e8d4c0"/>
    {/* Eyes - ice blue */}
    <ellipse cx="43" cy="51" rx="4"   ry="4.5" fill="#2060b0"/>
    <ellipse cx="57" cy="51" rx="4"   ry="4.5" fill="#2060b0"/>
    <circle  cx="44.5" cy="49.5" r="1.4" fill="white" opacity="0.95"/>
    <circle  cx="58.5" cy="49.5" r="1.4" fill="white" opacity="0.95"/>
    {/* Nose */}
    <path d="M49 56 Q50 58 51 56" stroke="#b88868" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
    {/* Elegant smile */}
    <path d="M45 61 Q50 65 55 61" stroke="#a06858" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
    {/* Cheeks */}
    <ellipse cx="40" cy="58" rx="5" ry="3" fill="#a8c8ff" opacity="0.2"/>
    <ellipse cx="60" cy="58" rx="5" ry="3" fill="#a8c8ff" opacity="0.2"/>
    {/* Star hair accessory */}
    <path d="M62 22 L63 19 L64 22 L67 22 L65 24 L66 27 L63 25 L60 27 L61 24 L59 22Z" fill="#ffd700" opacity="0.95"/>
  </svg>
);

const Echo = ({ size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="echo-bg" cx="50%" cy="40%" r="65%">
        <stop offset="0%" stopColor="#0d2b2b"/>
        <stop offset="100%" stopColor="#050f14"/>
      </radialGradient>
    </defs>
    <circle cx="50" cy="50" r="50" fill="url(#echo-bg)"/>
    {/* Mystic particles */}
    <circle cx="13" cy="25" r="1.5" fill="#40e0d0" opacity="0.6"/>
    <circle cx="85" cy="15" r="1"   fill="#8040ff" opacity="0.7"/>
    <circle cx="88" cy="55" r="1.5" fill="#40e0d0" opacity="0.5"/>
    <circle cx="12" cy="60" r="1"   fill="#8040ff" opacity="0.5"/>
    <circle cx="50" cy="8"  r="1.2" fill="#40e0d0" opacity="0.5"/>
    {/* Hair back - teal */}
    <ellipse cx="50" cy="26" rx="23" ry="21" fill="#1a6060"/>
    {/* Hair sides */}
    <ellipse cx="29" cy="50" rx="9"  ry="16" fill="#1a6060"/>
    <ellipse cx="71" cy="50" rx="9"  ry="16" fill="#1a6060"/>
    {/* Face */}
    <ellipse cx="50" cy="54" rx="17" ry="19" fill="#e8dce8"/>
    {/* Neck */}
    <rect x="44" y="70" width="12" height="10" rx="4" fill="#e0d0e0"/>
    {/* Eyes - violet */}
    <ellipse cx="43" cy="51" rx="4"   ry="4.5" fill="#6020a0"/>
    <ellipse cx="57" cy="51" rx="4"   ry="4.5" fill="#6020a0"/>
    <circle  cx="44.5" cy="49.5" r="1.4" fill="white" opacity="0.95"/>
    <circle  cx="58.5" cy="49.5" r="1.4" fill="white" opacity="0.95"/>
    {/* Nose */}
    <path d="M49 56 Q50 58 51 56" stroke="#9878a8" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
    {/* Mysterious smile */}
    <path d="M45 61 Q50 64.5 55 61" stroke="#9060a0" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
    {/* Cheeks */}
    <ellipse cx="40" cy="58" rx="5" ry="3" fill="#c080ff" opacity="0.2"/>
    <ellipse cx="60" cy="58" rx="5" ry="3" fill="#c080ff" opacity="0.2"/>
    {/* Crystal orb accessory */}
    <circle cx="64" cy="24" r="5"   fill="#40c0c0" opacity="0.35"/>
    <circle cx="64" cy="24" r="4"   fill="none" stroke="#40e0e0" strokeWidth="1" opacity="0.7"/>
    <circle cx="62.5" cy="22.5" r="1.5" fill="white" opacity="0.5"/>
  </svg>
);

export const AVATARS = [
  { key: "luna",  name: "Luna", tagline: "Mystical & calm",       accent: "rgba(139,92,246,", Component: Luna  },
  { key: "nova",  name: "Nova", tagline: "Bright & energetic",    accent: "rgba(251,146,60,", Component: Nova  },
  { key: "aiko",  name: "Aiko", tagline: "Sweet & gentle",        accent: "rgba(244,114,182,",Component: Aiko  },
  { key: "astra", name: "Astra",tagline: "Elegant & wise",        accent: "rgba(56,189,248,", Component: Astra },
  { key: "echo",  name: "Echo", tagline: "Mysterious & deep",     accent: "rgba(52,211,153,", Component: Echo  },
];

// Main export — renders correct avatar SVG by key
export default function AvatarSVG({ avatarKey = "luna", size = 40 }) {
  const found = AVATARS.find((a) => a.key === avatarKey);
  if (!found) return null;
  const { Component } = found;
  return <Component size={size} />;
}