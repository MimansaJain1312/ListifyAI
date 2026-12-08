import { useState } from "react";
import {
  ArrowLeft, Bell, ChevronDown, Check, Heart, LogOut,
  Headphones, Shirt, Lightbulb, Coffee, Sparkles, BookOpen,
  Smartphone, Watch, ShoppingBag, Package, Footprints, Backpack,
} from "lucide-react";
import { C, sh, card, HERO_GRADIENT } from "../../styles/theme.js";

// Inline SVG logo mark
function LogoMark({ size = 24, light = false }) {
  const gradId = light ? "navLgLight" : "navLg";
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <rect x="4"  y="8"  width="22" height="5" rx="2.5" fill={`url(#${gradId})`} />
      <rect x="4"  y="17" width="17" height="5" rx="2.5" fill={`url(#${gradId})`} opacity="0.85" />
      <rect x="4"  y="26" width="12" height="5" rx="2.5" fill={`url(#${gradId})`} opacity="0.70" />
      <polygon points="28,6 34,16 30,16 32,24 25,13 29,13" fill={light ? "#FFD6DC" : "#4D8098"} opacity="0.95" />
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={light ? "#FFD6DC" : "#2E5077"} />
          <stop offset="100%" stopColor={light ? "#D6EDE8" : "#4D8098"} />
        </linearGradient>
      </defs>
    </svg>
  );
}

// ─── Lively Multi-Shade Page Background Wrapper ───────────────
export const LivelyPageBg = ({ children, paddingBottom = 32 }) => (
  <div style={{
    minHeight: "100vh",
    paddingBottom,
    position: "relative",
    overflowX: "hidden",
    background: "linear-gradient(142deg, #FFD6DC 0%, #F4E2E7 22%, #D6EDE8 55%, #BDDEE6 82%, #F2D8E0 100%)",
  }}>
    {/* Ambient multi-shade radial gradient blooms */}
    <div style={{
      position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0,
      backgroundImage: `
        radial-gradient(circle at 10% 14%, rgba(255, 214, 220, 0.55) 0%, transparent 44%),
        radial-gradient(circle at 90% 16%, rgba(77, 128, 152, 0.24) 0%, transparent 42%),
        radial-gradient(circle at 82% 84%, rgba(255, 214, 220, 0.48) 0%, transparent 46%),
        radial-gradient(circle at 16% 85%, rgba(158, 208, 196, 0.44) 0%, transparent 46%)
      `,
    }} />
    {/* Fine dot texture */}
    <div style={{
      position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0,
      backgroundImage: "radial-gradient(circle, rgba(46, 80, 119, 0.08) 1.5px, transparent 1.5px)",
      backgroundSize: "26px 26px",
    }} />
    {/* Floating geometric orbs */}
    <div style={{
      position: "fixed", top: "12%", right: "-70px", width: 260, height: 260,
      borderRadius: "50%", pointerEvents: "none", zIndex: 0,
      background: "linear-gradient(135deg, rgba(255,214,220,0.42), rgba(77,128,152,0.14))",
      border: "1px solid rgba(255,255,255,0.34)",
    }} />
    <div style={{
      position: "fixed", bottom: "10%", left: "-80px", width: 280, height: 280,
      borderRadius: "50%", pointerEvents: "none", zIndex: 0,
      background: "linear-gradient(135deg, rgba(214,237,232,0.48), rgba(255,214,220,0.36))",
      border: "1px solid rgba(255,255,255,0.36)",
    }} />
    <div style={{
      position: "fixed", top: "46%", left: "4%", width: 96, height: 96,
      borderRadius: 24, transform: "rotate(22deg)", pointerEvents: "none", zIndex: 0,
      background: "linear-gradient(135deg, rgba(255,214,220,0.32), rgba(77,128,152,0.12))",
      border: "1px solid rgba(255,255,255,0.28)",
    }} />
    <div style={{
      position: "fixed", top: "64%", right: "5%", width: 120, height: 120,
      borderRadius: 28, transform: "rotate(-16deg)", pointerEvents: "none", zIndex: 0,
      background: "linear-gradient(135deg, rgba(214,237,232,0.32), rgba(255,214,220,0.30))",
      border: "1px solid rgba(255,255,255,0.28)",
    }} />

    <div style={{ position: "relative", zIndex: 1 }}>
      {children}
    </div>
  </div>
);

// ─── Product Visual Graphic (crisp icon medallion, zero emojis) ──
const ICON_BY_KEY = {
  "Electronics": Headphones,
  "Apparel & Fashion": Shirt,
  "Home & Kitchen": Coffee,
  "Gadgets": Lightbulb,
  "Beauty": Sparkles,
  "Books": BookOpen,
  "headphones": Headphones,
  "shirt": Shirt,
  "lamp": Lightbulb,
  "coffee": Coffee,
  "sparkles": Sparkles,
  "book": BookOpen,
  "phone": Smartphone,
  "watch": Watch,
  "bag": Backpack,
  "shoe": Footprints,
  "🎧": Headphones,
  "🧥": Shirt,
  "💡": Lightbulb,
  "☕": Coffee,
  "✨": Sparkles,
  "📖": BookOpen,
  "📱": Smartphone,
  "👟": Footprints,
  "🎒": Backpack,
  "⌚": Watch,
};

export const ProductGraphic = ({ p, size = 44 }) => {
  const Icon = ICON_BY_KEY[p?.icon] || ICON_BY_KEY[p?.emoji] || ICON_BY_KEY[p?.category] || Package;
  const boxSize = Math.round(size * 1.95);
  return (
    <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{
        position: "absolute", width: boxSize + 28, height: boxSize + 28, borderRadius: "50%",
        border: "1px solid rgba(214,237,232,0.22)", pointerEvents: "none",
      }} />
      <div style={{
        width: boxSize, height: boxSize, borderRadius: Math.round(boxSize * 0.28),
        background: "linear-gradient(145deg, rgba(214,237,232,0.22), rgba(77,128,152,0.20))",
        border: "1.5px solid rgba(214,237,232,0.38)",
        boxShadow: "0 8px 24px rgba(19,27,46,0.28)",
        display: "flex", alignItems: "center", justifyContent: "center",
        backdropFilter: "blur(6px)",
      }}>
        <Icon size={size} color="#D6EDE8" strokeWidth={1.8} />
      </div>
    </div>
  );
};

// ─── Category Icon Helper ────────────────────────────────────
export const CategoryIcon = ({ category, size = 14, color }) => {
  const Icon = category === "All" ? ShoppingBag : (ICON_BY_KEY[category] || Package);
  return <Icon size={size} color={color} />;
};

// ─── Avatar ──────────────────────────────────────────────────
export const Avatar = ({ s = "U", ic, sz = 40 }) => (
  <div style={{
    width: sz, height: sz, borderRadius: "50%",
    background: `linear-gradient(135deg, ${ic || C.p}, ${C.a})`,
    display: "flex", alignItems: "center", justifyContent: "center",
    color: C.w, fontWeight: 700, fontSize: sz * 0.35, flexShrink: 0,
    border: "1.5px solid rgba(214,237,232,0.45)",
    boxShadow: "0 2px 8px rgba(19,27,46,0.18)",
  }}>{s || "U"}</div>
);

// ─── Button ───────────────────────────────────────────────────
export const Btn = ({ children, onClick, variant = "primary", sm, full, disabled, style = {} }) => {
  const base = {
    border: "none", borderRadius: 12, cursor: disabled ? "not-allowed" : "pointer",
    fontWeight: 700, transition: "all 0.2s", display: "flex", alignItems: "center",
    gap: 6, justifyContent: "center", opacity: disabled ? 0.6 : 1,
    padding: sm ? "8px 16px" : "12px 20px", fontSize: sm ? 13 : 14,
    ...(full ? { width: "100%" } : {}), ...style,
  };
  const variants = {
    primary:   { background: "linear-gradient(135deg, #2E5077, #4D8098)", color: C.w, boxShadow: "0 4px 14px rgba(46,80,119,0.28)" },
    secondary: { background: "linear-gradient(135deg, #D6EDE8, #B8DDD5)", color: C.pxd, border: "1px solid rgba(77,128,152,0.35)" },
    aam:       { background: "linear-gradient(135deg, #4D8098, #2E5077)", color: C.w },
    ghost:     { background: "rgba(214,237,232,0.28)", color: C.p, border: `1.5px solid ${C.p}` },
    danger:    { background: "#FEE2E2", color: "#DC2626", border: "1px solid #FCA5A5" },
  };
  return (
    <button style={{ ...base, ...variants[variant] }} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
};

// ─── Badge ────────────────────────────────────────────────────
export const Badge = ({ children, color = C.p }) => (
  <span style={{
    background: `linear-gradient(135deg, ${color}24, ${color}12)`,
    color, border: `1px solid ${color}38`,
    borderRadius: 20, padding: "3px 10px", fontSize: 11, fontWeight: 700, whiteSpace: "nowrap",
  }}>{children}</span>
);

// ─── Top Navigation Bar (Rich Navy-Steel-Teal Gradient) ──────
export const TopNav = ({ user, sellers, buyers, onNotif, onBack, onLogout, setPage, title, notifCount = 0 }) => {
  const fullUser = (user?.id ? (sellers?.[user.id] || buyers?.[user.id]) : null) || user || {};
  const isSeller = fullUser.type === "seller" || Boolean(sellers?.[fullUser.id]);
  const sellerInfo = isSeller ? (sellers?.[fullUser.id] || fullUser) : null;
  const buyerInfo = !isSeller ? (buyers?.[fullUser.id] || fullUser) : null;

  const displayName = fullUser.name || sellerInfo?.name || buyerInfo?.name || fullUser.email?.split("@")[0] || "Account";
  const firstName = displayName.split(" ")[0];
  const initials = fullUser.initials || (displayName !== "Account" ? displayName.slice(0, 2).toUpperCase() : "U");
  const isValidUser = Boolean(user && (user.id || user.name || user.email));

  return (
    <div style={{
      position: "sticky", top: 0, zIndex: 100,
      background: HERO_GRADIENT,
      borderBottom: "1.5px solid rgba(214, 237, 232, 0.25)",
      padding: "0 20px", height: 62,
      display: "flex", alignItems: "center", gap: 12,
      boxShadow: "0 4px 20px rgba(19, 27, 46, 0.22)",
    }}>
      {/* Back Button */}
      {onBack && (
        <button
          onClick={onBack}
          style={{
            background: "rgba(214,237,232,0.14)", border: "1px solid rgba(214,237,232,0.28)",
            borderRadius: 10, padding: "6px 12px", cursor: "pointer",
            display: "flex", alignItems: "center", gap: 6,
            color: "#D6EDE8", fontSize: 13, fontWeight: 700, transition: "all 0.2s",
          }}
        >
          <ArrowLeft size={16} /> Back
        </button>
      )}

      {/* Brand Title */}
      <div
        style={{ display: "flex", alignItems: "center", gap: 9, flex: 1, cursor: setPage ? "pointer" : "default" }}
        onClick={() => setPage && setPage(isSeller ? "seller-dash" : "buyer-home")}
      >
        <LogoMark size={25} light />
        <span style={{
          fontSize: 18, fontWeight: 900,
          background: "linear-gradient(135deg, #FFFFFF 0%, #FFD6DC 55%, #D6EDE8 100%)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        }}>Listify AI</span>
        {title && (
          <span style={{ color: "rgba(214,237,232,0.78)", fontSize: 13, fontWeight: 600 }}>
            / {title}
          </span>
        )}
      </div>

      {/* Notifications & Account Area */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        {onNotif && (
          <button onClick={onNotif} style={{
            position: "relative",
            background: "rgba(214,237,232,0.14)", border: "1px solid rgba(214,237,232,0.28)",
            borderRadius: 10, padding: 8, cursor: "pointer", display: "flex", color: "#D6EDE8",
          }}>
            <Bell size={18} />
            {notifCount > 0 && (
              <span style={{
                position: "absolute", top: 4, right: 4,
                width: 8, height: 8, background: "#D6EDE8", borderRadius: "50%",
                boxShadow: "0 0 6px #D6EDE8",
              }} />
            )}
          </button>
        )}

        {/* Static Non-Clickable Account Badge */}
        {isValidUser && (
          <div style={{
            background: "rgba(214,237,232,0.14)",
            border: "1px solid rgba(214,237,232,0.28)",
            borderRadius: 24, padding: "4px 12px 4px 4px",
            display: "flex", alignItems: "center", gap: 8,
            userSelect: "none", cursor: "default",
          }}>
            <Avatar s={initials} ic={sellerInfo?.ic || fullUser.ic} sz={32} />
            <span style={{ fontSize: 13, fontWeight: 700, color: "#FFFFFF" }}>
              {firstName}
            </span>
            <span style={{
              background: "linear-gradient(135deg, #FFD6DC, #FFE8EC)",
              color: "#131B2E",
              borderRadius: 20, padding: "2px 9px", fontSize: 11, fontWeight: 800,
            }}>
              {isSeller ? "Seller" : "Buyer"}
            </span>
          </div>
        )}

        {/* Direct Sign Out Button */}
        {onLogout && (
          <button
            onClick={onLogout}
            style={{
              background: "rgba(239,68,68,0.20)", border: "1px solid rgba(252,165,165,0.55)",
              borderRadius: 10, padding: "6px 12px", cursor: "pointer",
              color: "#FECACA", fontSize: 12, fontWeight: 700,
              display: "flex", alignItems: "center", gap: 5,
              transition: "all 0.15s",
            }}
          >
            <LogOut size={13} /> Sign Out
          </button>
        )}
      </div>
    </div>
  );
};

// ─── Product Card (used by both seller and buyer) ─────────────
export const ProductCard = ({ p, seller, onClick, wishlist, onWishlist, sellerView = false }) => {
  const wished = wishlist?.includes(p.id);
  return (
    <div
      onClick={onClick}
      style={{
        ...card,
        cursor: "pointer", overflow: "hidden",
        transition: "transform 0.2s, box-shadow 0.2s",
      }}
      onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = sh(2); }}
      onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)";    e.currentTarget.style.boxShadow = sh(1); }}
    >
      {/* Image / Graphic header */}
      <div style={{
        height: 170, background: p.bg,
        display: "flex", alignItems: "center", justifyContent: "center",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "radial-gradient(circle, rgba(214,237,232,0.09) 1px, transparent 1px)",
          backgroundSize: "18px 18px", pointerEvents: "none",
        }} />
        <ProductGraphic p={p} size={38} />
        {onWishlist && (
          <button
            onClick={(e) => { e.stopPropagation(); onWishlist(p.id); }}
            style={{
              position: "absolute", top: 10, right: 10,
              background: wished ? "linear-gradient(135deg, #FFE8EC, #FFD6DC)" : "rgba(255,245,247,0.92)",
              border: `1px solid ${wished ? C.p : "rgba(77,128,152,0.3)"}`,
              borderRadius: "50%", width: 32, height: 32,
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer", boxShadow: sh(1),
            }}
          >
            <Heart size={16} fill={wished ? C.p : "none"} color={wished ? C.p : C.tl} />
          </button>
        )}
        {sellerView && (
          <div style={{
            position: "absolute", top: 10, left: 10,
            background: "linear-gradient(135deg, #FFD6DC, #D6EDE8)",
            borderRadius: 8, padding: "3px 9px", fontSize: 11, fontWeight: 800, color: C.pxd,
            boxShadow: sh(1),
          }}>
            Active
          </div>
        )}
      </div>

      {/* Details */}
      <div style={{ padding: "12px 14px" }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: C.td, marginBottom: 4, lineHeight: 1.4 }}>
          {p.title.slice(0, 50)}{p.title.length > 50 ? "..." : ""}
        </div>
        <div style={{ fontSize: 16, fontWeight: 900, color: C.p, marginBottom: 8 }}>₹{p.price}</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
          {p.heritage.slice(0, 2).map((h) => <Badge key={h} color={C.p}>{h}</Badge>)}
        </div>
        {seller && (
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 8, paddingTop: 8, borderTop: `1px solid ${C.bd}` }}>
            <Avatar s={seller.initials} ic={seller.ic} sz={20} />
            <span style={{ fontSize: 11, color: C.tm, fontWeight: 600 }}>{seller.name}</span>
          </div>
        )}
      </div>
    </div>
  );
};

// ─── Accordion Q&A Row ────────────────────────────────────────
export const QARow = ({ item, open, onToggle, showCopy }) => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(item.a).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div style={{ marginBottom: 10, border: `1px solid ${C.bd}`, borderRadius: 12, overflow: "hidden" }}>
      <button
        onClick={onToggle}
        style={{
          width: "100%", padding: "12px 16px",
          background: open
            ? "linear-gradient(135deg, #CBE7DF, #B8DDD5)"
            : "linear-gradient(135deg, rgba(246,252,250,0.85), rgba(214,237,232,0.75))",
          border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 10, textAlign: "left",
        }}
      >
        <span style={{ flex: 1, fontSize: 13, fontWeight: 700, color: C.td }}>{item.q}</span>
        <ChevronDown size={14} color={C.p} style={{ transform: open ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s" }} />
      </button>
      {open && (
        <div style={{ padding: "10px 16px 14px", background: "linear-gradient(180deg, #D6EDE8, #C4E2DC)" }}>
          <p style={{ fontSize: 13, color: C.tm, lineHeight: 1.7 }}>{item.a}</p>
          {showCopy && (
            <button onClick={copy} style={{
              marginTop: 8, background: "rgba(255,255,255,0.85)", border: `1px solid ${C.bd}`,
              borderRadius: 8, padding: "4px 10px", cursor: "pointer", fontSize: 12, color: C.p,
              display: "flex", alignItems: "center", gap: 4, fontWeight: 600,
            }}>
              {copied ? <><Check size={12} />Copied!</> : "Copy Answer"}
            </button>
          )}
        </div>
      )}
    </div>
  );
};
