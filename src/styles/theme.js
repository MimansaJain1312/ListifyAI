// ─── Listify AI Design Tokens ───────────────────────────────
// Palette: Deep Navy · Steel Blue · Ocean Teal · Seafoam Mint · Light Pink (#FFD6DC)

export const C = {
  pxd:       "#131B2E",   // Deepest Navy
  navy:      "#1A2942",   // Rich Midnight Navy
  pd:        "#1F3A5F",   // Deep Steel Blue
  p:         "#2E5077",   // Steel Blue (Primary)
  pm:        "#3B668C",   // Mid Steel-Teal
  a:         "#4D8098",   // Ocean Teal (Accent)
  am:        "#659BAE",   // Soft Teal
  al:        "#B8DDD5",   // Medium Seafoam Mint
  pl:        "#D6EDE8",   // Pale Seafoam Mint
  pll:       "#E8F3F1",   // Soft Mint Tint
  blush:     "#FFD6DC",   // Light Pink (Warm Highlight)
  blushSoft: "#FFE6EA",   // Softer Light Pink
  blushPl:   "#FFF2F4",   // Palest Light Pink Tint
  w:         "#FFFFFF",   // Pure White
  td:        "#131B2E",   // Text Dark (Deep Navy)
  tm:        "#2E5077",   // Text Mid (Steel Blue)
  tl:        "#4D738E",   // Text Light
  bd:        "#B5CED6",   // Border
  su:        "#3B7D8C",   // Success Teal
  sul:       "#CBE7DF",   // Success Light Mint
};

export const sh = (l = 1) =>
  l === 1 ? "0 4px 14px rgba(19, 27, 46, 0.09)"
  : l === 2 ? "0 8px 24px rgba(46, 80, 119, 0.16)"
  :           "0 12px 36px rgba(19, 27, 46, 0.24)";

// Balanced Mint + Light Pink card
export const card = {
  background: "linear-gradient(150deg, rgba(255, 245, 247, 0.94) 0%, rgba(214, 237, 232, 0.90) 56%, rgba(255, 214, 220, 0.62) 100%)",
  borderRadius: 16,
  boxShadow: sh(1),
  border: "1px solid rgba(46, 80, 119, 0.20)",
  backdropFilter: "blur(10px)",
};

// Richer mint-teal shaded card
export const cardTinted = {
  background: "linear-gradient(145deg, #D6EDE8 0%, #BBE1DA 65%, #D6EDE8 100%)",
  borderRadius: 16,
  boxShadow: sh(1),
  border: "1px solid rgba(46, 80, 119, 0.24)",
};

// Pure Light Pink shaded card (#FFD6DC)
export const cardBlush = {
  background: "linear-gradient(145deg, #FFF2F4 0%, #FFE4E8 48%, #FFD6DC 100%)",
  borderRadius: 16,
  boxShadow: sh(1),
  border: "1px solid rgba(46, 80, 119, 0.20)",
};

// Dark navy-steel gradient card
export const cardDark = {
  background: "linear-gradient(135deg, #131B2E 0%, #1F3A5F 58%, #2E5077 100%)",
  borderRadius: 16,
  boxShadow: sh(2),
  border: "1px solid rgba(255, 214, 220, 0.28)",
  color: "#FFFFFF",
};

// Vibrant steel-teal gradient card
export const cardTeal = {
  background: "linear-gradient(135deg, #2E5077 0%, #4D8098 62%, #659BAE 100%)",
  borderRadius: 16,
  boxShadow: sh(2),
  border: "1px solid rgba(214, 237, 232, 0.28)",
  color: "#FFFFFF",
};

// Multi-stop hero gradient
export const HERO_GRADIENT =
  "linear-gradient(135deg, #131B2E 0%, #223856 36%, #2E5077 68%, #4D8098 100%)";

// ── Background texture helper ───────────────────────────────
export const pageBg = (variant = "light") => {
  if (variant === "dark") {
    return {
      background: "linear-gradient(155deg, #131B2E 0%, #1F3A5F 42%, #2E5077 78%, #3B668C 100%)",
    };
  }
  return {
    background: "linear-gradient(140deg, #FFD6DC 0%, #EFE2E8 24%, #D6EDE8 58%, #B2D6DF 100%)",
  };
};
