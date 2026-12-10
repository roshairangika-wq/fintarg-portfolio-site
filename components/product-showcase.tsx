"use client";

import { useState } from "react";

const views = [
  { label: "Overview", eyebrow: "YOUR FINANCIAL SPACE", title: "A little more clarity, every day.", stats: [["MONTHLY INCOME", "₨ 320,000"], ["MONTHLY OUTGOING", "₨ 184,500"], ["SAVINGS GOAL", "68%"]], note: "Illustrative demo data" },
  { label: "Cashflow", eyebrow: "CASHFLOW FORECAST", title: "See the month before it happens.", stats: [["EXPECTED INCOME", "₨ 320,000"], ["PLANNED BILLS", "₨ 184,500"], ["ESTIMATED BALANCE", "₨ 135,500"]], note: "Illustrative demo data" },
  { label: "Savings goals", eyebrow: "YOUR SAVINGS PLAN", title: "Make a big goal feel manageable.", stats: [["GOAL", "Emergency fund"], ["SAVED SO FAR", "₨ 68,000"], ["PROGRESS", "68%"]], note: "Illustrative demo data" },
  { label: "Documents", eyebrow: "DOCUMENT SPACE", title: "Keep important records together.", stats: [["DOCUMENTS", "12 files"], ["STORAGE", "Encrypted files*"], ["TOOLS", "Letters & records"]], note: "*Feature description from the supplied Fintarg specification" },
];

export function ProductShowcase() {
  const [active, setActive] = useState(0);
  const view = views[active];
  return (
    <section className="product-showcase" aria-label="Illustrative Fintarg product preview">
      <div className="product-showcase-heading">
        <div><span className="eyebrow">PRODUCT PREVIEW</span><h2>{view.title}</h2></div>
        <span className="preview-label">Illustrative UI · not a live account</span>
      </div>
      <div className="product-preview-frame">
        <div className="product-preview-top"><span className="window-dots">● ● ●</span><span>FINTARG / {view.label.toUpperCase()}</span><span>DEMO DATA</span></div>
        <div className="product-preview-body">
          <nav className="product-preview-tabs" aria-label="Preview screens">
            {views.map((item, index) => <button key={item.label} type="button" className={active === index ? "active" : ""} aria-pressed={active === index} onClick={() => setActive(index)}>{item.label}</button>)}
          </nav>
          <div className="product-preview-content" aria-live="polite">
            <span className="eyebrow">{view.eyebrow}</span>
            <div className="product-preview-stats">{view.stats.map(([label, value]) => <article key={label}><small>{label}</small><strong>{value}</strong><span>{view.note}</span></article>)}</div>
            <div className="product-preview-bottom"><div className="preview-chart"><small>MONTHLY MONEY FLOW</small><div className="preview-bars">{[34, 51, 43, 68, 56, 74, 62, 89, 71, 82, 66, 96].map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}</div></div><div className="preview-summary"><small>YOUR NEXT STEP</small><strong>{active === 2 ? "Keep building your goal" : active === 3 ? "Your records, in one place" : "Stay ahead of the month"}</strong><p>Explore the live product with the Fintarg team.</p></div></div>
          </div>
        </div>
      </div>
      <div className="product-preview-controls"><div className="preview-dots" role="group" aria-label={`Choose product preview, ${active + 1} of ${views.length} selected`}>{views.map((item, index) => <button key={item.label} type="button" aria-label={`Show ${item.label} preview`} aria-current={active === index ? "true" : undefined} onClick={() => setActive(index)} />)}</div><div className="preview-arrows"><button type="button" onClick={() => setActive((active + views.length - 1) % views.length)} aria-label="Previous preview">←</button><button type="button" onClick={() => setActive((active + 1) % views.length)} aria-label="Next preview">→</button></div></div>
      <p className="preview-disclaimer">These screens are illustrative placeholders using sample figures. They are not screenshots or a live connection to Fintarg. Approved app screenshots and a demo recording can replace this preview before launch.</p>
    </section>
  );
}
