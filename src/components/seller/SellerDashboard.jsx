import { useState } from "react";
import { Home, Grid, Plus, Package, MapPin, AlertCircle, Search, Bell, Layers, Sparkles } from "lucide-react";
import { C, sh, card, cardBlush, HERO_GRADIENT } from "../../styles/theme.js";
import { Avatar, Btn, TopNav, ProductCard, LivelyPageBg } from "../shared/index.jsx";

const BOTTOM_TABS = [
  { id: "home", icon: Home, label: "Home" },
  { id: "products", icon: Grid, label: "Products Catalog" },
];

export default function SellerDashboard({ user, sellers, products, setPage, setSelectedProduct, onLogout, onBack }) {
  const [tab, setTab] = useState("home");
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const seller = sellers[user.id] || user;
  const myProducts = (seller.products || []).map((id) => products[id]).filter(Boolean);
  const filteredProducts = myProducts.filter((p) =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const unread = (seller.notifications || []).filter((n) => !n.read).length;

  const openProduct = (p) => {
    setSelectedProduct(p);
    setPage("product-detail");
  };

  return (
    <LivelyPageBg paddingBottom={90}>
      {/* TOP NAV */}
      <TopNav
        user={seller}
        sellers={sellers}
        products={products}
        setSelectedProduct={setSelectedProduct}
        onNotif={() => setNotifOpen(!notifOpen)}
        notifCount={unread}
        onBack={onBack}
        onLogout={onLogout}
        setPage={setPage}
      />

      {/* Notifications panel */}
      {notifOpen && (
        <div style={{
          position: "fixed", top: 68, right: 16, zIndex: 200, width: 320,
          ...card, padding: 16, boxShadow: sh(3),
        }}>
          <div style={{ fontWeight: 800, color: C.td, marginBottom: 12, display: "flex", alignItems: "center", gap: 6 }}>
            <Bell size={15} color={C.p} /> Notifications
          </div>
          {(seller.notifications || []).length === 0 && (
            <p style={{ color: C.tl, fontSize: 13 }}>No new notifications.</p>
          )}
          {(seller.notifications || []).map((n) => (
            <div key={n.id} style={{
              padding: "10px 12px",
              background: n.read
                ? "linear-gradient(135deg, rgba(255,255,255,0.75), #DCEFE9)"
                : "linear-gradient(135deg, #D6EDE8, #B8DDD5)",
              borderRadius: 10, marginBottom: 8,
              border: `1px solid ${n.read ? C.bd : C.p}`,
              fontSize: 13, color: C.td, display: "flex", alignItems: "flex-start", gap: 8,
            }}>
              <Sparkles size={14} color={C.p} style={{ marginTop: 2, flexShrink: 0 }} />
              <span>{n.text}</span>
            </div>
          ))}
        </div>
      )}

      {/* SELLER HERO STRIP */}
      <div style={{
        background: HERO_GRADIENT,
        padding: "26px 24px 32px", position: "relative", overflow: "hidden",
        borderBottom: "2px solid rgba(255,214,220,0.34)",
        boxShadow: sh(2),
      }}>
        <div style={{ position: "absolute", top: -50, right: -40, width: 220, height: 220, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,214,220,0.22), transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: -60, left: "22%", width: 180, height: 180, borderRadius: "50%", background: "radial-gradient(circle, rgba(77,128,152,0.28), transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", backgroundImage: "radial-gradient(circle, rgba(255,214,220,0.10) 1.5px, transparent 1.5px)", backgroundSize: "24px 24px", inset: 0, pointerEvents: "none" }} />

        <div style={{ display: "flex", alignItems: "center", gap: 16, position: "relative", zIndex: 1, maxWidth: 900, margin: "0 auto" }}>
          <Avatar s={seller.initials} ic={seller.ic} sz={60} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 22, fontWeight: 900, color: C.w, letterSpacing: -0.3 }}>{seller.name}</div>
            <div style={{ fontSize: 13, color: "#FFD6DC", display: "flex", alignItems: "center", gap: 4, marginTop: 2 }}>
              <MapPin size={12} />{seller.location}
            </div>
            <div style={{ display: "flex", gap: 6, marginTop: 9, flexWrap: "wrap" }}>
              {(seller.heritage || []).slice(0, 3).map((h, i) => (
                <span key={h} style={{
                  background: i % 2 === 0 ? "rgba(214,237,232,0.18)" : "rgba(255,214,220,0.20)",
                  border: i % 2 === 0 ? "1px solid rgba(214,237,232,0.32)" : "1px solid rgba(255,214,220,0.38)",
                  color: "#FFFFFF", borderRadius: 20, padding: "3px 11px", fontSize: 11, fontWeight: 600,
                }}>{h}</span>
              ))}
            </div>
          </div>

          <button
            onClick={() => setPage("upload")}
            style={{
              background: "linear-gradient(135deg, #FFF0F3 0%, #FFD6DC 100%)",
              border: "1px solid rgba(255,255,255,0.65)", borderRadius: 12, padding: "11px 20px",
              color: C.pxd, fontWeight: 800, fontSize: 14, cursor: "pointer", display: "flex",
              alignItems: "center", gap: 6, boxShadow: "0 6px 18px rgba(19,27,46,0.28)",
            }}
          >
            <Plus size={18} /> Add Product
          </button>
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "22px 20px 0" }}>

        {/* HOME OVERVIEW TAB */}
        {tab === "home" && (
          <div>
            {/* Catalog Banner */}
            <div style={{
              background: "linear-gradient(135deg, #131B2E 0%, #1F3A5F 48%, #2E5077 82%, #4D8098 100%)",
              borderRadius: 18, padding: "20px 22px", marginBottom: 18,
              position: "relative", overflow: "hidden", color: C.w,
              boxShadow: sh(2), border: "1px solid rgba(255,214,220,0.28)",
            }}>
              <div style={{ position: "absolute", top: -30, right: -20, width: 130, height: 130, borderRadius: "50%", background: "rgba(255,214,220,0.16)", pointerEvents: "none" }} />
              <div style={{ position: "absolute", bottom: -40, right: 90, width: 100, height: 100, borderRadius: "50%", background: "rgba(214,237,232,0.12)", pointerEvents: "none" }} />
              <div style={{ position: "relative", zIndex: 1 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#FFD6DC", textTransform: "uppercase", letterSpacing: 1.2, marginBottom: 5 }}>
                  Store Catalog Summary
                </div>
                <div style={{ fontSize: 17, fontWeight: 800, color: C.w }}>
                  You have {myProducts.length} active product listing{myProducts.length !== 1 ? "s" : ""} in your Listify AI catalog.
                </div>
              </div>
            </div>

            {/* Quick Metrics — Both Symmetric Light Pink */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 14, marginBottom: 18 }}>
              <div style={{ ...cardBlush, padding: 18, position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: -24, right: -24, width: 88, height: 88, borderRadius: "50%", background: "rgba(255,255,255,0.45)", pointerEvents: "none" }} />
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", position: "relative", zIndex: 1 }}>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 800, color: C.tm, textTransform: "uppercase", letterSpacing: 0.6 }}>Total Products</div>
                    <div style={{ fontSize: 28, fontWeight: 900, color: C.pxd, marginTop: 4 }}>{myProducts.length}</div>
                  </div>
                  <div style={{ width: 42, height: 42, borderRadius: 12, background: "linear-gradient(135deg, #131B2E, #2E5077)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: sh(1) }}>
                    <Package size={20} color="#FFD6DC" />
                  </div>
                </div>
              </div>

              <div style={{ ...cardBlush, padding: 18, position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: -24, right: -24, width: 88, height: 88, borderRadius: "50%", background: "rgba(255,255,255,0.45)", pointerEvents: "none" }} />
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", position: "relative", zIndex: 1 }}>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 800, color: C.tm, textTransform: "uppercase", letterSpacing: 0.6 }}>Target Channels</div>
                    <div style={{ fontSize: 28, fontWeight: 900, color: C.pxd, marginTop: 4 }}>3</div>
                  </div>
                  <div style={{ width: 42, height: 42, borderRadius: 12, background: "linear-gradient(135deg, #131B2E, #2E5077)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: sh(1) }}>
                    <Layers size={20} color="#FFD6DC" />
                  </div>
                </div>
              </div>
            </div>

            {/* Buyer Inquiries / Recommendations */}
            {seller.buyerAlert && (
              <div style={{
                ...cardBlush, padding: 16, marginBottom: 20,
                display: "flex", gap: 12, alignItems: "flex-start",
                borderLeft: `5px solid ${C.p}`,
              }}>
                <div style={{
                  width: 38, height: 38, borderRadius: 10,
                  background: "linear-gradient(135deg, #131B2E, #2E5077)",
                  display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                }}>
                  <AlertCircle size={18} color="#FFD6DC" />
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 800, color: C.td, marginBottom: 3 }}>Customer Inquiry Tip</div>
                  <p style={{ fontSize: 13, color: C.tm, fontWeight: 600 }}>{seller.buyerAlert}</p>
                </div>
              </div>
            )}

            {/* Recent Product List */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <div style={{ fontSize: 17, fontWeight: 900, color: C.td }}>Active Store Listings</div>
              <button
                onClick={() => setTab("products")}
                style={{
                  background: "linear-gradient(135deg, #2E5077, #4D8098)",
                  border: "none", color: "#FFFFFF", cursor: "pointer",
                  fontSize: 12, fontWeight: 700, padding: "6px 14px", borderRadius: 20,
                  boxShadow: sh(1),
                }}
              >
                View All Catalog →
              </button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
              {myProducts.slice(0, 4).map((p) => (
                <ProductCard key={p.id} p={p} sellerView onClick={() => openProduct(p)} />
              ))}
            </div>
          </div>
        )}

        {/* PRODUCTS CATALOG TAB */}
        {tab === "products" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <h2 style={{ fontSize: 20, fontWeight: 900, color: C.td }}>Store Inventory ({myProducts.length})</h2>
              <Btn onClick={() => setPage("upload")} sm>
                <Plus size={16} /> Add New Product
              </Btn>
            </div>

            {/* Search filter */}
            <div style={{ position: "relative", marginBottom: 18 }}>
              <Search size={16} color={C.p} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", zIndex: 2 }} />
              <input
                type="text"
                placeholder="Search products by title or category..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: "100%", padding: "11px 14px 11px 40px", borderRadius: 12,
                  border: "1.5px solid rgba(77,128,152,0.40)", fontSize: 14, outline: "none", boxSizing: "border-box",
                  background: "linear-gradient(135deg, rgba(248,253,251,0.92), rgba(214,237,232,0.90))",
                  color: C.td, boxShadow: sh(1),
                }}
              />
            </div>

            {filteredProducts.length === 0 && (
              <div style={{ ...card, padding: 36, textAlign: "center" }}>
                <Package size={32} color={C.p} style={{ marginBottom: 10 }} />
                <p style={{ color: C.tm, fontSize: 14 }}>No products matching your search.</p>
              </div>
            )}

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
              {filteredProducts.map((p) => (
                <ProductCard key={p.id} p={p} sellerView onClick={() => openProduct(p)} />
              ))}
            </div>
          </div>
        )}

      </div>

      {/* BOTTOM TAB BAR */}
      <div style={{
        position: "fixed", bottom: 0, left: 0, right: 0,
        background: HERO_GRADIENT,
        borderTop: "1.5px solid rgba(214,237,232,0.28)",
        display: "flex", justifyContent: "space-around",
        padding: "8px 16px", zIndex: 100, boxShadow: "0 -4px 20px rgba(19,27,46,0.22)",
      }}>
        {BOTTOM_TABS.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              style={{
                background: active ? "linear-gradient(135deg, rgba(214,237,232,0.24), rgba(77,128,152,0.34))" : "transparent",
                border: active ? "1px solid rgba(214,237,232,0.35)" : "1px solid transparent",
                borderRadius: 12, padding: "6px 22px", cursor: "pointer",
                display: "flex", flexDirection: "column", alignItems: "center", gap: 3,
                color: active ? "#FFFFFF" : "rgba(214,237,232,0.72)",
                fontWeight: active ? 700 : 500, fontSize: 11, transition: "all 0.2s",
              }}
            >
              <Icon size={20} color={active ? "#D6EDE8" : "rgba(214,237,232,0.70)"} />
              {t.label}
            </button>
          );
        })}
      </div>
    </LivelyPageBg>
  );
}
