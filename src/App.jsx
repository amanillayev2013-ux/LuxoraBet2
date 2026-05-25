import { useState } from "react";
import T from "./utils/translations";
import { catSlug, catName } from "./utils/helpers";
import useData from "./hooks/useData";
import useCart from "./hooks/useCart";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CartSidebar from "./components/CartSidebar";
import ProductModal from "./components/ProductModal";
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import About from "./pages/About";
import Contact from "./pages/Contact";

export default function App() {
  const [lang,     setLang]     = useState("uz");
  const [page,     setPage]     = useState("home");
  const [cartOpen, setCartOpen] = useState(false);
  const [modal,    setModal]    = useState(null);
  const [toast,    setToast]    = useState("");
  const [search,   setSearch]   = useState("");
  const [selCat,   setSelCat]   = useState("");
  const [sort,     setSort]     = useState(0);

  const { products, categories, loading } = useData();
  const t = T[lang];

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2400);
  };

  const {
    cart, wishlist, addToCart, removeFromCart,
    updateQty, toggleWishlist, cartTotal, cartCount,
  } = useCart(showToast);

  const goPage = (p) => {
    setPage(p);
    window.scrollTo(0, 0);
  };

  const openModal = (p) => setModal(p);

  // Filter & sort products for catalog
  let filtered = [...products];
  if (selCat) filtered = filtered.filter((p) => p.category === selCat);
  if (search) filtered = filtered.filter((p) =>
    (p.title + " " + (p.brand || "")).toLowerCase().includes(search.toLowerCase())
  );
  if (sort === 1) filtered.sort((a, b) => a.price - b.price);
  if (sort === 2) filtered.sort((a, b) => b.price - a.price);
  if (sort === 3) filtered.sort((a, b) => b.rating - a.rating);

  return (
    <div>
      {/* PROMO BAR */}
      <div className="promo">{t.promo}</div>

      {/* NAVBAR */}
      <Navbar
        lang={lang}
        setLang={setLang}
        page={page}
        goPage={goPage}
        cartCount={cartCount}
        onCartOpen={() => setCartOpen(true)}
      />

      {/* PAGES */}
      {page === "home" && (
        <Home
          t={t}
          lang={lang}
          products={products}
          categories={categories}
          loading={loading}
          addToCart={addToCart}
          wishlist={wishlist}
          toggleWishlist={toggleWishlist}
          goPage={goPage}
          setSelCat={setSelCat}
          openModal={openModal}
        />
      )}

      {page === "catalog" && (
        <Catalog
          t={t}
          products={filtered}
          loading={loading}
          addToCart={addToCart}
          wishlist={wishlist}
          toggleWishlist={toggleWishlist}
          selCat={selCat}
          setSelCat={setSelCat}
          sort={sort}
          setSort={setSort}
          search={search}
          setSearch={setSearch}
          openModal={openModal}
          categories={categories}
        />
      )}

      {page === "about"   && <About   t={t} />}
      {page === "contact" && <Contact t={t} lang={lang} showToast={showToast} />}

      {/* FOOTER */}
      <Footer t={t} goPage={goPage} lang={lang} />

      {/* CART SIDEBAR */}
      {cartOpen && (
        <CartSidebar
          cart={cart}
          t={t}
          removeFromCart={removeFromCart}
          updateQty={updateQty}
          cartTotal={cartTotal}
          cartCount={cartCount}
          onClose={() => setCartOpen(false)}
          showToast={showToast}
          lang={lang}
        />
      )}

      {/* PRODUCT MODAL */}
      {modal && (
        <ProductModal
          modal={modal}
          t={t}
          addToCart={addToCart}
          wishlist={wishlist}
          toggleWishlist={toggleWishlist}
          onClose={() => setModal(null)}
        />
      )}

      {/* TOAST */}
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
