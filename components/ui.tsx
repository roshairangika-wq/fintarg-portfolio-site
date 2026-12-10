"use client";
import { useState } from "react";
import faqItems from "../content/faq.json";
export function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) { return <div className={`reveal ${className}`}>{children}</div>; }
export function FAQ() {
 const items = faqItems.map((item) => [item.question, item.answer] as const);
 const [active,setActive] = useState<number | null>(0);
 return <div className="faq-list">{items.map(([q,a],i)=><div className="faq-item" key={q}><button type="button" id={`faq-trigger-${i}`} aria-controls={`faq-answer-${i}`} onClick={()=>setActive(active===i?null:i)} aria-expanded={active===i}><span>{q}</span><span>{active===i?"−":"+"}</span></button><div id={`faq-answer-${i}`} role="region" aria-labelledby={`faq-trigger-${i}`} hidden={active!==i}><p>{a}</p></div></div>)}</div>;
}
export function Calculator() {
 const [income,setIncome]=useState(180000); const [spend,setSpend]=useState(145000); const [goal,setGoal]=useState(120000);
 const monthly=Math.max(0,income-spend); const months=monthly?Math.ceil(goal/monthly):null;
 return <div className="calculator"><div className="calc-fields">
  <label>Monthly income <strong>LKR {income.toLocaleString("en-LK")}</strong><input type="range" min="30000" max="600000" step="5000" value={income} onChange={e=>setIncome(+e.target.value)}/></label>
  <label>Monthly expenses <strong>LKR {spend.toLocaleString("en-LK")}</strong><input type="range" min="10000" max="550000" step="5000" value={spend} onChange={e=>setSpend(+e.target.value)}/></label>
  <label>Savings goal <strong>LKR {goal.toLocaleString("en-LK")}</strong><input type="range" min="10000" max="1000000" step="10000" value={goal} onChange={e=>setGoal(+e.target.value)}/></label>
 </div><div className="calc-result"><span className="eyebrow">ESTIMATED MONTHLY SURPLUS</span><strong>LKR {monthly.toLocaleString("en-LK")}</strong><p>{months ? `At this pace, your goal could take about ${months} month${months===1?"":"s"}.` : "Your current expenses meet or exceed income. Adjust the values to explore a savings plan."}</p><small>Illustrative estimate only. This calculator runs in your browser and does not save your inputs.</small></div></div>;
}