import { useState } from "react";

const split = [["Stay", 0.35, "bg-pine"], ["Transport", 0.3, "bg-sea"], ["Food", 0.2, "bg-sun"], ["Experiences", 0.15, "bg-ink/40"]] as const;

export default function BudgetPlanner() {
  const [budget, setBudget] = useState(800);
  return (
    <div className="rounded-2xl bg-white p-6 text-ink shadow-2xl">
      <label htmlFor="budget" className="font-semibold">Your trip budget</label>
      <output className="block font-display text-5xl font-bold">${budget.toLocaleString()}</output>
      <input id="budget" type="range" min={200} max={5000} step={50} value={budget} onChange={(e) => setBudget(+e.target.value)} className="my-4 w-full accent-sea" />
      <div className="flex h-3 overflow-hidden rounded-full" aria-hidden>{split.map(([n, p, c]) => <span key={n} className={c} style={{ width: `${p * 100}%` }} />)}</div>
      <ul className="mt-4 border-t-2 border-dashed border-mist pt-3">{split.map(([n, p, c]) => <li key={n} className="flex items-center gap-2 py-1"><span className={`h-3 w-3 rounded-full ${c}`} />{n}<span className="ml-auto font-semibold">${Math.round(budget * p).toLocaleString()}</span></li>)}</ul>
      <p className="mt-3 text-sm text-ink/60">An example split to show the idea. Not a price quote.</p>
    </div>
  );
}
