export const UZS = (p) => `${Math.round(p * 12850).toLocaleString("uz-UZ")} so'm`;
export const cut = (s, n) => s && s.length > n ? s.slice(0, n) + "…" : s || "";
export const catSlug = (c) => typeof c === "string" ? c : c?.slug || "";
export const catName = (c) =>
  (typeof c === "string" ? c : c?.name || c?.slug || "").replace(/-/g, " ");
