import Stars from "./Stars";
import { UZS, cut } from "../utils/helpers";

export default function ProductCard({ p, t, addToCart, wishlist, toggleWishlist, openModal }) {
  const disc = Math.round(p.discountPercentage || 0);

  return (
    <div className="pcard" onClick={() => openModal(p)}>
      <div className="pcard-img">
        <img
          src={p.thumbnail}
          alt={p.title}
          loading="lazy"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = p.images?.[0] || "https://dummyjson.com/image/300x280/cccccc/666666?text=No+Image";
          }}
        />
        {disc > 0 && <span className="badge badge-s">−{disc}%</span>}
        <button
          className="wish"
          onClick={(e) => { e.stopPropagation(); toggleWishlist(p.id); }}
        >
          {wishlist.includes(p.id) ? "❤️" : "🤍"}
        </button>
      </div>

      <div className="pcard-body">
        <div className="pcard-brand">{p.brand || p.category}</div>
        <div className="pcard-name">{cut(p.title, 38)}</div>
        <Stars r={p.rating} small />
        <div className="pcard-ft">
          <div>
            <div className="price">{UZS(p.price)}</div>
            {disc > 0 && <div className="price-old">{UZS(p.price / (1 - disc / 100))}</div>}
          </div>
          <button
            className="btn-xs"
            onClick={(e) => { e.stopPropagation(); addToCart(p, t.toast); }}
          >
            {t.addCart}
          </button>
        </div>
      </div>
    </div>
  );
}
