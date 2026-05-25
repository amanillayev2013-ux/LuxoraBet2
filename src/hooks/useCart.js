import { useState } from "react";

export default function useCart(showToast) {
  const [cart,     setCart]     = useState([]);
  const [wishlist, setWishlist] = useState([]);

  const addToCart = (p, toastMsg) => {
    setCart((prev) => {
      const ex = prev.find((i) => i.id === p.id);
      return ex
        ? prev.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i))
        : [...prev, { ...p, qty: 1 }];
    });
    if (showToast && toastMsg) showToast(toastMsg);
  };

  const removeFromCart = (id) => setCart((p) => p.filter((i) => i.id !== id));

  const updateQty = (id, delta) =>
    setCart((p) =>
      p.map((i) => (i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i))
    );

  const toggleWishlist = (id) =>
    setWishlist((p) =>
      p.includes(id) ? p.filter((x) => x !== id) : [...p, id]
    );

  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return { cart, wishlist, addToCart, removeFromCart, updateQty, toggleWishlist, cartTotal, cartCount };
}
