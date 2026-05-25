import ProductCard from "../components/ProductCard";
import { catSlug, catName } from "../utils/helpers";

export default function Catalog({ t, products, loading, addToCart, wishlist, toggleWishlist, selCat, setSelCat, sort, setSort, search, setSearch, openModal, categories }) {
  return (
    <div className="sec">
      <div className="sec-in">
        <div className="sec-hd">
          <div>
            <div className="sec-lbl">Shop</div>
            <h2 className="sec-h2">{t.nav.catalog}</h2>
          </div>
        </div>

        {/* Filter bar */}
        <div className="fbar">
          <input
            className="finput"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.search}
          />
          <div className="chips">
            <button className={`chip${!selCat ? " on" : ""}`} onClick={() => setSelCat("")}>{t.allCats}</button>
            {categories.slice(0, 18).map((c) => {
              const sl = catSlug(c);
              const nm = catName(c);
              return (
                <button
                  key={sl}
                  className={`chip${selCat === sl ? " on" : ""}`}
                  onClick={() => setSelCat(selCat === sl ? "" : sl)}
                >
                  {nm}
                </button>
              );
            })}
          </div>
          <select className="fsel" value={sort} onChange={(e) => setSort(+e.target.value)}>
            {t.sortOpts.map((o, i) => <option key={i} value={i}>{o}</option>)}
          </select>
        </div>

        <div className="rcount">{products.length} {t.items}</div>

        {loading ? (
          <div className="empty"><div className="spinner" /><p style={{ marginTop: 14 }}>{t.loading}</p></div>
        ) : products.length === 0 ? (
          <div className="empty">
            <div style={{ fontSize: 48 }}>🔍</div>
            <p style={{ marginTop: 14, fontSize: 18 }}>{t.noProducts}</p>
          </div>
        ) : (
          <div className="grid">
            {products.map((p) => (
              <ProductCard key={p.id} p={p} t={t} addToCart={addToCart} wishlist={wishlist} toggleWishlist={toggleWishlist} openModal={openModal} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
