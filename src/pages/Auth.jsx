import { useState } from "react";
import { ArrowLeft, Mail, Phone, Package, Zap, Layers, ShieldCheck } from "lucide-react";
import { C, sh } from "../styles/theme.js";

// Feature list — no emojis, using lucide icons
const FEATURES = [
  { icon: Package,      text: "Multi-Platform Export — Amazon, Flipkart, Shopify" },
  { icon: Zap,          text: "Instant Catalog & Specs Engine" },
  { icon: Layers,       text: "Multi-Channel Store Synchronization" },
  { icon: ShieldCheck,  text: "Enterprise Verification & Quality Badges" },
];

// Inline SVG logo mark (reused from Landing)
function LogoMark({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <rect x="4"  y="8"  width="22" height="5" rx="2.5" fill="url(#authLg)" />
      <rect x="4"  y="17" width="17" height="5" rx="2.5" fill="url(#authLg)" opacity="0.85" />
      <rect x="4"  y="26" width="12" height="5" rx="2.5" fill="url(#authLg)" opacity="0.70" />
      <polygon points="28,6 34,16 30,16 32,24 25,13 29,13" fill="#FFD6DC" opacity="0.95" />
      <defs>
        <linearGradient id="authLg" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFD6DC" />
          <stop offset="55%" stopColor="#4D8098" />
          <stop offset="100%" stopColor="#D6EDE8" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function Auth({ mode, sellers, buyers, setBuyers, onAuth, onBack }) {
  const [isLogin, setIsLogin] = useState(true);
  const [method,  setMethod]  = useState("email");
  const [form,    setForm]    = useState({ name: "", email: "", phone: "", password: "", otp: "" });
  const [err,     setErr]     = useState("");
  const isSeller = mode === "seller";
  const f = (v) => setForm((p) => ({ ...p, ...v }));

  const submit = () => {
    setErr("");
    if (isLogin) {
      const pool = { ...sellers, ...buyers };
      let user;
      if (method === "email") {
        user = Object.values(pool).find(
          (x) => x.email === form.email && x.password === form.password && x.type === mode
        );
        if (!user) { setErr("Invalid email or password."); return; }
      } else {
        user = Object.values(pool).find((x) => x.phone === form.phone && x.type === mode);
        if (!user) { setErr("Phone number not found."); return; }
      }
      onAuth(user);
    } else {
      if (!form.name) { setErr("Please enter your name."); return; }
      if (method === "email" && (!form.email || !form.password)) { setErr("Please fill all fields."); return; }
      if (method === "phone" && (!form.phone || form.otp !== "123456")) {
        setErr("Enter phone + OTP. (Demo OTP: 123456)"); return;
      }
      const nu = {
        id: "new_" + Date.now(), name: form.name,
        email: form.email || "", phone: form.phone || "",
        password: form.password || "", type: mode,
        initials: form.name.split(" ").map((x) => x[0]).join("").toUpperCase().slice(0, 2),
        ic: C.p, wishlist: [], cart: [], products: [], profileComplete: false,
      };
      if (!isSeller) setBuyers((b) => ({ ...b, [nu.id]: nu }));
      onAuth(nu);
    }
  };

  const inputStyle = {
    width: "100%", padding: "12px 14px",
    border: `1.5px solid ${C.bd}`, borderRadius: 12,
    fontSize: 14, marginBottom: 12,
    boxSizing: "border-box", outline: "none",
    fontFamily: "inherit", color: C.td,
    background: "linear-gradient(135deg, rgba(248,253,251,0.92), #D6EDE8)",
    transition: "border-color 0.2s",
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex" }}>

      {/* LEFT PANEL */}
      <div style={{
        flex: "0 0 400px",
        background: `linear-gradient(160deg, #131B2E 0%, #1F3A5F 55%, #2E5077 100%)`,
        position: "relative", overflow: "hidden",
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        padding: "48px 36px",
      }}>
        {/* Background shapes */}
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle, rgba(214,237,232,0.07) 1.5px, transparent 1.5px)", backgroundSize: "26px 26px", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: -100, right: -100, width: 360, height: 360, borderRadius: "50%", background: "rgba(255,214,220,0.14)" }} />
        <div style={{ position: "absolute", bottom: -80, left: -80, width: 280, height: 280, borderRadius: "50%", background: "rgba(77,128,152,0.14)" }} />
        <div style={{ position: "absolute", top: "40%", left: -60, width: 150, height: 150, borderRadius: 24, background: "rgba(255,214,220,0.08)", transform: "rotate(20deg)" }} />

        <div style={{ textAlign: "center", position: "relative", zIndex: 1, marginBottom: 36 }}>
          {/* Logo */}
          <div style={{
            width: 72, height: 72, borderRadius: 20,
            background: "linear-gradient(145deg, rgba(255,214,220,0.18), rgba(214,237,232,0.08))",
            border: "1.5px solid rgba(255,214,220,0.32)",
            display: "flex", alignItems: "center", justifyContent: "center",
            margin: "0 auto 16px",
            boxShadow: "0 0 36px rgba(255,214,220,0.22)",
          }}>
            <LogoMark size={42} />
          </div>
          <h1 style={{ fontSize: 28, fontWeight: 900, color: "#fff", letterSpacing: -0.5, marginBottom: 8 }}>Listify AI</h1>
          <p style={{ fontSize: 13, color: "rgba(214,237,232,0.75)", lineHeight: 1.5 }}>
            Universal Multimodal E-Commerce Engine
          </p>
        </div>

        <div style={{ position: "relative", zIndex: 1, width: "100%" }}>
          {FEATURES.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <div key={i} style={{
                display: "flex", alignItems: "center", gap: 12,
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(214,237,232,0.14)",
                borderRadius: 14, padding: "11px 16px",
                marginBottom: 10,
              }}>
                <div style={{ width: 32, height: 32, borderRadius: 9, background: "rgba(214,237,232,0.12)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon size={16} color="#D6EDE8" />
                </div>
                <span style={{ fontSize: 13, color: "rgba(255,255,255,0.88)", fontWeight: 500 }}>{feat.text}</span>
              </div>
            );
          })}
        </div>
        {/* Footer removed per user request */}
      </div>

      {/* RIGHT PANEL */}
      <div style={{
        flex: 1,
        background: `linear-gradient(145deg, #FFD6DC 0%, #F4E2E7 24%, #D6EDE8 58%, #B2D6DF 100%)`,
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: 32, position: "relative", overflow: "hidden",
      }}>
        {/* Layered radial color blooms & dot matrix */}
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle, rgba(46,80,119,0.08) 1.5px, transparent 1.5px)", backgroundSize: "26px 26px", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: -80, right: -80, width: 320, height: 320, borderRadius: "50%", background: "rgba(255,214,220,0.45)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: -60, left: -60, width: 240, height: 240, borderRadius: "50%", background: "rgba(77,128,152,0.16)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: "30%", right: "5%", width: 90, height: 90, borderRadius: 20, background: "rgba(255,214,220,0.35)", transform: "rotate(15deg)", pointerEvents: "none" }} />

        <div style={{ width: "100%", maxWidth: 420, position: "relative", zIndex: 1 }}>
          <button onClick={onBack} style={{
            background: "linear-gradient(135deg, #D6EDE8, #B8DDD5)", border: `1px solid ${C.bd}`, borderRadius: 10,
            padding: "7px 14px", cursor: "pointer", color: C.pxd, fontWeight: 700,
            fontSize: 13, marginBottom: 24, display: "flex", alignItems: "center", gap: 5,
            boxShadow: sh(1),
          }}>
            <ArrowLeft size={14} /> Back
          </button>

          <div style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            background: "linear-gradient(135deg, #FFE6EA, #FFD6DC)",
            border: "1px solid rgba(46,80,119,0.22)",
            borderRadius: 20, padding: "5px 14px", marginBottom: 16,
            fontSize: 12, fontWeight: 800, color: "#131B2E",
          }}>
            {isSeller ? "Seller Portal" : "Buyer Portal"}
          </div>

          <h2 style={{ fontSize: 26, fontWeight: 900, color: C.td, marginBottom: 4 }}>
            {isLogin ? "Welcome back" : "Create your account"}
          </h2>
          <p style={{ color: C.tm, fontSize: 14, marginBottom: 22 }}>
            {isLogin
              ? `Sign in to your ${isSeller ? "seller" : "buyer"} account`
              : `Join Listify AI as a ${isSeller ? "seller" : "buyer"}`}
          </p>

          {/* Quick Demo Account Selector */}
          <div style={{
            marginBottom: 18, padding: 14,
            background: "linear-gradient(155deg, rgba(248,253,251,0.92), rgba(214,237,232,0.90))",
            borderRadius: 14, border: `1px solid ${C.bd}`, boxShadow: sh(1),
          }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: C.tm, marginBottom: 8, display: "flex", alignItems: "center", gap: 5 }}>
              <Zap size={12} color={C.p} /> Quick Demo Login:
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {isSeller ? (
                <>
                  {[
                    { seller: "s1", name: "Alex Vance",   email: "alex@example.com",    pw: "alex123",    store: "Techtronics & Gadgets" },
                    { seller: "s2", name: "Rohan Kapoor", email: "rohan@example.com",   pw: "rohan123",   store: "VogueThread Apparel" },
                    { seller: "s3", name: "Kavitha Rao",  email: "kavitha@example.com", pw: "kavitha123", store: "Aura Living Essentials" },
                  ].map(({ seller: sid, name, email, pw, store }) => (
                    <button
                      key={sid}
                      onClick={() => { f({ email, password: pw }); onAuth(sellers[sid] || { id: sid, name, email, type: "seller" }); }}
                      style={{
                        padding: "8px 12px",
                        background: "linear-gradient(135deg, #D6EDE8, #BFE2DA)",
                        border: `1px solid ${C.p}35`, borderRadius: 10, cursor: "pointer",
                        display: "flex", alignItems: "center", justifyContent: "space-between", textAlign: "left",
                      }}
                    >
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 700, color: C.td }}>{name}</div>
                        <div style={{ fontSize: 11, color: C.tm }}>{email} · {store}</div>
                      </div>
                      <span style={{ fontSize: 12, fontWeight: 700, color: C.p }}>Sign In →</span>
                    </button>
                  ))}
                </>
              ) : (
                <button
                  onClick={() => { f({ email: "anjali@example.com", password: "anjali123" }); onAuth(buyers.b1 || { id: "b1", name: "Anjali Singh", email: "anjali@example.com", type: "buyer" }); }}
                  style={{
                    padding: "10px 14px",
                    background: "linear-gradient(135deg, #D6EDE8, #BFE2DA)",
                    border: `1px solid ${C.a}45`, borderRadius: 10, cursor: "pointer",
                    display: "flex", alignItems: "center", justifyContent: "space-between", textAlign: "left",
                  }}
                >
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: C.td }}>Anjali Singh</div>
                    <div style={{ fontSize: 11, color: C.tm }}>anjali@example.com · Verified Buyer</div>
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 700, color: C.p }}>Sign In →</span>
                </button>
              )}
            </div>
          </div>

          {/* Email / Phone toggle */}
          <div style={{
            display: "flex", gap: 6, marginBottom: 18,
            background: "linear-gradient(135deg, #CBE7DF, #B8DDD5)", borderRadius: 14, padding: 5,
            boxShadow: sh(1), border: `1px solid ${C.bd}`,
          }}>
            {["email", "phone"].map((m) => (
              <button key={m} onClick={() => setMethod(m)} style={{
                flex: 1, padding: "9px 0", borderRadius: 10, border: "none",
                cursor: "pointer", fontWeight: 700, fontSize: 13,
                background: method === m ? "linear-gradient(135deg, #2E5077, #4D8098)" : "transparent",
                color:      method === m ? C.w : C.pxd,
                transition: "all 0.2s",
                display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
              }}>
                {m === "email" ? <><Mail size={13} /> Email</> : <><Phone size={13} /> Phone</>}
              </button>
            ))}
          </div>

          {!isLogin && (
            <input placeholder="Full Name" value={form.name}
              onChange={(e) => f({ name: e.target.value })} style={inputStyle} />
          )}

          {method === "email" ? (
            <>
              <input placeholder="Email address" value={form.email}
                onChange={(e) => f({ email: e.target.value })} style={inputStyle} />
              <input type="password" placeholder="Password" value={form.password}
                onChange={(e) => f({ password: e.target.value })} style={inputStyle} />
            </>
          ) : (
            <>
              <input placeholder="Phone number" value={form.phone}
                onChange={(e) => f({ phone: e.target.value })} style={inputStyle} />
              {!isLogin && (
                <input placeholder="Enter OTP (Demo: 123456)" value={form.otp}
                  onChange={(e) => f({ otp: e.target.value })} style={inputStyle} />
              )}
            </>
          )}

          {err && (
            <div style={{ background: "#FEE2E2", color: "#DC2626", padding: "10px 14px", borderRadius: 10, fontSize: 13, marginBottom: 14, border: "1px solid #FCA5A5" }}>
              {err}
            </div>
          )}

          <button onClick={submit} style={{
            width: "100%", padding: "14px",
            background: `linear-gradient(135deg, ${C.p}, ${C.pd})`,
            border: "none", borderRadius: 12, color: C.w,
            fontWeight: 700, fontSize: 15, cursor: "pointer",
            marginBottom: 16, boxShadow: `0 4px 16px ${C.p}40`,
          }}>
            {isLogin ? "Sign In" : "Create Account"}
          </button>

          <p style={{ textAlign: "center", fontSize: 13, color: C.tm, marginBottom: 20 }}>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button onClick={() => setIsLogin(!isLogin)}
              style={{ background: "none", border: "none", color: C.p, cursor: "pointer", fontWeight: 700, padding: 0 }}>
              {isLogin ? "Sign Up" : "Sign In"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}