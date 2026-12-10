"use client";

import { useEffect, useRef, useState } from "react";

const moments = [
  {
    number: "01",
    label: "START OF THE MONTH",
    title: "Income arrives. The plan begins.",
    body: "Bring expected income and regular bills into one view, so the month starts with a clearer baseline.",
    amount: "LKR 320,000",
    caption: "Illustrative monthly income",
    tone: "steady",
  },
  {
    number: "02",
    label: "MID-MONTH",
    title: "Small expenses add up quietly.",
    body: "Recurring costs and day-to-day spending can change the picture. Seeing them together makes it easier to notice pressure before the final week.",
    amount: "LKR 184,500",
    caption: "Illustrative planned outgoings",
    tone: "watch",
  },
  {
    number: "03",
    label: "BEFORE MONTH-END",
    title: "Spot a shortfall while there is time to respond.",
    body: "A forward-looking view can highlight a possible gap early. A daily savings target gives the next step a practical shape.",
    amount: "LKR 1,250",
    caption: "Illustrative daily savings target",
    tone: "resolve",
  },
] as const;

export function CashflowStory() {
  const [active, setActive] = useState(0);
  const stepRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!current) return;
        const index = stepRefs.current.indexOf(current.target as HTMLElement);
        if (index >= 0) setActive(index);
      },
      { rootMargin: "-30% 0px -45% 0px", threshold: [0.15, 0.35, 0.6] },
    );
    stepRefs.current.forEach((step) => step && observer.observe(step));
    return () => observer.disconnect();
  }, []);

  const progress = (active / (moments.length - 1)) * 100;

  return (
    <div className="cashflow-story" role="group" aria-label="Illustrative month-end cashflow story">
      <div className="cashflow-story-rail" aria-hidden="true">
        <span className="eyebrow">A MONTH IN VIEW</span>
        <div className="cashflow-rail-track">
          <svg viewBox="0 0 24 240" preserveAspectRatio="none">
            <path className="cashflow-rail-base" d="M12 4 V236" pathLength="100" />
            <path className="cashflow-rail-progress" d="M12 4 V236" pathLength="100" style={{ strokeDashoffset: 100 - progress }} />
          </svg>
          {moments.map((moment, index) => (
            <span
              className={`cashflow-rail-dot${active >= index ? " is-active" : ""}`}
              key={moment.number}
              style={{ top: `${(index / (moments.length - 1)) * 100}%` }}
            />
          ))}
        </div>
        <strong>{moments[active].label}</strong>
        <small>{active === 0 ? "Build the baseline" : active === 1 ? "Notice the change" : "Choose the next step"}</small>
      </div>

      <div className="cashflow-story-steps">
        {moments.map((moment, index) => (
          <article
            className={`cashflow-story-step tone-${moment.tone}${active === index ? " is-active" : ""}`}
            key={moment.number}
            ref={(element) => { stepRefs.current[index] = element; }}
            data-active={active === index ? "true" : "false"}
          >
            <div className="cashflow-step-top">
              <span>{moment.number} / {moment.label}</span>
              <span className="cashflow-step-status">{index === 2 ? "NEXT STEP" : "MONTHLY VIEW"}</span>
            </div>
            <h3>{moment.title}</h3>
            <p>{moment.body}</p>
            <div className="cashflow-step-amount">
              <strong>{moment.amount}</strong>
              <small>{moment.caption}</small>
            </div>
          </article>
        ))}
      </div>
      <p className="cashflow-story-disclaimer">Illustrative scenario and sample figures only. This is not a live account, financial advice or a guaranteed forecast.</p>
    </div>
  );
}
