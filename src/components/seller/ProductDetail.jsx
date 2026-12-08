import { useState } from "react";
import { Copy, Check, MapPin, Package, ShieldCheck } from "lucide-react";
import { C, card, cardBlush } from "../../styles/theme.js";
import { TopNav, Badge, Avatar, LivelyPageBg, ProductGraphic } from "../shared/index.jsx";

export default function ProductDetail({ p, seller, sellers, buyers, products, user, onBack, onLogout, setPage, setSelectedProduct }) {
  const [copied, setCopied] = useState(false);

  if (!p) {
    return (
      <LivelyPageBg>
        <div style={{ padding: 40, textAlign: "center" }}>
          <h3 style={{ color: C.td }}>Product information not found.</h3>
          <button onClick={onBack} style={{ marginTop: 16, padding: "10px 20px", background: C.p, color: C.w, border: "none", borderRadius: 10, cursor: "pointer" }}>
            Go Back
          </button>
        </div>
      </LivelyPageBg>
    );
  }

  const copyListing = async () => {
    const text = `Product: ${p.title}\nPrice: ₹${p.price}\nCategory: ${p.category}\nPlatforms: ${(p.heritage || []).join(", ")}\nSpecs: ${p.description}`;
    await navigator.clipboard.writeText(text).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <LivelyPageBg>
      <TopNav user={user || seller} sellers={sellers} buyers={buyers} products={products} setSelectedProduct={setSelectedProduct} onBack={onBack} onLogout={onLogout} setPage={setPage} title={(p.title || "Product").slice(0, 30) + "..."} />

      <div style={{ maxWidth: 740, margin: "0 auto", padding: 24 }}>

        {/* PRODUCT HERO CARD */}
        <div style={{ ...card, overflow: "hidden", marginBottom: 20 }}>
          <div style={{ height: 230, background: p.bg, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle, rgba(214,237,232,0.09) 1.5px, transparent 1.5px)", backgroundSize: "20px 20px", pointerEvents: "none" }} />
            <ProductGraphic p={p} size={52} />
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "20px 18px 12px", background: "linear-gradient(0deg,rgba(19,27,46,0.72),transparent)" }}>
              <div style={{ fontSize: 11, color: "#D6EDE8", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 }}>
                {p.category}
              </div>
            </div>
          </div>

          <div style={{ padding: "22px 24px" }}>
            <h2 style={{ fontSize: 22, fontWeight: 900, color: C.td, marginBottom: 6 }}>{p.title}</h2>
            <div style={{ fontSize: 28, fontWeight: 900, color: C.p, marginBottom: 14 }}>₹{p.price}</div>

            {/* Platform Readiness Badges */}
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
              {p.heritage.map((badge) => (
                <div key={badge} style={{
                  background: "linear-gradient(135deg, #FFF0F3, #FFD6DC)",
                  border: `1px solid ${C.p}35`,
                  borderRadius: 20, padding: "5px 14px", fontSize: 12, fontWeight: 700, color: C.pxd,
                  display: "flex", alignItems: "center", gap: 5
                }}>
                  <ShieldCheck size={14} color={C.p} /> {badge}
                </div>
              ))}
            </div>

            <button
              onClick={copyListing}
              style={{
                background: copied
                  ? "linear-gradient(135deg, #4D8098, #2E5077)"
                  : "linear-gradient(135deg, #2E5077, #4D8098)",
                border: "none",
                borderRadius: 10, padding: "9px 18px", cursor: "pointer",
                fontSize: 13, fontWeight: 700, color: "#FFFFFF",
                display: "inline-flex", alignItems: "center", gap: 6,
                boxShadow: "0 4px 12px rgba(46,80,119,0.24)",
              }}
            >
              {copied ? <><Check size={14} /> Product Details Copied!</> : <><Copy size={14} /> Copy Specs Summary</>}
            </button>
          </div>
        </div>

        {/* SPECIFICATIONS CARD */}
        <div style={{ ...card, padding: 24, marginBottom: 20, borderTop: `4px solid ${C.p}` }}>
          <h3 style={{ fontSize: 16, fontWeight: 800, color: C.td, marginBottom: 10, display: "flex", alignItems: "center", gap: 8 }}>
            <Package size={18} color={C.p} /> Product Description & Technical Specifications
          </h3>
          <p style={{ fontSize: 14, color: C.tm, lineHeight: 1.8, marginBottom: 16, whiteSpace: "pre-wrap" }}>
            {p.description}
          </p>

          <div style={{ borderTop: `1px solid ${C.bd}`, paddingTop: 14 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: C.tl, textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>
              Search Keywords & Tags
            </div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {p.tags.map((tag) => (
                <Badge key={tag} color={C.p}>#{tag}</Badge>
              ))}
            </div>
          </div>
        </div>

        {/* SELLER / STORE CARD */}
        {seller && (
          <div style={{ ...cardBlush, padding: 20, display: "flex", alignItems: "center", gap: 14 }}>
            <Avatar s={seller.initials} ic={seller.ic} sz={48} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15, fontWeight: 800, color: C.td }}>{seller.name}</div>
              <div style={{ fontSize: 13, color: C.tm, fontWeight: 600, display: "flex", alignItems: "center", gap: 4 }}>
                <MapPin size={12} /> {seller.location}
              </div>
            </div>
            <div style={{
              background: "linear-gradient(135deg, #131B2E, #2E5077)",
              color: "#FFD6DC", borderRadius: 20, padding: "5px 14px", fontSize: 12, fontWeight: 700,
            }}>
              Verified Store
            </div>
          </div>
        )}

      </div>
    </LivelyPageBg>
  );
}
