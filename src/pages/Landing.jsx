import { C } from "../styles/theme.js";

// Geometric background shapes (no emojis)
const SHAPES = [
  { type: "circle",  top: "8%",  left: "4%",  size: 180, opacity: 0.07 },
  { type: "circle",  top: "60%", right: "2%", size: 240, opacity: 0.06 },
  { type: "rect",    top: "35%", left: "2%",  size: 90,  opacity: 0.05 },
  { type: "circle",  top: "15%", right: "8%", size: 130, opacity: 0.08 },
  { type: "rect",    bottom: "12%", left: "10%", size: 60, opacity: 0.05 },
  { type: "circle",  bottom: "20%", right: "14%", size: 100, opacity: 0.06 },
];

// Inline SVG logo mark (list bars + spark)
function LogoMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <rect x="4"  y="8"  width="22" height="5" rx="2.5" fill="url(#lg1)" />
      <rect x="4"  y="17" width="17" height="5" rx="2.5" fill="url(#lg1)" opacity="0.85" />
      <rect x="4"  y="26" width="12" height="5" rx="2.5" fill="url(#lg1)" opacity="0.70" />
      <polygon points="28,6 34,16 30,16 32,24 25,13 29,13" fill="#FFD6DC" opacity="0.96" />
      <defs>
        <linearGradient id="lg1" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFD6DC" />
          <stop offset="55%" stopColor="#4D8098" />
          <stop offset="100%" stopColor="#D6EDE8" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function Landing({ onChoose }) {
  return (
    <div style={{
      minHeight: "100vh",
      background: `linear-gradient(160deg, #131B2E 0%, #1F3A5F 48%, #2E5077 100%)`,
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: "32px 24px", position: "relative", overflow: "hidden",
    }}>

      {/* Fine dot texture */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle, rgba(214,237,232,0.09) 1.5px, transparent 1.5px)", backgroundSize: "28px 28px", pointerEvents: "none" }} />

      {/* Geometric floating shapes */}
      {SHAPES.map((s, i) => (
        <div key={i} style={{
          position: "absolute",
          top: s.top, bottom: s.bottom, left: s.left, right: s.right,
          width: s.size, height: s.size,
          borderRadius: s.type === "circle" ? "50%" : 20,
          background: i % 2 === 0 ? "rgba(255,214,220,0.13)" : "rgba(77,128,152,0.18)",
          border: i % 2 === 0 ? "1px solid rgba(255,214,220,0.22)" : "1px solid rgba(214,237,232,0.14)",
          pointerEvents: "none",
        }} />
      ))}

      {/* Soft radial glow spots */}
      <div style={{ position: "absolute", top: -160, right: -160, width: 520, height: 520, borderRadius: "50%", background: "rgba(255,214,220,0.14)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: -120, left: -120, width: 400, height: 400, borderRadius: "50%", background: "rgba(77,128,152,0.18)", pointerEvents: "none" }} />

      {/* ── HERO ── */}
      <div style={{ textAlign: "center", marginBottom: 44, position: "relative", zIndex: 1 }}>

        {/* Logo mark */}
        <div style={{
          width: 96, height: 96, borderRadius: 24,
          background: "linear-gradient(145deg, rgba(255,214,220,0.16), rgba(214,237,232,0.08))",
          border: "1.5px solid rgba(255,214,220,0.34)",
          display: "flex", alignItems: "center", justifyContent: "center",
          margin: "0 auto 22px",
          boxShadow: "0 0 48px rgba(255,214,220,0.25), 0 0 0 10px rgba(255,255,255,0.04)",
        }}>
          <LogoMark size={52} />
        </div>

        <h1 style={{ fontSize: 48, fontWeight: 900, color: "#fff", letterSpacing: -1.5, marginBottom: 10, textShadow: "0 2px 20px rgba(0,0,0,0.3)" }}>
          Listify AI
        </h1>
        <p style={{ fontSize: 17, color: "rgba(214,237,232,0.82)", marginBottom: 20, letterSpacing: 0.2 }}>
          Universal Multimodal Multi-Agent E-Commerce Engine
        </p>

        {/* Feature tags — no emojis */}
        <div style={{ display: "flex", justifyContent: "center", gap: 8, flexWrap: "wrap" }}>
          {[
            "Multi-Platform Ready — Amazon, Flipkart, Shopify",
            "Instant Catalog Management",
            "Enterprise Scaling",
          ].map((tag) => (
            <span key={tag} style={{
              background: "rgba(255,255,255,0.09)",
              border: "1px solid rgba(214,237,232,0.20)",
              borderRadius: 20, padding: "6px 16px",
              fontSize: 12, color: "rgba(255,255,255,0.88)",
              backdropFilter: "blur(4px)",
            }}>{tag}</span>
          ))}
        </div>
      </div>

      {/* ── CHOICE CARDS (Symmetric Light Pink) ── */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, width: "100%", maxWidth: 580, position: "relative", zIndex: 1 }}>

        {/* Seller card */}
        <div onClick={() => onChoose("seller")} style={{
          background: `linear-gradient(145deg, #FFF0F3 0%, #FFE2E6 48%, #FFD6DC 100%)`,
          borderRadius: 24, padding: "32px 22px",
          cursor: "pointer", textAlign: "center",
          boxShadow: "0 12px 40px rgba(19,27,46,0.32)",
          transition: "transform 0.2s, box-shadow 0.2s",
          position: "relative", overflow: "hidden",
          border: "1.5px solid rgba(255,255,255,0.65)",
        }}
          onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-5px) scale(1.02)"; e.currentTarget.style.boxShadow = "0 20px 50px rgba(255,214,220,0.40)"; }}
          onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0) scale(1)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(19,27,46,0.32)"; }}
        >
          <div style={{ position: "absolute", top: -40, right: -40, width: 120, height: 120, borderRadius: "50%", background: "rgba(255,255,255,0.42)" }} />
          {/* Store icon (SVG, no emoji) */}
          <div style={{ width: 56, height: 56, borderRadius: 16, background: "linear-gradient(135deg, #131B2E, #2E5077)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px", boxShadow: "0 6px 16px rgba(19,27,46,0.22)" }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FFD6DC" strokeWidth="1.8" strokeLinecap="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><polyline points="9,22 9,12 15,12 15,22" />
            </svg>
          </div>
          <div style={{ fontSize: 21, fontWeight: 900, color: "#131B2E", marginBottom: 6 }}>Seller Portal</div>
          <div style={{ fontSize: 13, color: "#2E5077", fontWeight: 500, lineHeight: 1.5, marginBottom: 18 }}>Manage catalog & list products across platforms</div>
          <div style={{
            display: "inline-block",
            background: "linear-gradient(135deg, #131B2E, #2E5077)",
            border: "1px solid rgba(46,80,119,0.3)",
            borderRadius: 20, padding: "8px 20px",
            fontSize: 13, color: "#FFD6DC", fontWeight: 700,
          }}>Open Dashboard →</div>
        </div>

        {/* Buyer card */}
        <div onClick={() => onChoose("buyer")} style={{
          background: `linear-gradient(145deg, #FFF0F3 0%, #FFE2E6 48%, #FFD6DC 100%)`,
          borderRadius: 24, padding: "32px 22px",
          cursor: "pointer", textAlign: "center",
          boxShadow: "0 12px 40px rgba(19,27,46,0.32)",
          transition: "transform 0.2s, box-shadow 0.2s",
          position: "relative", overflow: "hidden",
          border: "1.5px solid rgba(255,255,255,0.65)",
        }}
          onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-5px) scale(1.02)"; e.currentTarget.style.boxShadow = "0 20px 50px rgba(255,214,220,0.40)"; }}
          onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0) scale(1)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(19,27,46,0.32)"; }}
        >
          <div style={{ position: "absolute", top: -40, right: -40, width: 120, height: 120, borderRadius: "50%", background: "rgba(255,255,255,0.42)" }} />
          {/* Shopping bag icon (SVG, no emoji) */}
          <div style={{ width: 56, height: 56, borderRadius: 16, background: "linear-gradient(135deg, #131B2E, #2E5077)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px", boxShadow: "0 6px 16px rgba(19,27,46,0.22)" }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FFD6DC" strokeWidth="1.8" strokeLinecap="round">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 01-8 0" />
            </svg>
          </div>
          <div style={{ fontSize: 21, fontWeight: 900, color: "#131B2E", marginBottom: 6 }}>Buyer Marketplace</div>
          <div style={{ fontSize: 13, color: "#2E5077", fontWeight: 500, lineHeight: 1.5, marginBottom: 18 }}>Explore universal product catalog & stores</div>
          <div style={{
            display: "inline-block",
            background: "linear-gradient(135deg, #131B2E, #2E5077)",
            border: "1px solid rgba(46,80,119,0.3)",
            borderRadius: 20, padding: "8px 20px",
            fontSize: 13, color: "#FFD6DC", fontWeight: 700,
          }}>Explore Marketplace →</div>
        </div>
      </div>

      {/* Bottom accent bar */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 4, background: "linear-gradient(90deg, #2E5077, #4D8098, #FFD6DC, #D6EDE8, #2E5077)" }} />
    </div>
  );
}