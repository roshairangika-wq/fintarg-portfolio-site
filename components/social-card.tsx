export function SocialCard() {
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#101311", color: "#f2f3ec", fontFamily: "Arial, sans-serif", border: "18px solid #1d241e" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 30, fontWeight: 700, letterSpacing: -1 }}>
        <div style={{ width: 54, height: 54, borderRadius: 14, background: "#c4f06b", color: "#172014", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 38, fontFamily: "Georgia, serif" }}>f.</div>
        fintarg<span style={{ color: "#c4f06b" }}>.</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ color: "#c4f06b", fontSize: 18, letterSpacing: 4 }}>PERSONAL & BUSINESS FINANCE · SRI LANKA</div>
        <div style={{ fontSize: 76, lineHeight: 1.05, fontWeight: 600, letterSpacing: -4 }}>Your money.<br />In better focus.</div>
        <div style={{ color: "#a2aaa0", fontSize: 25 }}>A clearer picture of your cashflow, goals and records.</div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", color: "#a2aaa0", fontSize: 17, letterSpacing: 2 }}>
        <span>FINTARG · A BRAND OF RAXWO (PVT) LTD</span>
        <span style={{ color: "#c4f06b" }}>₨ LKR</span>
      </div>
    </div>
  );
}
