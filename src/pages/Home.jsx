import ProductCard from "../components/ProductCard";
import { catSlug, catName } from "../utils/helpers";

function SH({ label, title, right }) {
  return (
    <div className="sec-hd">
      <div>
        <div className="sec-lbl">{label}</div>
        <h2 className="sec-h2">{title}</h2>
      </div>
      {right}
    </div>
  );
}

export default function Home({ t, lang, products, categories, loading, addToCart, wishlist, toggleWishlist, goPage, setSelCat, openModal }) {
  const featured = products.filter((p) => p.rating >= 4.5).slice(0, 8);
  const newOnes  = products.slice(0, 8);
  const hero1    = products[0];

  return (
    <div>
      {/* ── HERO ── */}
      <div className="hero">
        <div className="hero-c">
          <div>
            <div className="hero-badge">{t.hero.badge}</div>
            <h1 className="hero-h1">{t.hero.title}</h1>
            <p className="hero-desc">{t.hero.desc}</p>
            <div className="hero-btns">
              <button className="btn-blk" onClick={() => goPage("catalog")}>{t.hero.btn}</button>
              <button className="btn-out" onClick={() => goPage("catalog")}>{t.hero.btn2}</button>
            </div>
            <div className="hero-nums">
              <div className="hn">
                <span className="hn-n">{loading ? "..." : products.length}+</span>
                <span className="hn-l">{lang === "uz" ? "Mahsulot" : "Товаров"}</span>
              </div>
              <div className="hn-div" />
              <div className="hn">
                <span className="hn-n">50K+</span>
                <span className="hn-l">{lang === "uz" ? "Mijoz" : "Клиентов"}</span>
              </div>
              <div className="hn-div" />
              <div className="hn">
                <span className="hn-n">200+</span>
                <span className="hn-l">{lang === "uz" ? "Brend" : "Брендов"}</span>
              </div>
            </div>
          </div>

          <div>
            {hero1 ? (
              <div>
                <img
                  src={hero1.thumbnail}
                  alt={hero1.title}
                  className="hero-main-img"
                  onError={(e) => { e.target.onerror = null; e.target.src = hero1.images?.[0] || ""; }}
                />
                <div className="hero-card-foot" onClick={() => openModal(hero1)}>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>{hero1.title?.slice(0, 24)}</span>
                  <span style={{ color: "#C9A96E", fontWeight: 700, fontSize: 14 }}>
                    {Math.round(hero1.price * 12850).toLocaleString("uz-UZ")} so'm
                  </span>
                </div>
              </div>
            ) : (
              <div style={{ height: 460, background: "linear-gradient(135deg,#e8e3db,#d4cdc3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div className="spinner" />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── CATEGORIES ── */}
      <div className="sec">
        <SH label="Browse" title={t.categories} />
        {loading ? (
          <div className="empty"><div className="spinner" /><p style={{ marginTop: 14 }}>{t.loading}</p></div>
        ) : (
          <div className="cats">
            {categories.slice(0, 10).map((c) => {
              const sl = catSlug(c);
              const nm = catName(c);
              const rep = products.find((p) => p.category === sl);
              return (
                <div key={sl} className="cat-card" onClick={() => { setSelCat(sl); goPage("catalog"); }}>
                  {rep?.thumbnail ? (
                    <img
                      src={rep.thumbnail}
                      alt={nm}
                      style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform .5s" }}
                      onMouseEnter={(e) => (e.target.style.transform = "scale(1.08)")}
                      onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
                      onError={(e) => { e.target.style.display = "none"; }}
                    />
                  ) : (
                    <div style={{ width: "100%", height: "100%", background: "linear-gradient(135deg,#e0d8ce,#cfc5b5)" }} />
                  )}
                  <div className="cat-ov"><span className="cat-nm">{nm}</span></div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ── FEATURED ── */}
      <div className="sec bg">
        <div className="sec-in">
          <SH label="Top Picks" title={t.featured} right={
            <button className="btn-out sm" onClick={() => goPage("catalog")}>{t.viewAll} →</button>
          } />
          {loading ? (
            <div className="empty"><div className="spinner" /></div>
          ) : (
            <div className="grid">
              {featured.map((p) => (
                <ProductCard key={p.id} p={p} t={t} addToCart={addToCart} wishlist={wishlist} toggleWishlist={toggleWishlist} openModal={openModal} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── PROMO BANNER ── */}
      <div className="promo-band">
        <div style={{ maxWidth: 680, margin: "0 auto" }}>
          <div className="pb-lbl">Limited Offer</div>
          <h2 className="pb-h">
            {lang === "uz" ? "Tanlangan mahsulotlarda 30% chegirma" : "Скидка 30% на избранные товары"}
          </h2>
          <p className="pb-sub">{lang === "uz" ? "Faqat bu hafta!" : "Только на этой неделе!"}</p>
          <button className="btn-gold" onClick={() => goPage("catalog")}>{t.hero.btn} →</button>
        </div>
      </div>

      {/* ── NEW ARRIVALS ── */}
      <div className="sec">
        <div className="sec-in">
          <SH label="Just In" title={t.newArr} />
          {loading ? (
            <div className="empty"><div className="spinner" /></div>
          ) : (
            <div className="grid">
              {newOnes.map((p) => (
                <ProductCard key={p.id} p={p} t={t} addToCart={addToCart} wishlist={wishlist} toggleWishlist={toggleWishlist} openModal={openModal} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
