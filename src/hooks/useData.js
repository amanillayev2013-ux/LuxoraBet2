import { useState, useEffect } from "react";

export default function useData() {
  const [products,   setProducts]   = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading,    setLoading]    = useState(true);
  const [error,      setError]      = useState(null);

  useEffect(() => {
    Promise.all([
      fetch("https://dummyjson.com/products?limit=100")
        .then((r) => {
          if (!r.ok) throw new Error("Products fetch failed");
          return r.json();
        }),
      fetch("https://dummyjson.com/products/categories")
        .then((r) => {
          if (!r.ok) throw new Error("Categories fetch failed");
          return r.json();
        }),
    ])
      .then(([pd, cats]) => {
        setProducts(pd.products || []);
        setCategories(cats || []);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return { products, categories, loading, error };
}
