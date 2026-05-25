export default function About({ t }) {
  return (
    <div>
      <div className="page-hero">
        <div className="ph-badge">Our Story</div>
        <h1 className="sec-h2">{t.aboutTitle}</h1>
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "72px 24px" }}>
        <div className="ab-grid">
          <img
            src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=600&h=750&fit=crop&auto=format"
            alt="About LUXORA"
            className="ab-img"
            onError={(e) => (e.target.style.display = "none")}
          />
          <div>
            <p className="ab-text">{t.aboutText}</p>
            <div className="ab-list">
              {t.aboutList.map((x, i) => (
                <div key={i} className="ab-li">{x}</div>
              ))}
            </div>
          </div>
        </div>

        <div className="stats">
          {[
            { n: t.s1, l: t.s1l },
            { n: t.s2, l: t.s2l },
            { n: t.s3, l: t.s3l },
          ].map((s, i) => (
            <div key={i} className={`stat${i === 1 ? " dk" : ""}`}>
              <div className="stat-n">{s.n}</div>
              <div className="stat-l">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
