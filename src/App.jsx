import { useState, useEffect } from "react";
import { SELLERS, PRODUCTS, BUYERS } from "./data/mockData.js";

// Pages
import Landing          from "./pages/Landing.jsx";
import Auth             from "./pages/Auth.jsx";
import SellerOnboarding from "./pages/SellerOnboarding.jsx";

// Seller components
import SellerDashboard from "./components/seller/SellerDashboard.jsx";
import ProductUpload   from "./components/seller/ProductUpload.jsx";
import ProductDetail   from "./components/seller/ProductDetail.jsx";
import MeetTheMaker    from "./components/seller/MeetTheMaker.jsx";

// Buyer components
import BuyerCatalog     from "./components/buyer/BuyerCatalog.jsx";
import BuyerProductView from "./components/buyer/BuyerProductView.jsx";

export default function App() {
  // ── Global state ────────────────────────────────────────────
  const [page,            setPage]            = useState("landing");
  const [authMode,        setAuthMode]        = useState("seller");
  const [currentUser,     setCurrentUser]     = useState(null);
  const [sellers,         setSellers]         = useState(SELLERS);
  const [products,        setProducts]        = useState(PRODUCTS);
  const [buyers,          setBuyers]          = useState(BUYERS);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [viewSeller,      setViewSeller]      = useState(null);
  const [buyerTab,        setBuyerTab]        = useState("browse");

  // ── Global CSS injection ─────────────────────────────────────
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      body {
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        background: linear-gradient(140deg, #FFD6DC 0%, #EFE2E8 24%, #D6EDE8 58%, #B2D6DF 100%);
        background-attachment: fixed;
        -webkit-font-smoothing: antialiased;
      }
      @keyframes spin  { from { transform: rotate(0deg)  } to { transform: rotate(360deg) } }
      @keyframes pulse { 0%, 100% { opacity: 1 } 50% { opacity: 0.4 } }
      ::-webkit-scrollbar       { width: 6px; height: 6px; }
      ::-webkit-scrollbar-track { background: #EFE2E8; }
      ::-webkit-scrollbar-thumb { background: #4D8098; border-radius: 3px; }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  // ── Auth handlers ───────────────────────────────────────────
  const handleAuth = (user) => {
    setCurrentUser(user);
    if (user.type === "seller") {
      const inStore = sellers[user.id];
      const needsOnboard = !inStore?.profileComplete && !user.profileComplete;
      setPage(needsOnboard ? "onboard" : "seller-dash");
    } else {
      setPage("buyer-home");
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setSelectedProduct(null);
    setViewSeller(null);
    setPage("landing");
  };

  // ── Page routing ─────────────────────────────────────────────

  if (page === "landing")
    return (
      <Landing onChoose={(m) => { setAuthMode(m); setPage("auth"); }} />
    );

  if (page === "auth")
    return (
      <Auth
        mode={authMode}
        sellers={sellers}
        buyers={buyers}
        setBuyers={setBuyers}
        onAuth={handleAuth}
        onBack={() => setPage("landing")}
      />
    );

  if (page === "onboard" && currentUser)
    return (
      <SellerOnboarding
        user={currentUser}
        sellers={sellers}
        setSellers={setSellers}
        onDone={(updated) => { setCurrentUser(updated); setPage("seller-dash"); }}
      />
    );

  if (page === "seller-dash" && currentUser)
    return (
      <SellerDashboard
        user={currentUser}
        sellers={sellers}
        products={products}
        setSellers={setSellers}
        setProducts={setProducts}
        setPage={setPage}
        setSelectedProduct={setSelectedProduct}
        setViewSeller={setViewSeller}
        onLogout={handleLogout}
        onBack={() => setPage("landing")}
      />
    );

  if (page === "upload" && currentUser)
    return (
      <ProductUpload
        seller={sellers[currentUser.id] || currentUser}
        sellers={sellers}
        products={products}
        setProducts={setProducts}
        setSellers={setSellers}
        onDone={() => setPage("seller-dash")}
        onBack={() => setPage("seller-dash")}
        onLogout={handleLogout}
        setPage={setPage}
        setSelectedProduct={setSelectedProduct}
      />
    );

  if (page === "product-detail" && selectedProduct) {
    const seller =
      Object.values(sellers).find((s) => s.id === selectedProduct.sellerId) ||
      sellers[currentUser?.id];
    return (
      <ProductDetail
        p={selectedProduct}
        seller={seller}
        sellers={sellers}
        buyers={buyers}
        products={products}
        user={currentUser}
        onLogout={handleLogout}
        setPage={setPage}
        setSelectedProduct={setSelectedProduct}
        onBack={() =>
          setPage(currentUser?.type === "seller" ? "seller-dash" : "buyer-home")
        }
      />
    );
  }

  if (page === "buyer-home" && currentUser)
    return (
      <BuyerCatalog
        user={currentUser}
        buyers={buyers}
        products={products}
        sellers={sellers}
        setBuyers={setBuyers}
        setPage={setPage}
        tab={buyerTab}
        setTab={setBuyerTab}
        setSelectedProduct={setSelectedProduct}
        setViewSeller={setViewSeller}
        onLogout={handleLogout}
        onBack={() => setPage("landing")}
      />
    );

  if (page === "buyer-product" && selectedProduct) {
    const seller = Object.values(sellers).find(
      (s) => s.id === selectedProduct.sellerId
    );
    return (
      <BuyerProductView
        p={selectedProduct}
        seller={seller}
        sellers={sellers}
        buyers={buyers}
        products={products}
        setBuyers={setBuyers}
        currentUser={currentUser}
        onLogout={handleLogout}
        setPage={setPage}
        onOpenBag={() => { setBuyerTab("bag"); setPage("buyer-home"); }}
        setSelectedProduct={setSelectedProduct}
        onBack={() => setPage("buyer-home")}
        onMeetMaker={() => { setViewSeller(seller); setPage("meet-maker-buyer"); }}
      />
    );
  }

  if (page === "meet-maker-buyer" && viewSeller)
    return (
      <MeetTheMaker
        seller={viewSeller}
        sellers={sellers}
        buyers={buyers}
        user={currentUser}
        allProducts={products}
        onLogout={handleLogout}
        setPage={setPage}
        setSelectedProduct={setSelectedProduct}
        onBack={() =>
          setPage(currentUser?.type === "buyer" ? "buyer-home" : "seller-dash")
        }
        onProductClick={(p) => { setSelectedProduct(p); setPage("buyer-product"); }}
      />
    );

  // Fallback — should never reach here
  return <Landing onChoose={(m) => { setAuthMode(m); setPage("auth"); }} />;
}
