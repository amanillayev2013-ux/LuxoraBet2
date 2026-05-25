import { useState } from "react";
import Stars from "./Stars";
import { UZS } from "../utils/helpers";

export default function ProductModal({ modal, t, addToCart, wishlist, toggleWishlist, onClose }) {
  const [mImg, setMImg] = useState(0);

  if (!modal) return null;

  const disc = Math.round(modal.discountPercentage || 0);

  return (
    <>
      <div className="overlay" onClick={onClose} />
      <div className="modal">
        {/* Left: images */}
        <div className="modal-left">
          <img
            src={modal.images?.[mImg] || modal.thumbnail}
            alt={modal.title}
            className="modal-main"
            onError={(e) => { e.target.onerror = null; e.target.src = modal.thumbnail; }}
          />
          {modal.images?.length > 1 && (
            <div className="modal-thumbs">
              {modal.images.slice(0, 5).map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt=""
                  className={`mthumb${mImg === i ? " on" : ""}`}
                  onClick={() => setMImg(i)}
                  onError={(e) => { e.target.onerror = null; e.target.src = modal.thumbnail; }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Right: info */}
        <div className="modal-right">
          <button className="m-xbtn" onClick={onClose}>✕</button>
          <div className="m-cat">{modal.category}</div>
          <h2 className="m-title">{modal.title}</h2>
          <div className="m-stars">
            <Stars r={modal.rating} />
            <span style={{ fontSize: 12, color: "#aaa", marginLeft: 6 }}>{modal.stock} {t.stk}</span>
          </div>
          <div className="m-prices">
            <span className="m-price">{UZS(modal.price)}</span>
            {disc > 0 && <span className="m-old">{UZS(modal.price / (1 - disc / 100))}</span>}
          </div>
          <p className="m-desc">{modal.description}</p>
          <div className="m-meta">
            {modal.brand && <span><b>{t.br}:</b> {modal.brand}</span>}
            <span><b>{t.cat}:</b> {modal.category}</span>
            <span style={{ color: modal.stock > 0 ? "#2d7d2d" : "#c0392b" }}>
              ● {modal.stock > 0 ? t.inStock : t.outStock}
            </span>
          </div>
          <div className="m-btns">
            <button className="btn-blk flex1" onClick={() => { addToCart(modal, t.toast); onClose(); }}>
              {t.addCart}
            </button>
            <button className="wheart" onClick={() => toggleWishlist(modal.id)}>
              {wishlist.includes(modal.id) ? "❤️" : "🤍"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
