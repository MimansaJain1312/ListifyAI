import { useState } from "react";
import {
  Check, Plus, Mic, PenLine, Zap,
  Headphones, Shirt, Lightbulb, Coffee, Sparkles, BookOpen,
  Smartphone, Footprints, Backpack, Watch,
} from "lucide-react";
import { C, card, cardTinted, sh } from "../../styles/theme.js";
import { Btn, TopNav, LivelyPageBg } from "../shared/index.jsx";
import { CATEGORIES } from "../../data/mockData.js";
import VoiceUpload from "./VoiceUpload.jsx";

const BG_OPTIONS = [
  "linear-gradient(135deg, #131B2E 0%, #1F3A5F 58%, #4D8098 100%)",
  "linear-gradient(135deg, #1F3A5F 0%, #2E5077 55%, #659BAE 100%)",
  "linear-gradient(135deg, #2E5077 0%, #4D8098 65%, #FFD6DC 145%)",
  "linear-gradient(135deg, #131B2E 0%, #2E5077 60%, #7CB3AF 100%)",
  "linear-gradient(135deg, #2E5077 0%, #4D8098 55%, #9ED0C4 100%)",
  "linear-gradient(135deg, #1A2942 0%, #2E5077 60%, #D6EDE8 135%)",
];

const ICON_OPTIONS = [
  { key: "headphones", label: "Audio",       Icon: Headphones },
  { key: "shirt",      label: "Apparel",     Icon: Shirt },
  { key: "lamp",       label: "Lighting",    Icon: Lightbulb },
  { key: "coffee",     label: "Kitchen",     Icon: Coffee },
  { key: "sparkles",   label: "Beauty",      Icon: Sparkles },
  { key: "book",       label: "Books",       Icon: BookOpen },
  { key: "phone",      label: "Mobile",      Icon: Smartphone },
  { key: "shoe",       label: "Footwear",    Icon: Footprints },
  { key: "bag",        label: "Bags",        Icon: Backpack },
  { key: "watch",      label: "Wearables",   Icon: Watch },
];

export default function ProductUpload({ seller, sellers, products, setProducts, setSellers, onDone, onBack, onLogout, setPage, setSelectedProduct }) {
  // ── Input mode: "manual" | "voice" ──────────────────────────────────────
  const [mode, setMode] = useState("manual");

  // ── Form state ───────────────────────────────────────────────────────────
  const [title,          setTitle]          = useState("");
  const [category,       setCategory]       = useState("Electronics");
  const [price,          setPrice]          = useState("");
  const [specs,          setSpecs]          = useState("");
  const [tags,           setTags]           = useState("");
  const [selectedBg,     setSelectedBg]     = useState(BG_OPTIONS[0]);
  const [selectedIcon,   setSelectedIcon]   = useState(ICON_OPTIONS[0].key);
  const [selectedBadges,    setSelectedBadges]    = useState(["Amazon Eligible", "Flipkart Compliant"]);
  const [voiceFilled,       setVoiceFilled]       = useState(false);
  const [voiceTranslations, setVoiceTranslations] = useState({});

  const toggleBadge = (badge) => {
    setSelectedBadges((prev) =>
      prev.includes(badge) ? prev.filter((b) => b !== badge) : [...prev, badge]
    );
  };

  // ── Called by VoiceUpload when user clicks "Use These Details" ───────────
  const handleVoiceExtracted = ({ title: t, category: c, price: p, specs: s, tags: tg, translations: tr }) => {
    if (t) setTitle(t);
    if (c && CATEGORIES.includes(c)) setCategory(c);
    if (p) setPrice(String(p));
    if (s) setSpecs(s);
    if (tg) setTags(tg);
    if (tr && typeof tr === "object") setVoiceTranslations(tr);
    setVoiceFilled(true);
    setMode("manual");
  };

  const handleSave = () => {
    if (!title.trim() || !price || !category) {
      alert("Please fill in the product title, price, and select a category.");
      return;
    }

    const id = "p" + Date.now();
    const tagArray = tags.split(",").map((t) => t.trim()).filter(Boolean);

    const newProduct = {
      id,
      sellerId: seller.id,
      category,
      icon: selectedIcon,
      bg: selectedBg,
      title: title.trim(),
      price: Number(price),
      score: 8,
      heritage: selectedBadges,
      tags: tagArray.length > 0 ? tagArray : [category.toLowerCase(), "product"],
      description: specs.trim() || `${title} - High quality ${category} product listed via Listify AI.`,
      storySnippet: `Offered by ${seller.name}. Carefully inspected for online retail readiness.`,
      t: voiceTranslations || {},
      instagram: {
        caption: `Check out ${title} now available online! Price: ₹${price}. #ListifyAI #${category.replace(/\s+/g, "")}`,
        angle: "Standard product studio photography",
      },
      whatsapp: `*${title}* — ₹${price}\n\nCategory: ${category}\n\nContact seller to order now. Ships nationwide.`,
      qa: [
        { q: "Is this product covered by warranty?", a: "Standard 6-month seller warranty against manufacturing defects." },
        { q: "How long does dispatch take?", a: "Dispatched within 2–4 business days." },
      ],
      angles: [],
      festivalPosts: [],
      uploaded: new Date().toLocaleDateString("en-IN", { month: "short", year: "numeric" }),
    };

    setProducts((p) => ({ ...p, [id]: newProduct }));
    setSellers((s) => ({
      ...s,
      [seller.id]: {
        ...s[seller.id],
        products: [...(s[seller.id]?.products || []), id],
      },
    }));

    onDone();
  };

  const fieldStyle = (filled) => ({
    width: "100%", padding: "11px 14px", borderRadius: 10,
    border: `1.5px solid ${filled ? C.a : "rgba(77,128,152,0.35)"}`,
    fontSize: 14, outline: "none", boxSizing: "border-box",
    background: filled
      ? "linear-gradient(135deg, #D6EDE8, #BFE2DA)"
      : "linear-gradient(135deg, rgba(255,255,255,0.88), rgba(220,239,233,0.85))",
    color: C.td,
    transition: "all 0.25s",
  });

  return (
    <LivelyPageBg>
      <TopNav user={seller} sellers={sellers} products={products} setSelectedProduct={setSelectedProduct} onBack={onBack} onLogout={onLogout} setPage={setPage} title="New Product Upload" />

      <div style={{ maxWidth: 660, margin: "0 auto", padding: 24 }}>

        {/* ── Mode Toggle ── */}
        <div style={{
          ...cardTinted, padding: 6, marginBottom: 20, display: "flex", gap: 6,
        }}>
          {[
            { id: "manual", label: "Manual Entry", Icon: PenLine },
            { id: "voice",  label: "Voice Input",  Icon: Mic, isVoice: true },
          ].map(({ id, label, Icon, isVoice }) => {
            const active = mode === id;
            return (
              <button
                key={id}
                onClick={() => { setMode(id); if (id === "manual") setVoiceFilled(false); }}
                style={{
                  flex: 1, padding: "11px 14px", borderRadius: 11,
                  border: "none", cursor: "pointer",
                  fontWeight: active ? 700 : 600,
                  fontSize: 13,
                  background: active
                    ? (isVoice
                      ? "linear-gradient(135deg, #1F3A5F 0%, #2E5077 50%, #4D8098 100%)"
                      : "linear-gradient(135deg, #131B2E 0%, #2E5077 100%)")
                    : "transparent",
                  color: active ? "#fff" : C.pxd,
                  transition: "all 0.2s",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 7,
                  boxShadow: active ? sh(1) : "none",
                }}
              >
                <Icon size={15} />
                {label}
              </button>
            );
          })}
        </div>

        {/* ── Voice auto-filled banner ── */}
        {voiceFilled && mode === "manual" && (
          <div style={{
            display: "flex", gap: 10, alignItems: "center",
            background: "linear-gradient(135deg, #1F3A5F, #4D8098)",
            border: "1px solid rgba(214,237,232,0.35)",
            borderRadius: 14, padding: "13px 16px", marginBottom: 16,
            boxShadow: sh(1),
          }}>
            <Zap size={18} color="#D6EDE8" />
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#FFFFFF" }}>
                Form auto-filled by Voice AI Agent
              </div>
              <div style={{ fontSize: 12, color: "#D6EDE8" }}>
                Review and edit the details below before saving.
              </div>
            </div>
          </div>
        )}

        {/* ── VOICE MODE ── */}
        {mode === "voice" && (
          <VoiceUpload
            onExtracted={handleVoiceExtracted}
            onCancel={() => setMode("manual")}
          />
        )}

        {/* ── MANUAL FORM ── */}
        {mode === "manual" && (
          <div style={{ ...card, padding: 28, borderTop: `4px solid ${C.p}` }}>
            <h2 style={{ fontSize: 20, fontWeight: 900, color: C.td, marginBottom: 20, display: "flex", alignItems: "center", gap: 8 }}>
              <Plus size={20} color={C.p} /> Add Product Listing
            </h2>

            {/* Title */}
            <div style={{ marginBottom: 18 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: C.td, marginBottom: 6 }}>
                Product Title *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Ergonomic Bluetooth Wireless Headphones"
                style={fieldStyle(voiceFilled && title)}
              />
            </div>

            {/* Category & Price Grid */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 18 }}>
              <div>
                <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: C.td, marginBottom: 6 }}>
                  Category *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  style={fieldStyle(voiceFilled && category)}
                >
                  {CATEGORIES.filter((c) => c !== "All").map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: C.td, marginBottom: 6 }}>
                  Selling Price (₹ INR) *
                </label>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="e.g. 1499"
                  style={fieldStyle(voiceFilled && price)}
                />
              </div>
            </div>

            {/* Icon & Card Gradient Picker */}
            <div style={{ marginBottom: 18 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: C.td, marginBottom: 8 }}>
                Product Thumbnail Icon
              </label>
              <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
                {ICON_OPTIONS.map(({ key, label, Icon }) => {
                  const active = selectedIcon === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      title={label}
                      onClick={() => setSelectedIcon(key)}
                      style={{
                        width: 42, height: 42, borderRadius: 11,
                        border: `2px solid ${active ? C.p : "rgba(77,128,152,0.35)"}`,
                        background: active
                          ? "linear-gradient(135deg, #2E5077, #4D8098)"
                          : "linear-gradient(135deg, rgba(255,255,255,0.85), #D6EDE8)",
                        color: active ? "#FFFFFF" : C.p,
                        cursor: "pointer",
                        display: "flex", alignItems: "center", justifyContent: "center",
                      }}
                    >
                      <Icon size={18} />
                    </button>
                  );
                })}
              </div>

              <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: C.td, marginBottom: 8 }}>
                Card Backdrop Shading
              </label>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                {BG_OPTIONS.map((bg, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setSelectedBg(bg)}
                    style={{
                      width: 38, height: 28, borderRadius: 8,
                      background: bg,
                      border: selectedBg === bg ? `3px solid ${C.pxd}` : "2px solid rgba(255,255,255,0.7)",
                      boxShadow: selectedBg === bg ? "0 0 0 2px #4D8098" : sh(1),
                      cursor: "pointer",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Platform Readiness Badges */}
            <div style={{ marginBottom: 18 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: C.td, marginBottom: 6 }}>
                Target Platform Readiness Badges
              </label>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {["Amazon Eligible", "Flipkart Compliant", "Shopify Ready"].map((b) => {
                  const active = selectedBadges.includes(b);
                  return (
                    <button
                      key={b}
                      type="button"
                      onClick={() => toggleBadge(b)}
                      style={{
                        padding: "6px 14px", borderRadius: 20, fontSize: 12, fontWeight: 700,
                        border: `1.5px solid ${active ? C.p : "rgba(77,128,152,0.38)"}`,
                        background: active
                          ? "linear-gradient(135deg, #2E5077, #4D8098)"
                          : "linear-gradient(135deg, rgba(255,255,255,0.85), #D6EDE8)",
                        color: active ? C.w : C.pxd, cursor: "pointer",
                        display: "inline-flex", alignItems: "center", gap: 5,
                      }}
                    >
                      {active ? <Check size={12} /> : <Plus size={12} />} {b}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Technical Specifications */}
            <div style={{ marginBottom: 18 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: C.td, marginBottom: 6 }}>
                Technical Specifications & Description
              </label>
              <textarea
                value={specs}
                onChange={(e) => setSpecs(e.target.value)}
                placeholder="Enter product materials, dimensions, features, and warranty details..."
                style={{
                  ...fieldStyle(voiceFilled && specs),
                  minHeight: 110, resize: "vertical",
                }}
              />
            </div>

            {/* Search Tags */}
            <div style={{ marginBottom: 24 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: C.td, marginBottom: 6 }}>
                Search Keywords / Tags (comma separated)
              </label>
              <input
                type="text"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="e.g. electronics, bluetooth, noise cancelling, wireless"
                style={fieldStyle(voiceFilled && tags)}
              />
            </div>

            {/* Actions */}
            <div style={{ display: "flex", gap: 10 }}>
              <Btn onClick={onBack} variant="secondary" full>Cancel</Btn>
              <Btn onClick={handleSave} full>
                <Plus size={16} /> Save Product Listing
              </Btn>
            </div>
          </div>
        )}

      </div>
    </LivelyPageBg>
  );
}
