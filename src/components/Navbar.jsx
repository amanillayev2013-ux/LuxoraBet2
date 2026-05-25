import { useState, useEffect } from "react";

export default function Navbar({ lang, setLang, page, goPage, cartCount, onCartOpen }) {
  const [scrolled, setScrolled] = useState(false);
  const [mob,      setMob]      = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const navLinks = [
    { key: "home",    label: lang === "uz" ? "Bosh sahifa"   : "Главная"  },
    { key: "catalog", label: lang === "uz" ? "Katalog"       : "Каталог"  },
    { key: "about",   label: lang === "uz" ? "Biz haqimizda" : "О нас"    },
    { key: "contact", label: lang === "uz" ? "Aloqa"         : "Контакты" },
  ];

  const go = (p) => { goPage(p); setMob(false); };

  return (
    <nav className={`nav${scrolled ? " scrolled" : ""}`}>
      <div className="nav-inner">
        {/* Logo */}
        <div className="logo" onClick={() => go("home")}>
          <div className="logo-main">LUXORA</div>
          <div className="logo-sub">{lang === "uz" ? "Zamonaviy uslub · Sifatli mahsulot" : "Современный стиль · Качество"}</div>
        </div>

        {/* Desktop links */}
        <div className="nav-links">
          {navLinks.map((l) => (
            <span key={l.key} className={`nl${page === l.key ? " on" : ""}`} onClick={() => go(l.key)}>
              {l.label}
            </span>
          ))}
        </div>

        {/* Right side */}
        <div className="nav-r">
          <div className="lang">
            <button className={`lb${lang === "uz" ? " on" : ""}`} onClick={() => setLang("uz")}>UZ</button>
            <button className={`lb${lang === "ru" ? " on" : ""}`} onClick={() => setLang("ru")}>RU</button>
          </div>

          <button className="cart-ico" onClick={onCartOpen}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 01-8 0"/>
            </svg>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>

          <button className="ham" onClick={() => setMob((v) => !v)}>
            {mob ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {mob && (
        <div className="mob-menu">
          {navLinks.map((l) => (
            <span key={l.key} className={`nl${page === l.key ? " on" : ""}`} onClick={() => go(l.key)}>
              {l.label}
            </span>
          ))}
        </div>
      )}
    </nav>
  );
}
