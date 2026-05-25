import { UZS, cut } from "../utils/helpers";

export default function CartSidebar({ cart, t, removeFromCart, updateQty, cartTotal, cartCount, onClose, showToast, lang }) {
  return (
    <>
      <div className="overlay" onClick={onClose} />
      <div className="sidebar">
        <div className="sb-hd">
          <span className="sb-title">
            {t.cartTitle} <em style={{ fontStyle: "normal", color: "#C9A96E" }}>({cartCount})</em>
          </span>
          <button className="xbtn" onClick={onClose}>✕</button>
        </div>

        <div className="sb-body">
          {cart.length === 0 ? (
            <div className="empty">
              <div style={{ fontSize: 52 }}>🛍️</div>
              <p style={{ marginTop: 14 }}>{t.cartEmpty}</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="citem">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="citem-img"
                  onError={(e) => { e.target.onerror = null; e.target.src = item.images?.[0] || ""; }}
                />
                <div className="citem-info">
                  <p className="citem-name">{cut(item.title, 26)}</p>
                  <p className="citem-price">{UZS(item.price)}</p>
                  <div className="qty">
                    <button className="qb" onClick={() => updateQty(item.id, -1)}>−</button>
                    <span className="qn">{item.qty}</span>
                    <button className="qb" onClick={() => updateQty(item.id, +1)}>+</button>
                    <button className="rmb" onClick={() => removeFromCart(item.id)}>{t.remove}</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="sb-ft">
            <div className="tot">
              <span>{t.total}</span>
              <span className="tot-p">{UZS(cartTotal)}</span>
            </div>
            <button
              className="btn-blk full"
              onClick={() => { showToast(t.payOk); onClose(); }}
            >
              {t.checkout}
            </button>
          </div>
        )}
      </div>
    </>
  );
}
