export default function Stars({ r = 0, small = false }) {
  return (
    <span className="stars">
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} style={{ color: i <= Math.round(r) ? "#C9A96E" : "#ddd", fontSize: small ? 11 : 13 }}>
          ★
        </span>
      ))}
      {!small && <span style={{ fontSize: 11, color: "#aaa", marginLeft: 4 }}>{r?.toFixed(1)}</span>}
    </span>
  );
}
