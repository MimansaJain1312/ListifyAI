import { useState } from "react";
import { Heart, ShoppingCart, Check, MapPin, ShieldCheck, Store, Package, ArrowRight } from "lucide-react";
import { C, card, cardBlush, HERO_GRADIENT, sh } from "../../styles/theme.js";
import { QARow, TopNav, LivelyPageBg, ProductGraphic } from "../shared/index.jsx";

const normalizeCart = (cart = []) =>
  cart.map((entry) => (typeof entry === "string" ? { id: entry, qty: 1 } : entry));

export default function BuyerProductView({
  p, seller, sellers, buyers, setBuyers, products,
  currentUser, onBack, onLogout, setPage, onMeetMaker, onOpenBag, setSelectedProduct,
}) {
  if (!p) {
    return (
      <LivelyPageBg>
        <div style={{ padding: 40, textAlign: "center" }}>
          <h3 style={{ color: C.td }}>Product details not found.</h3>
          <button onClick={onBack} style={{ marginTop: 16, padding: "10px 20px", background: C.p, color: C.w, border: "none", borderRadius: 10, cursor: "pointer" }}>
            Go Back
          </button>
        </div>
      </LivelyPageBg>
    );
  }

  const buyer = (currentUser?.id ? buyers?.[currentUser.id] : null) || currentUser || {};
  const [openQA, setOpenQA] = useState(null);

  const wished = (buyer.wishlist || []).includes(p.id);
  const cartEntries = normalizeCart(buyer.cart);
  const inBagEntry  = cartEntries.find((item) => item.id === p.id);
  const totalBagQty = cartEntries.reduce((sum, item) => sum + item.qty, 0);

  const toggleWish = () => {
    if (!currentUser?.id) return;
    setBuyers((b) => ({
      ...b,
      [currentUser.id]: {
        ...b[currentUser.id],
        wishlist: wished
          ? (b[currentUser.id]?.wishlist || []).filter((x) => x !== p.id)
          : [...(b[currentUser.id]?.wishlist || []), p.id],
      },
    }));
  };

  const addToBag = () => {
    if (!currentUser?.id) return;
    setBuyers((b) => {
      const current = normalizeCart(b[currentUser.id]?.cart);
      const existing = current.find((item) => item.id === p.id);
      const nextCart = existing
        ? current.map((item) => (item.id === p.id ? { ...item, qty: item.qty + 1 } : item))
        : [...current, { id: p.id, qty: 1 }];
      return {
        ...b,
        [currentUser.id]: {
          ...b[currentUser.id],
          cart: nextCart,
        },
      };
    });
  };

  return (
    <LivelyPageBg paddingBottom={90}>
      {/* ── TOP NAV ── */}
      <TopNav
        user={buyer}
        sellers={sellers}
        buyers={buyers}
        products={products}
        setSelectedProduct={setSelectedProduct}
        onBack={onBack}
        onLogout={onLogout}
        setPage={setPage}
        title={(p.title || "Product").slice(0, 26) + "..."}
      />

      <div style={{ maxWidth: 660, margin: "0 auto", padding: "18px 18px 24px" }}>

        {/* PRODUCT HERO */}
        <div style={{ ...card, overflow: "hidden", marginBottom: 18 }}>
          <div style={{
            height: 270, background: p.bg,
            display: "flex", alignItems: "center", justifyContent: "center",
            position: "relative", overflow: "hidden",
          }}>
            <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle, rgba(255,214,220,0.12) 1.5px, transparent 1.5px)", backgroundSize: "20px 20px", pointerEvents: "none" }} />
            <ProductGraphic p={p} size={56} />
            <div style={{
              position: "absolute", bottom: 0, left: 0, right: 0,
              padding: "20px 20px 12px", background: "linear-gradient(0deg,rgba(19,27,46,0.75),transparent)",
              color: "#FFD6DC", fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1,
            }}>
              {p.category}
            </div>
          </div>

          <div style={{ padding: "20px 22px" }}>
            <h1 style={{ fontSize: 22, fontWeight: 900, color: C.td, lineHeight: 1.3, marginBottom: 8 }}>{p.title}</h1>
            <div style={{ fontSize: 30, fontWeight: 900, color: C.p, marginBottom: 14 }}>₹{p.price}</div>

            {/* PLATFORM READINESS BADGES */}
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {p.heritage.map((badge) => (
                <div key={badge} style={{
                  background: "linear-gradient(135deg, #FFF0F3, #FFD6DC)",
                  border: `1px solid ${C.p}35`,
                  borderRadius: 20, padding: "5px 14px",
                  fontSize: 12, fontWeight: 700, color: C.pxd,
                  display: "flex", alignItems: "center", gap: 5,
                }}>
                  <ShieldCheck size={14} color={C.p} /> {badge}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* PRODUCT DESCRIPTION */}
        <div style={{ ...card, padding: 20, marginBottom: 18, borderTop: `4px solid ${C.p}` }}>
          <div style={{ fontSize: 11, fontWeight: 800, color: C.p, textTransform: "uppercase", letterSpacing: 1, marginBottom: 8, display: "flex", alignItems: "center", gap: 6 }}>
            <Package size={14} color={C.p} /> Specifications & Description
          </div>
          <p style={{ fontSize: 14, color: C.td, lineHeight: 1.8 }}>{p.description}</p>
        </div>

        {/* SELLER / STORE PROFILE CARD */}
        {seller && (
          <div style={{ ...cardBlush, padding: 20, marginBottom: 18, borderLeft: `5px solid ${C.p}` }}>
            <div style={{ fontSize: 11, fontWeight: 800, color: C.p, textTransform: "uppercase", letterSpacing: 1, marginBottom: 10, display: "flex", alignItems: "center", gap: 6 }}>
              <Store size={14} color={C.p} /> Store & Merchant Details
            </div>
            <p style={{ fontSize: 14, color: C.td, lineHeight: 1.8, marginBottom: 14 }}>
              {seller.bio || seller.story}
            </p>
            <button
              onClick={onMeetMaker}
              style={{
                width: "100%",
                background: "linear-gradient(135deg, rgba(255,245,247,0.92), #D6EDE8)",
                border: `1.5px solid ${C.bd}`, borderRadius: 12,
                padding: "12px 16px", cursor: "pointer",
                display: "flex", alignItems: "center", gap: 12,
                transition: "box-shadow 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.boxShadow = sh(2))}
              onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
            >
              <div style={{
                width: 40, height: 40, borderRadius: "50%", flexShrink: 0,
                background: `linear-gradient(135deg,${seller.ic || C.p},${C.a})`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 15, color: C.w, fontWeight: 700,
              }}>{seller.initials}</div>
              <div style={{ flex: 1, textAlign: "left" }}>
                <div style={{ fontSize: 14, fontWeight: 800, color: C.td }}>{seller.name}</div>
                <div style={{ fontSize: 12, color: C.tm, display: "flex", alignItems: "center", gap: 4 }}>
                  <MapPin size={11} />{seller.location}
                </div>
              </div>
              <div style={{
                background: "linear-gradient(135deg, #131B2E, #2E5077)",
                color: "#FFD6DC", borderRadius: 8,
                padding: "6px 13px", fontSize: 12, fontWeight: 700,
              }}>
                View Store →
              </div>
            </button>
          </div>
        )}

        {/* COMMON Q&A */}
        {(p.qa || []).length > 0 && (
          <div style={{ ...card, padding: 20, marginBottom: 16 }}>
            <div style={{ fontSize: 11, fontWeight: 800, color: C.p, textTransform: "uppercase", letterSpacing: 1, marginBottom: 12 }}>
              Frequently Asked Questions
            </div>
            {p.qa.map((item, i) => (
              <QARow key={i} item={item} open={openQA === i} onToggle={() => setOpenQA(openQA === i ? null : i)} showCopy={false} />
            ))}
          </div>
        )}
      </div>

      {/* STICKY ADD TO BAG & VIEW BAG */}
      <div style={{
        position: "fixed", bottom: 0, left: 0, right: 0,
        background: HERO_GRADIENT,
        padding: "12px 20px 16px",
        borderTop: "1.5px solid rgba(255,214,220,0.34)",
        boxShadow: "0 -4px 20px rgba(19,27,46,0.25)",
        display: "flex", gap: 10, zIndex: 100,
      }}>
        <button onClick={toggleWish} style={{
          width: 52, height: 52, borderRadius: 14,
          border: `2px solid ${wished ? "#FFD6DC" : "rgba(255,214,220,0.38)"}`,
          background: wished ? "linear-gradient(135deg, #FFF0F3, #FFD6DC)" : "rgba(255,214,220,0.14)",
          cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
          flexShrink: 0, transition: "all 0.2s",
        }}>
          <Heart size={22} fill={wished ? C.p : "none"} color={wished ? C.p : "#FFD6DC"} />
        </button>

        <button onClick={addToBag} style={{
          flex: 1, height: 52, borderRadius: 14,
          background: inBagEntry
            ? "linear-gradient(135deg, #D6EDE8, #9ED0C4)"
            : "linear-gradient(135deg, #FFF0F3 0%, #FFD6DC 100%)",
          border: "none", color: C.pxd, fontWeight: 800, cursor: "pointer",
          fontSize: 15, display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
          boxShadow: "0 4px 16px rgba(19,27,46,0.28)",
          transition: "all 0.3s",
        }}>
          {inBagEntry
            ? <><Check size={20} />In Bag ({inBagEntry.qty}) · Add Another</>
            : <><ShoppingCart size={20} />Add to Bag · ₹{p.price}</>}
        </button>

        {onOpenBag && (
          <button
            onClick={onOpenBag}
            style={{
              height: 52, padding: "0 16px", borderRadius: 14,
              background: "rgba(255,214,220,0.18)",
              border: "1.5px solid rgba(255,214,220,0.50)",
              color: "#FFD6DC", fontWeight: 800, fontSize: 13,
              cursor: "pointer", display: "flex", alignItems: "center", gap: 6,
              flexShrink: 0,
            }}
          >
            View Bag ({totalBagQty}) <ArrowRight size={15} />
          </button>
        )}
      </div>
    </LivelyPageBg>
  );
}
