import { useState } from "react";

export default function Contact({ t, lang, showToast }) {
  const [sent, setSent] = useState(false);

  const handleSend = () => {
    setSent(true);
    showToast(t.sentMsg + " ✓");
  };

  return (
    <div>
      <div className="page-hero">
        <div className="ph-badge">Get In Touch</div>
        <h1 className="sec-h2">{t.contactTitle}</h1>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "72px 24px" }}>
        <div className="con-grid">
          {/* Form */}
          <div className="con-form">
            <input className="cif" placeholder={t.fname} />
            <input className="cif" placeholder={t.femail} type="email" />
            <textarea className="cif" placeholder={t.fmsg} rows={6} style={{ resize: "none" }} />
            {sent ? (
              <div className="sent">✓ {t.sentMsg}</div>
            ) : (
              <button className="btn-blk" style={{ alignSelf: "flex-start", padding: "13px 40px" }} onClick={handleSend}>
                {t.fsend}
              </button>
            )}
          </div>

          {/* Info */}
          <div>
            {[
              { icon: "📍", label: t.addr,  val: t.addrV },
              { icon: "📞", label: t.phone, val: "+998 71 123 45 67" },
              { icon: "🕐", label: t.hours, val: t.hoursV },
              { icon: "✉️", label: "Email",  val: "info@luxora.uz" },
            ].map((item, i) => (
              <div key={i} className="ci-row">
                <div className="ci-ico">{item.icon}</div>
                <div>
                  <div className="ci-lbl">{item.label}</div>
                  <div className="ci-val">{item.val}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
