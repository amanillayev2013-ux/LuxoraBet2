export default function Footer({ t, goPage, lang }) {
  const navLinks = [
    { key: "home",    label: t.nav.home },
    { key: "catalog", label: t.nav.catalog },
    { key: "about",   label: t.nav.about },
    { key: "contact", label: t.nav.contact },
  ];

  return (
    <footer className="footer">
      <div className="f-grid">
        <div>
          <div className="f-logo">LUXORA</div>
          <p className="f-sub">{t.tagline}</p>
        </div>
        <div>
          <div className="f-lbl">Navigation</div>
          {navLinks.map((l) => (
            <div key={l.key} className="f-lnk" onClick={() => goPage(l.key)}>{l.label}</div>
          ))}
        </div>
        <div>
          <div className="f-lbl">Links</div>
          {t.footerL.map((l) => <div key={l} className="f-lnk">{l}</div>)}
        </div>
        <div>
          <div className="f-lbl">{t.addr}</div>
          <p className="f-sub" style={{ lineHeight: 2.1 }}>
            {t.addrV}<br />+998 71 123 45 67<br />{t.hoursV}
          </p>
        </div>
      </div>
      <div className="f-bot">
        <span>© 2024 LUXORA · {t.footerR}</span>
        <span style={{ fontSize: 20 }}>💳 🏧 📱 🔒</span>
      </div>
    </footer>
  );
}
