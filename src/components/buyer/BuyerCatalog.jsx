import { useState } from "react";
import {
  Search, Globe, Heart, ShoppingBag, ShoppingCart,
  Plus, Minus, Trash2, CheckCircle, ArrowRight,
} from "lucide-react";
import { C, card, cardTinted, cardBlush, cardDark, HERO_GRADIENT, sh } from "../../styles/theme.js";
import { Avatar, TopNav, LivelyPageBg, ProductGraphic, CategoryIcon } from "../shared/index.jsx";
import { CATEGORIES, LANGUAGES } from "../../data/mockData.js";

// Normalize cart entries (supports either string ids or { id, qty })
const normalizeCart = (cart = []) =>
  cart.map((entry) => (typeof entry === "string" ? { id: entry, qty: 1 } : entry));

export default function BuyerCatalog({
  user, buyers, products, sellers, setBuyers, setPage,
  tab: controlledTab, setTab: setControlledTab,
  setSelectedProduct, setViewSeller, onLogout, onBack,
}) {
  const buyer = buyers?.[user?.id] || user || {};
  const [cat,        setCat]        = useState("All");
  const [lang,       setLang]       = useState("English");
  const [search,     setSearch]     = useState("");
  const [localTab,   setLocalTab]   = useState("browse");
  const [orderDone,  setOrderDone]  = useState(false);

  const tab    = controlledTab || localTab;
  const setTab = setControlledTab || setLocalTab;

  const allProds = Object.values(products || {});
  const filtered = allProds.filter((p) =>
    (cat === "All" || p.category === cat) &&
    (search === "" ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      (p.tags && p.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))))
  );
  const wishlistProds = allProds.filter((p) => (buyer.wishlist || []).includes(p.id));
  const displayed     = tab === "wishlist" ? wishlistProds : filtered;

  // Cart helpers
  const cartEntries = normalizeCart(buyer.cart);
  const cartItems   = cartEntries
    .map((entry) => ({ ...entry, product: products?.[entry.id] }))
    .filter((entry) => Boolean(entry.product));
  const totalBagQty   = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const totalBagPrice = cartItems.reduce((sum, item) => sum + item.product.price * item.qty, 0);

  const updateCart = (updater) => {
    if (!user?.id) return;
    setBuyers((b) => {
      const current = normalizeCart(b[user.id]?.cart);
      return {
        ...b,
        [user.id]: {
          ...b[user.id],
          cart: updater(current),
        },
      };
    });
  };

  const addToBag = (pid) => {
    setOrderDone(false);
    updateCart((prev) => {
      const existing = prev.find((x) => x.id === pid);
      if (existing) {
        return prev.map((x) => (x.id === pid ? { ...x, qty: x.qty + 1 } : x));
      }
      return [...prev, { id: pid, qty: 1 }];
    });
  };

  const changeQty = (pid, delta) => {
    updateCart((prev) =>
      prev
        .map((x) => (x.id === pid ? { ...x, qty: x.qty + delta } : x))
        .filter((x) => x.qty > 0)
    );
  };

  const removeFromBag = (pid) => {
    updateCart((prev) => prev.filter((x) => x.id !== pid));
  };

  const handleCheckout = () => {
    updateCart(() => []);
    setOrderDone(true);
  };

  const toggleWishlist = (pid) => {
    if (!user?.id) return;
    setBuyers((b) => ({
      ...b,
      [user.id]: {
        ...b[user.id],
        wishlist: (b[user.id]?.wishlist || []).includes(pid)
          ? (b[user.id]?.wishlist || []).filter((x) => x !== pid)
          : [...(b[user.id]?.wishlist || []), pid],
      },
    }));
  };

  const getTitle = (p) => (lang !== "English" && p.t?.[lang]) ? p.t[lang].title : p.title;

  return (
    <LivelyPageBg paddingBottom={94}>
      {/* ── TOP NAV ── */}
      <TopNav
        user={buyer}
        buyers={buyers}
        sellers={sellers}
        products={products}
        setSelectedProduct={setSelectedProduct}
        onBack={onBack || (() => setPage("landing"))}
        onLogout={onLogout}
        setPage={setPage}
        title="Buyer Marketplace"
      />

      {/* ── HERO HEADER ── */}
      <div style={{
        background: HERO_GRADIENT,
        padding: "22px 20px 0",
        position: "relative", overflow: "hidden",
        borderBottom: "2px solid rgba(255,214,220,0.34)",
        boxShadow: sh(2),
      }}>
        {/* Decorations */}
        <div style={{ position: "absolute", top: -55, right: -45, width: 220, height: 220, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,214,220,0.22), transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: -40, left: "26%", width: 170, height: 170, borderRadius: "50%", background: "radial-gradient(circle, rgba(214,237,232,0.16), transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", backgroundImage: "radial-gradient(circle, rgba(255,214,220,0.10) 1.5px, transparent 1.5px)", backgroundSize: "24px 24px", inset: 0, pointerEvents: "none" }} />

        <div style={{ maxWidth: 1080, margin: "0 auto", position: "relative", zIndex: 1 }}>
          {/* Top title banner + View Bag Button */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginBottom: 14, flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
              <span style={{ fontSize: 22, fontWeight: 900, color: C.w, letterSpacing: -0.3 }}>
                Listify AI Marketplace
              </span>
              <span style={{
                background: "rgba(214,237,232,0.16)", border: "1px solid rgba(214,237,232,0.32)",
                color: "#D6EDE8", borderRadius: 20, padding: "4px 12px", fontSize: 11, fontWeight: 700,
              }}>
                {allProds.length} Verified Listings
              </span>
            </div>

            {/* View Bag Button */}
            <button
              onClick={() => { setOrderDone(false); setTab(tab === "bag" ? "browse" : "bag"); }}
              style={{
                background: tab === "bag"
                  ? "linear-gradient(135deg, #D6EDE8, #9ED0C4)"
                  : "linear-gradient(135deg, #FFF0F3 0%, #FFD6DC 100%)",
                border: "1px solid rgba(255,255,255,0.65)",
                borderRadius: 12, padding: "8px 16px",
                color: C.pxd, fontSize: 13, fontWeight: 800,
                cursor: "pointer", display: "flex", alignItems: "center", gap: 7,
                boxShadow: "0 4px 14px rgba(19,27,46,0.28)",
                transition: "transform 0.15s",
              }}
            >
              <ShoppingCart size={16} />
              <span>{tab === "bag" ? "Back to Browse" : "View Bag"}</span>
              <span style={{
                background: C.pxd, color: "#FFD6DC",
                borderRadius: 20, padding: "2px 8px", fontSize: 11, fontWeight: 800,
              }}>
                {totalBagQty}
              </span>
            </button>
          </div>

          {/* Search bar (hidden on bag tab? keep accessible or hide cleanly) */}
          {tab !== "bag" && (
            <>
              <div style={{ position: "relative", marginBottom: 14 }}>
                <Search size={15} color={C.p} style={{ position: "absolute", left: 13, top: "50%", transform: "translateY(-50%)", zIndex: 2 }} />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search products by title, category, or keyword..."
                  style={{
                    width: "100%", padding: "12px 14px 12px 38px",
                    background: "linear-gradient(135deg, rgba(255,245,247,0.95), rgba(214,237,232,0.94))",
                    border: "1.5px solid rgba(255,214,220,0.60)",
                    borderRadius: 12, fontSize: 13,
                    boxSizing: "border-box", outline: "none",
                    fontFamily: "inherit", color: C.td,
                    boxShadow: "0 4px 14px rgba(19,27,46,0.18)",
                  }}
                />
              </div>

              {/* Language switcher */}
              <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 16 }}>
                {LANGUAGES.map((l) => {
                  const active = lang === l;
                  return (
                    <button
                      key={l}
                      onClick={() => setLang(l)}
                      style={{
                        whiteSpace: "nowrap", padding: "6px 15px", borderRadius: 20,
                        border: `1.5px solid ${active ? "#FFD6DC" : "rgba(255,214,220,0.34)"}`,
                        background: active
                          ? "linear-gradient(135deg, #FFD6DC 0%, #D6EDE8 100%)"
                          : "rgba(255,214,220,0.12)",
                        color: active ? C.pxd : "#FFF0F3",
                        cursor: "pointer", fontSize: 12, fontWeight: active ? 800 : 500,
                        display: "flex", alignItems: "center", gap: 5,
                        boxShadow: active ? "0 3px 10px rgba(19,27,46,0.22)" : "none",
                        transition: "all 0.2s",
                      }}
                    >
                      {l === "English" && <Globe size={11} />}{l}
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>

      <div style={{ maxWidth: 1080, margin: "0 auto" }}>
        {/* ── CATEGORY CHIPS (Uniform Light Pink, Navy Active) ── */}
        {tab === "browse" && (
          <div style={{
            display: "flex", gap: 8, overflowX: "auto",
            padding: "16px 20px 10px",
          }}>
            {CATEGORIES.map((c) => {
              const active = cat === c;
              return (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  style={{
                    whiteSpace: "nowrap", padding: "8px 16px", borderRadius: 20,
                    border: `1.5px solid ${active ? C.pxd : "rgba(46,80,119,0.25)"}`,
                    background: active
                      ? "linear-gradient(135deg, #131B2E 0%, #2E5077 55%, #4D8098 100%)"
                      : "linear-gradient(135deg, #FFF2F4 0%, #FFE4E8 50%, #FFD6DC 100%)",
                    color: active ? C.w : C.pxd,
                    cursor: "pointer", fontWeight: active ? 700 : 600, fontSize: 13,
                    display: "flex", alignItems: "center", gap: 6,
                    boxShadow: active ? sh(2) : sh(1),
                    transition: "all 0.2s",
                  }}
                >
                  <CategoryIcon category={c} size={14} color={active ? "#FFD6DC" : C.p} />
                  {c}
                </button>
              );
            })}
          </div>
        )}

        {/* ── BAG VIEW ── */}
        {tab === "bag" && (
          <div style={{ padding: "18px 20px" }}>
            <div style={{
              ...cardBlush, padding: "16px 20px",
              display: "flex", alignItems: "center", justifyContent: "space-between",
              gap: 12, marginBottom: 18, flexWrap: "wrap",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <ShoppingCart size={22} color={C.p} />
                <div>
                  <h2 style={{ fontSize: 19, fontWeight: 900, color: C.td }}>Your Shopping Bag</h2>
                  <p style={{ fontSize: 12, color: C.tm, fontWeight: 600 }}>
                    {totalBagQty} item{totalBagQty !== 1 ? "s" : ""} ready for checkout
                  </p>
                </div>
              </div>
              <button
                onClick={() => setTab("browse")}
                style={{
                  background: "linear-gradient(135deg, #2E5077, #4D8098)",
                  color: "#FFFFFF", border: "none", borderRadius: 10,
                  padding: "8px 16px", fontSize: 12, fontWeight: 700, cursor: "pointer",
                }}
              >
                Continue Shopping
              </button>
            </div>

            {orderDone ? (
              <div style={{ ...cardTinted, padding: 40, textAlign: "center" }}>
                <div style={{
                  width: 64, height: 64, borderRadius: 20,
                  background: "linear-gradient(135deg, #2E5077, #4D8098)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  margin: "0 auto 14px",
                }}>
                  <CheckCircle size={32} color="#D6EDE8" />
                </div>
                <h3 style={{ fontSize: 20, fontWeight: 900, color: C.td, marginBottom: 6 }}>
                  Order Placed Successfully!
                </h3>
                <p style={{ fontSize: 14, color: C.tm, marginBottom: 20 }}>
                  Thank you for shopping on Listify AI Marketplace.
                </p>
                <button
                  onClick={() => { setOrderDone(false); setTab("browse"); }}
                  style={{
                    background: "linear-gradient(135deg, #131B2E, #2E5077)",
                    color: "#FFFFFF", border: "none", borderRadius: 12,
                    padding: "11px 22px", fontSize: 14, fontWeight: 700, cursor: "pointer",
                  }}
                >
                  Explore More Products
                </button>
              </div>
            ) : cartItems.length === 0 ? (
              <div style={{ ...card, textAlign: "center", padding: 52, color: C.tm }}>
                <div style={{
                  width: 64, height: 64, borderRadius: 18,
                  background: "linear-gradient(135deg, #131B2E, #2E5077)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  margin: "0 auto 14px",
                }}>
                  <ShoppingCart size={28} color="#FFD6DC" />
                </div>
                <h3 style={{ fontSize: 17, fontWeight: 800, color: C.td, marginBottom: 6 }}>Your bag is empty</h3>
                <p style={{ fontSize: 13, color: C.tm, marginBottom: 18 }}>
                  Browse products and tap "Add to Bag" to view your items here.
                </p>
                <button
                  onClick={() => setTab("browse")}
                  style={{
                    background: "linear-gradient(135deg, #2E5077, #4D8098)",
                    color: "#FFFFFF", border: "none", borderRadius: 12,
                    padding: "10px 22px", fontSize: 13, fontWeight: 700, cursor: "pointer",
                  }}
                >
                  Browse Products
                </button>
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: 18, alignItems: "start" }}>
                {/* Cart items list */}
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {cartItems.map(({ id, qty, product }) => {
                    const seller = Object.values(sellers || {}).find((s) => s.id === product.sellerId);
                    return (
                      <div key={id} style={{ ...card, padding: 14, display: "flex", gap: 14, alignItems: "center" }}>
                        <div
                          onClick={() => { setSelectedProduct(product); setPage("buyer-product"); }}
                          style={{
                            width: 86, height: 86, borderRadius: 14, background: product.bg,
                            display: "flex", alignItems: "center", justifyContent: "center",
                            flexShrink: 0, cursor: "pointer",
                          }}
                        >
                          <ProductGraphic p={product} size={24} />
                        </div>

                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div
                            onClick={() => { setSelectedProduct(product); setPage("buyer-product"); }}
                            style={{ fontSize: 14, fontWeight: 800, color: C.td, marginBottom: 3, cursor: "pointer" }}
                          >
                            {getTitle(product)}
                          </div>
                          {seller && (
                            <div style={{ fontSize: 11, color: C.tm, marginBottom: 6 }}>
                              Sold by {seller.name}
                            </div>
                          )}
                          <div style={{ fontSize: 16, fontWeight: 900, color: C.p }}>
                            ₹{product.price * qty}
                            <span style={{ fontSize: 11, fontWeight: 600, color: C.tl, marginLeft: 6 }}>
                              (₹{product.price} each)
                            </span>
                          </div>
                        </div>

                        {/* Qty & remove controls */}
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
                          <div style={{
                            display: "flex", alignItems: "center", gap: 6,
                            background: "linear-gradient(135deg, #FFD6DC, #D6EDE8)",
                            borderRadius: 10, padding: 4, border: `1px solid ${C.bd}`,
                          }}>
                            <button
                              onClick={() => changeQty(id, -1)}
                              aria-label="Decrease quantity"
                              style={{
                                width: 26, height: 26, borderRadius: 7, border: "none",
                                background: C.w, color: C.pxd, cursor: "pointer",
                                display: "flex", alignItems: "center", justifyContent: "center",
                              }}
                            >
                              <Minus size={13} />
                            </button>
                            <span style={{ fontSize: 13, fontWeight: 800, color: C.pxd, minWidth: 18, textAlign: "center" }}>
                              {qty}
                            </span>
                            <button
                              onClick={() => changeQty(id, 1)}
                              aria-label="Increase quantity"
                              style={{
                                width: 26, height: 26, borderRadius: 7, border: "none",
                                background: C.p, color: C.w, cursor: "pointer",
                                display: "flex", alignItems: "center", justifyContent: "center",
                              }}
                            >
                              <Plus size={13} />
                            </button>
                          </div>

                          <button
                            onClick={() => removeFromBag(id)}
                            style={{
                              background: "none", border: "none", color: C.p,
                              fontSize: 11, fontWeight: 700, cursor: "pointer",
                              display: "flex", alignItems: "center", gap: 4,
                            }}
                          >
                            <Trash2 size={12} /> Remove
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Order Summary */}
                <div style={{ ...cardDark, padding: 22 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: "#FFD6DC", textTransform: "uppercase", letterSpacing: 1, marginBottom: 14 }}>
                    Bag Summary
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#D6EDE8", marginBottom: 8 }}>
                    <span>Items ({totalBagQty})</span>
                    <span>₹{totalBagPrice}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#D6EDE8", marginBottom: 14 }}>
                    <span>Delivery</span>
                    <span style={{ color: "#FFD6DC", fontWeight: 700 }}>FREE</span>
                  </div>
                  <div style={{ borderTop: "1px solid rgba(255,214,220,0.25)", paddingTop: 14, display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
                    <span style={{ fontSize: 15, fontWeight: 700, color: "#FFFFFF" }}>Total</span>
                    <span style={{ fontSize: 24, fontWeight: 900, color: "#FFD6DC" }}>₹{totalBagPrice}</span>
                  </div>
                  <button
                    onClick={handleCheckout}
                    style={{
                      width: "100%", padding: "13px 18px", borderRadius: 12, border: "none",
                      background: "linear-gradient(135deg, #FFD6DC 0%, #D6EDE8 100%)",
                      color: C.pxd, fontSize: 14, fontWeight: 900, cursor: "pointer",
                      display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                      boxShadow: "0 6px 18px rgba(0,0,0,0.28)",
                    }}
                  >
                    Place Order <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── PRODUCT GRID (Browse & Saved) ── */}
        {tab !== "bag" && (
          <div style={{ padding: "12px 20px" }}>
            {tab === "wishlist" && (
              <div style={{
                ...cardBlush, padding: "14px 18px",
                display: "flex", alignItems: "center", gap: 10, marginBottom: 18,
              }}>
                <Heart size={20} fill={C.p} color={C.p} />
                <h2 style={{ fontSize: 18, fontWeight: 800, color: C.td }}>Saved Items</h2>
                <span style={{
                  background: "linear-gradient(135deg, #131B2E, #2E5077)",
                  color: "#FFD6DC", borderRadius: 20, padding: "2px 11px", fontSize: 12, fontWeight: 700,
                }}>
                  {wishlistProds.length}
                </span>
              </div>
            )}

            {displayed.length === 0 && (
              <div style={{ ...card, textAlign: "center", padding: 56, color: C.tm }}>
                <div style={{
                  width: 60, height: 60, borderRadius: 18,
                  background: "linear-gradient(135deg, #131B2E, #2E5077)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  margin: "0 auto 14px",
                }}>
                  {tab === "wishlist" ? <Heart size={28} color="#FFD6DC" /> : <Search size={28} color="#FFD6DC" />}
                </div>
                <p style={{ fontSize: 14, fontWeight: 600 }}>
                  {tab === "wishlist"
                    ? "No saved items yet — click the heart icon on any product to save it!"
                    : "No products found matching your filter."}
                </p>
              </div>
            )}

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(225px, 1fr))", gap: 16 }}>
              {displayed.map((p) => {
                const seller    = Object.values(sellers || {}).find((s) => s.id === p.sellerId);
                const dispTitle = getTitle(p);
                const wished    = (buyer.wishlist || []).includes(p.id);
                const inBagItem = cartEntries.find((c) => c.id === p.id);

                return (
                  <div
                    key={p.id}
                    style={{
                      ...card,
                      overflow: "hidden",
                      transition: "transform 0.2s, box-shadow 0.2s",
                      cursor: "pointer",
                      display: "flex", flexDirection: "column",
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = sh(2); }}
                    onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)";    e.currentTarget.style.boxShadow = sh(1); }}
                  >
                    {/* Visual Header */}
                    <div
                      onClick={() => { setSelectedProduct(p); setPage("buyer-product"); }}
                      style={{
                        height: 180, background: p.bg,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        position: "relative", overflow: "hidden",
                      }}
                    >
                      <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle, rgba(255,214,220,0.10) 1px, transparent 1px)", backgroundSize: "18px 18px", pointerEvents: "none" }} />
                      <ProductGraphic p={p} size={42} />
                      {p.heritage?.[0] && (
                        <div style={{
                          position: "absolute", bottom: 8, left: 8,
                          background: "rgba(19,27,46,0.68)", backdropFilter: "blur(6px)",
                          border: "1px solid rgba(255,214,220,0.32)",
                          borderRadius: 8, padding: "3px 9px", fontSize: 10, color: "#FFD6DC", fontWeight: 700,
                        }}>
                          {p.heritage[0]}
                        </div>
                      )}
                      <button
                        onClick={(e) => { e.stopPropagation(); toggleWishlist(p.id); }}
                        style={{
                          position: "absolute", top: 10, right: 10,
                          width: 34, height: 34, borderRadius: "50%",
                          background: wished ? "linear-gradient(135deg, #FFE8EC, #FFD6DC)" : "rgba(255,245,247,0.92)",
                          border: `1px solid ${wished ? C.p : "rgba(77,128,152,0.35)"}`,
                          cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                          boxShadow: "0 2px 8px rgba(19,27,46,0.18)",
                          transition: "transform 0.15s",
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.15)")}
                        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                      >
                        <Heart size={16} fill={wished ? C.p : "none"} color={wished ? C.p : C.tl} />
                      </button>
                    </div>

                    {/* Details */}
                    <div onClick={() => { setSelectedProduct(p); setPage("buyer-product"); }} style={{ padding: "12px 14px 8px", flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: C.td, marginBottom: 4, lineHeight: 1.4 }}>
                        {dispTitle.slice(0, 48)}{dispTitle.length > 48 ? "..." : ""}
                      </div>
                      <div style={{ fontSize: 17, fontWeight: 900, color: C.p }}>₹{p.price}</div>
                    </div>

                    {/* Quick Add to Bag + Merchant Store Link */}
                    <div style={{ padding: "0 14px 12px", display: "flex", flexDirection: "column", gap: 7 }}>
                      <button
                        onClick={(e) => { e.stopPropagation(); addToBag(p.id); }}
                        style={{
                          width: "100%", padding: "7px 10px", borderRadius: 10,
                          border: inBagItem ? `1px solid ${C.p}40` : "none",
                          background: inBagItem
                            ? "linear-gradient(135deg, #FFF0F3, #FFD6DC)"
                            : "linear-gradient(135deg, #2E5077, #4D8098)",
                          color: inBagItem ? C.pxd : "#FFFFFF",
                          fontSize: 12, fontWeight: 800, cursor: "pointer",
                          display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
                        }}
                      >
                        <ShoppingCart size={13} />
                        {inBagItem ? `In Bag (${inBagItem.qty}) · Add +1` : "Add to Bag"}
                      </button>

                      {seller && (
                        <button
                          onClick={(e) => { e.stopPropagation(); setViewSeller(seller); setPage("meet-maker-buyer"); }}
                          style={{
                            background: "linear-gradient(135deg, #D6EDE8, #B8DDD5)",
                            border: `1px solid ${C.bd}`,
                            borderRadius: 10, padding: "6px 10px",
                            cursor: "pointer", display: "flex", alignItems: "center", gap: 7, width: "100%",
                          }}
                        >
                          <Avatar s={seller.initials} ic={seller.ic} sz={20} />
                          <span style={{ fontSize: 11, color: C.pxd, fontWeight: 700, flex: 1, textOverflow: "ellipsis", overflow: "hidden", whiteSpace: "nowrap", textAlign: "left" }}>
                            {seller.name}
                          </span>
                          <span style={{ fontSize: 11, color: C.p, fontWeight: 800 }}>View →</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* ── BOTTOM TAB BAR ── */}
      <div style={{
        position: "fixed", bottom: 0, left: 0, right: 0,
        background: HERO_GRADIENT,
        borderTop: "1.5px solid rgba(255,214,220,0.34)",
        display: "flex", justifyContent: "space-around",
        padding: "8px 16px", zIndex: 100,
        boxShadow: "0 -4px 20px rgba(19,27,46,0.22)",
      }}>
        {[
          { id: "browse",   label: "Browse", Icon: ShoppingBag },
          { id: "wishlist", label: "Saved",  Icon: Heart },
          { id: "bag",      label: `Bag (${totalBagQty})`, Icon: ShoppingCart },
        ].map(({ id, label, Icon }) => {
          const active = tab === id;
          return (
            <button
              key={id}
              onClick={() => { setOrderDone(false); setTab(id); }}
              style={{
                flex: 1, maxWidth: 160,
                display: "flex", flexDirection: "column", alignItems: "center", gap: 3,
                background: active
                  ? "linear-gradient(135deg, rgba(255,214,220,0.24), rgba(77,128,152,0.34))"
                  : "transparent",
                border: active ? "1px solid rgba(255,214,220,0.40)" : "1px solid transparent",
                borderRadius: 12, cursor: "pointer", padding: "6px 12px",
                color: active ? "#FFFFFF" : "rgba(214,237,232,0.75)",
              }}
            >
              <Icon
                size={20}
                color={active ? "#FFD6DC" : "rgba(214,237,232,0.72)"}
                fill={id === "wishlist" && active ? "#FFD6DC" : "none"}
              />
              <span style={{ fontSize: 11, fontWeight: active ? 700 : 500 }}>{label}</span>
            </button>
          );
        })}
      </div>
    </LivelyPageBg>
  );
}
