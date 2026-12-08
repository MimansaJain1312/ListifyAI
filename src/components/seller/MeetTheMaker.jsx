import { MapPin, Store, Package } from "lucide-react";
import { C, card, cardBlush, HERO_GRADIENT, sh } from "../../styles/theme.js";
import { Avatar, ProductCard, TopNav, LivelyPageBg } from "../shared/index.jsx";

export default function MeetTheMaker({ seller, sellers, buyers, user, allProducts, onBack, onLogout, setPage, onProductClick, setSelectedProduct }) {
  if (!seller) {
    return (
      <LivelyPageBg>
        <div style={{ padding: 40, textAlign: "center" }}>
          <h3 style={{ color: C.td }}>Store details not found.</h3>
          <button onClick={onBack} style={{ marginTop: 16, padding: "10px 20px", background: C.p, color: C.w, border: "none", borderRadius: 10, cursor: "pointer" }}>
            Go Back
          </button>
        </div>
      </LivelyPageBg>
    );
  }

  const sellerProducts = (seller.products || []).map((id) => (allProducts || {})[id]).filter(Boolean);

  return (
    <LivelyPageBg>
      <TopNav user={user || seller} sellers={sellers} buyers={buyers} products={allProducts} setSelectedProduct={setSelectedProduct} onBack={onBack} onLogout={onLogout} setPage={setPage} title={`${seller.name || "Seller"} — Store Catalog`} />

      {/* Hero banner */}
      <div style={{
        background: HERO_GRADIENT,
        padding: "42px 24px", textAlign: "center", position: "relative", overflow: "hidden",
        borderBottom: "2px solid rgba(214,237,232,0.28)",
        boxShadow: sh(2),
      }}>
        <div style={{ position: "absolute", top: -50, right: -50, width: 220, height: 220, borderRadius: "50%", background: "rgba(214,237,232,0.10)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: -30, left: -30, width: 140, height: 140, borderRadius: "50%", background: "rgba(77,128,152,0.18)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle, rgba(214,237,232,0.08) 1.5px, transparent 1.5px)", backgroundSize: "24px 24px", pointerEvents: "none" }} />

        <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Avatar s={seller.initials} ic={seller.ic} sz={74} />
          <h1 style={{ fontSize: 28, fontWeight: 900, color: "#fff", marginTop: 14, marginBottom: 6 }}>
            {seller.name}
          </h1>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 6, marginBottom: 14 }}>
            <MapPin size={14} color="#D6EDE8" />
            <span style={{ color: "#D6EDE8", fontSize: 14 }}>{seller.location}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: 6, flexWrap: "wrap" }}>
            {(seller.heritage || []).map((badge) => (
              <span key={badge} style={{
                background: "rgba(214,237,232,0.16)",
                border: "1px solid rgba(214,237,232,0.28)",
                color: "#fff", borderRadius: 20, padding: "4px 12px", fontSize: 12, fontWeight: 600,
              }}>
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 740, margin: "0 auto", padding: 24 }}>

        {/* Store Overview */}
        <div style={{ ...card, padding: 24, marginBottom: 20, borderTop: `4px solid ${C.p}` }}>
          <div style={{ fontSize: 12, fontWeight: 800, color: C.p, marginBottom: 8, textTransform: "uppercase", letterSpacing: 1, display: "flex", alignItems: "center", gap: 6 }}>
            <Store size={16} color={C.p} /> Store Overview & Bio
          </div>
          <p style={{ fontSize: 14, color: C.td, lineHeight: 1.8 }}>
            {seller.bio || seller.story}
          </p>
        </div>

        {/* Store Highlights / Badges */}
        {(seller.milestones || []).length > 0 && (
          <div style={{ ...cardBlush, padding: 20, marginBottom: 24, borderLeft: `5px solid ${C.p}` }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: C.p, marginBottom: 12, textTransform: "uppercase", letterSpacing: 1 }}>
              Store Highlights & Certifications
            </div>
            {seller.milestones.map((m, i) => (
              <div key={i} style={{ display: "flex", gap: 10, marginBottom: 8, alignItems: "center" }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: C.p, flexShrink: 0 }} />
                <span style={{ fontSize: 13, color: C.td, fontWeight: 600 }}>{m}</span>
              </div>
            ))}
          </div>
        )}

        {/* Products Grid */}
        <h3 style={{ fontSize: 18, fontWeight: 900, color: C.td, marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}>
          <Package size={18} color={C.p} /> Product Collection ({sellerProducts.length})
        </h3>
        {sellerProducts.length === 0 && (
          <p style={{ color: C.tl, fontSize: 14 }}>No products listed yet.</p>
        )}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: 16 }}>
          {sellerProducts.map((p) => (
            <ProductCard key={p.id} p={p} onClick={() => onProductClick && onProductClick(p)} />
          ))}
        </div>
      </div>
    </LivelyPageBg>
  );
}
