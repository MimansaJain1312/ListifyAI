import { useState } from "react";
import { Check, Store } from "lucide-react";
import { C, card } from "../styles/theme.js";
import { Btn, LivelyPageBg } from "../components/shared/index.jsx";

export default function SellerOnboarding({ user, sellers, setSellers, onDone }) {
  const [desc, setDesc] = useState("");
  const [storeName, setStoreName] = useState(user.name || "");
  const [location, setLocation] = useState("Bengaluru, Karnataka");

  const save = () => {
    if (!storeName.trim()) {
      alert("Please enter your store name.");
      return;
    }

    const updated = {
      ...user,
      name: storeName.trim(),
      bio: desc.trim() || `${storeName} - Verified online merchant on Listify AI.`,
      location: location.trim(),
      heritage: ["Amazon Eligible", "Flipkart Compliant", "Shopify Ready"],
      profileComplete: true,
      products: [],
      notifications: [],
      milestones: [`Joined Listify AI`],
      nextStep: "Add your first product to start selling!",
      buyerAlert: "",
      joinDate: new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric" }),
    };
    setSellers((s) => ({ ...s, [user.id]: updated }));
    onDone(updated);
  };

  return (
    <LivelyPageBg paddingBottom={24}>
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
        <div style={{ ...card, width: "100%", maxWidth: 560, padding: 32, borderTop: `4px solid ${C.p}` }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, background: `linear-gradient(135deg, #2E5077 0%, #4D8098 60%, #FFD6DC 140%)`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px", boxShadow: "0 4px 16px rgba(46,80,119,0.25)" }}>
            <Store size={28} color="#FFD6DC" />
          </div>
          <h2 style={{ fontSize: 22, fontWeight: 900, color: C.td, marginBottom: 6 }}>
            Set Up Your Merchant Store
          </h2>
          <p style={{ color: C.tm, fontSize: 14 }}>
            Enter your business details to complete seller onboarding on Listify AI.
          </p>
        </div>

        {/* Form Inputs */}
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: C.td, marginBottom: 6 }}>
            Store / Business Name *
          </label>
          <input
            type="text"
            value={storeName}
            onChange={(e) => setStoreName(e.target.value)}
            placeholder="e.g. Techtronics Store"
            style={{
              width: "100%", padding: "11px 14px", borderRadius: 10,
              border: `1.5px solid ${C.bd}`, fontSize: 14, outline: "none", boxSizing: "border-box",
              background: "linear-gradient(135deg, rgba(255,255,255,0.88), #DCEFE9)", color: C.td,
            }}
          />
        </div>

        <div style={{ marginBottom: 16 }}>
          <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: C.td, marginBottom: 6 }}>
            Business Location *
          </label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g. Bengaluru, Karnataka"
            style={{
              width: "100%", padding: "11px 14px", borderRadius: 10,
              border: `1.5px solid ${C.bd}`, fontSize: 14, outline: "none", boxSizing: "border-box",
              background: "linear-gradient(135deg, rgba(255,255,255,0.88), #DCEFE9)", color: C.td,
            }}
          />
        </div>

        <div style={{ marginBottom: 24 }}>
          <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: C.td, marginBottom: 6 }}>
            Store Description & Bio
          </label>
          <textarea
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            placeholder="Describe your product lines, quality standards, and merchant background..."
            style={{
              width: "100%", minHeight: 110, padding: "11px 14px", borderRadius: 10,
              border: `1.5px solid ${C.bd}`, fontSize: 14, outline: "none", resize: "vertical", boxSizing: "border-box",
              background: "linear-gradient(135deg, rgba(255,255,255,0.88), #DCEFE9)", color: C.td,
            }}
          />
        </div>

        <Btn onClick={save} full>
          <Check size={16} /> Complete Setup & Enter Dashboard
        </Btn>

        </div>
      </div>
    </LivelyPageBg>
  );
}
