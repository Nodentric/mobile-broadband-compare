import { useMemo, useState } from "react";
import {
  PLANS,
  INDICATIVE,
  OPERATORS,
  CATEGORIES,
  LAST_CHECKED,
  monthlyCost,
  perGB,
  fmtRs,
} from "./data/plans.js";

const USE_CASES = [
  { id: "social", label: "Social only", blurb: "Facebook, WhatsApp, TikTok, Instagram" },
  { id: "youtube", label: "YouTube / streaming", blurb: "Video at SD quality is often enough" },
  { id: "work", label: "Work from home", blurb: "Video calls, email, cloud — needs real anytime data" },
  { id: "gaming", label: "Gaming", blurb: "Low latency matters more than GB; fibre wins" },
  { id: "night", label: "Night use", blurb: "Big downloads after midnight" },
];

function statusLabel(p) {
  if (p.status === "verified") return null;
  if (p.status === "reported") return "Reported — verify";
  return "Indicative";
}

function PlanCard({ plan, cheapest }) {
  const per = perGB(plan);
  const monthly = monthlyCost(plan);
  return (
    <article className={cheapest ? "plan cheapest" : "plan"}>
      <div>
        <div className="plan-head">
          <span className="plan-op">{plan.operator}</span>
          <h3 className="plan-name">{plan.name}</h3>
          {cheapest && <span className="badge">Cheapest</span>}
          {statusLabel(plan) && (
            <span className="badge reported">{statusLabel(plan)}</span>
          )}
        </div>
        <p className="plan-data tnum">{plan.dataLabel}</p>
        {plan.speedDown && (
          <p className="speed tnum">
            {plan.speedDown} Mbps down
            {plan.speedUp ? ` / ${plan.speedUp} Mbps up` : ""}
          </p>
        )}
        {plan.bestFor && <p className="bestfor">Best for: {plan.bestFor}</p>}
        <p className="plan-extras">{plan.extras}</p>
        <p className="plan-meta">
          <span>{plan.type} · {plan.validityLabel}</span>
          {plan.ussd && <span>Activate: {plan.ussd}</span>}
          {plan.trc && <span>{plan.trc}</span>}
          <a href={plan.sourceUrl} target="_blank" rel="noreferrer">
            Source: {plan.source}
          </a>
        </p>
      </div>
      <div className="plan-price tnum">
        <span className="amount">{fmtRs(plan.price)}</span>
        {plan.priceExTax && (
          <span className="ex">ex-tax {fmtRs(plan.priceExTax)} · incl. tax at 23.5%</span>
        )}
        {per !== null && <span className="per">{fmtRs(per)} / GB</span>}
        {monthly !== plan.price && (
          <span className="per">{fmtRs(monthly)} / month</span>
        )}
        <span className="valid">{plan.validityLabel}</span>
      </div>
    </article>
  );
}

export default function App() {
  const [tab, setTab] = useState("mobile");
  const [gb, setGb] = useState(30);
  const [budget, setBudget] = useState(2000);
  const [useCase, setUseCase] = useState("work");
  const [operators, setOperators] = useState([]);
  const [typeFilter, setTypeFilter] = useState("all");
  const [tagFilter, setTagFilter] = useState("all");
  const [sort, setSort] = useState("perGB");

  const category = CATEGORIES.find((c) => c.id === tab);

  // Calculator: plans that can cover the requested GB in a month.
  const calcPicks = useMemo(() => {
    const tag = useCase === "social" ? "social" : useCase === "youtube" ? "youtube" : useCase === "night" ? "night" : null;
    const candidates = PLANS.filter((p) => {
      if (p.category === "fibre") return false;
      if (tag && !(p.tags || []).includes(tag) && p.dataGB === null && !p.dataLabel.toLowerCase().includes("unlimited")) {
        // social/youtube/night: prefer plans with that tag or unlimited social
        if (tag === "social" && !p.dataLabel.toLowerCase().includes("facebook")) return false;
        if (tag === "youtube" && !p.dataLabel.toLowerCase().includes("youtube")) return false;
      }
      if (p.dataGB === null) return useCase === "social" || useCase === "youtube" || useCase === "night";
      const monthlyGb = p.monthlyPrice ? p.dataGB : p.validityDays >= 30 ? p.dataGB : (p.dataGB * 30) / Math.max(p.validityDays, 1);
      return monthlyGb >= gb;
    }).filter((p) => monthlyCost(p) <= budget * 1.5);
    const sorted = [...candidates].sort((a, b) => monthlyCost(a) - monthlyCost(b));
    return sorted.slice(0, 3);
  }, [gb, budget, useCase]);

  const cheapestCalc = calcPicks[0] || null;

  const filtered = useMemo(() => {
    let list = PLANS.filter((p) => p.category === tab);
    if (operators.length) list = list.filter((p) => operators.includes(p.operator));
    if (typeFilter !== "all") list = list.filter((p) => p.type === typeFilter);
    if (tagFilter !== "all") {
      list = list.filter((p) => (p.tags || []).includes(tagFilter) || p.dataLabel.toLowerCase().includes(tagFilter));
    }
    const sorted = [...list];
    if (sort === "perGB") {
      sorted.sort((a, b) => {
        const pa = perGB(a);
        const pb = perGB(b);
        if (pa === null && pb === null) return a.price - b.price;
        if (pa === null) return 1;
        if (pb === null) return -1;
        return pa - pb;
      });
    } else if (sort === "price") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sort === "speed") {
      sorted.sort((a, b) => (b.speedDown || 0) - (a.speedDown || 0));
    }
    return sorted;
  }, [tab, operators, typeFilter, tagFilter, sort]);

  const cheapestId = useMemo(() => {
    const withGb = filtered.filter((p) => perGB(p) !== null);
    if (!withGb.length) return filtered[0]?.id;
    return withGb.reduce((best, p) => (perGB(p) < perGB(best) ? p : best)).id;
  }, [filtered]);

  const toggleOperator = (op) =>
    setOperators((prev) => (prev.includes(op) ? prev.filter((o) => o !== op) : [...prev, op]));

  const useCaseBlurb = USE_CASES.find((u) => u.id === useCase)?.blurb || "";

  return (
    <div className="page">
      <div className="wrap">
        <header>
          <h1>Mobile &amp; broadband, compared.</h1>
          <p>
            Sri Lankan data, bundle, fibre and home WiFi plans from Dialog,
            Mobitel, Hutch, Airtel and SLT. Prices as of {LAST_CHECKED}, with
            the source on every plan. Fibre prices are advertised ex-tax — we
            show the incl-tax bill too, at 23.5%.
          </p>
        </header>

        <section className="calc" aria-label="Data calculator">
          <h2>How much data do I need a month?</h2>
          <div className="calc-row">
            <div className="calc-field">
              <label htmlFor="gb">Data per month: {gb} GB</label>
              <input
                id="gb"
                type="range"
                min="1"
                max="300"
                step="1"
                value={gb}
                onChange={(e) => setGb(Number(e.target.value))}
              />
              <div className="calc-value tnum">
                1 GB — light browsing · 30 GB — social + some video · 100 GB+ — streaming, work, family
              </div>
            </div>
            <div className="calc-field">
              <label htmlFor="budget">Monthly budget (Rs)</label>
              <input
                id="budget"
                type="number"
                min="0"
                step="100"
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value) || 0)}
              />
              <div className="calc-value">We show the cheapest that fits, and the next best if it is close.</div>
            </div>
          </div>
          <div className="chips" role="group" aria-label="Use case">
            {USE_CASES.map((u) => (
              <button
                key={u.id}
                type="button"
                className="chip"
                aria-pressed={useCase === u.id}
                onClick={() => setUseCase(u.id)}
              >
                {u.label}
              </button>
            ))}
          </div>
          <div className="calc-result">
            <h3>Cheapest for {gb} GB a month · {USE_CASES.find((u) => u.id === useCase)?.label}</h3>
            {cheapestCalc ? (
              <>
                <div className="pick tnum">
                  <span className="pick-name">{cheapestCalc.operator} — {cheapestCalc.name}</span>
                  <span className="pick-price">{fmtRs(monthlyCost(cheapestCalc))} / month</span>
                  {perGB(cheapestCalc) !== null && (
                    <span className="muted small">{fmtRs(perGB(cheapestCalc))} / GB</span>
                  )}
                </div>
                <p>
                  {useCaseBlurb}. {cheapestCalc.dataLabel}, {cheapestCalc.validityLabel.toLowerCase()}.
                  {monthlyCost(cheapestCalc) > budget && (
                    <> This is <strong>{fmtRs(monthlyCost(cheapestCalc) - budget)} over your budget</strong> — the cheapest plan that actually covers {gb} GB. </>
                  )}
                  {calcPicks[1] && (
                    <> Next: {calcPicks[1].operator} {calcPicks[1].name}, {fmtRs(monthlyCost(calcPicks[1]))} / month. </>
                  )}
                  {calcPicks[2] && (
                    <> Also: {calcPicks[2].operator} {calcPicks[2].name}, {fmtRs(monthlyCost(calcPicks[2]))} / month.</>
                  )}
                  {useCase === "gaming" && " For gaming, fibre usually beats mobile on latency even at a similar price — see the Home Fibre tab."}
                  {gb >= 100 && " At 100 GB or more a month, check Home Fibre unlimited — it is often cheaper per GB than mobile data."}
                </p>
              </>
            ) : (
              <p>No plan in the list covers {gb} GB a month within a reasonable budget. Try Home Fibre unlimited, or lower the GB.</p>
            )}
          </div>
        </section>

        <nav className="tabs" aria-label="Plan categories">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              className="tab"
              role="tab"
              aria-selected={tab === c.id}
              onClick={() => setTab(c.id)}
            >
              {c.label}
            </button>
          ))}
        </nav>
        <p className="tab-note">{category.note}</p>

        <div className="filters">
          {OPERATORS.map((op) => (
            <button
              key={op}
              type="button"
              className="chip"
              aria-pressed={operators.includes(op)}
              onClick={() => toggleOperator(op)}
            >
              {op}
            </button>
          ))}
          <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} aria-label="Prepaid or postpaid">
            <option value="all">Prepaid + postpaid</option>
            <option value="Prepaid">Prepaid only</option>
            <option value="Postpaid">Postpaid only</option>
          </select>
          <select value={tagFilter} onChange={(e) => setTagFilter(e.target.value)} aria-label="Plan type">
            <option value="all">All types</option>
            <option value="social">Social</option>
            <option value="youtube">YouTube</option>
            <option value="night">Night</option>
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort plans">
            <option value="perGB">Sort: Rs / GB</option>
            <option value="price">Sort: total price</option>
            <option value="speed">Sort: speed</option>
          </select>
          <span className="count tnum">{filtered.length} plans</span>
        </div>

        <section className="list" aria-label="Plans">
          {filtered.length === 0 ? (
            <div className="empty">
              <h2>No plans match those filters.</h2>
              <p>Try clearing an operator or a type filter.</p>
            </div>
          ) : (
            filtered.map((p) => (
              <PlanCard key={p.id} plan={p} cheapest={p.id === cheapestId} />
            ))
          )}
        </section>

        {tab === "mobile" && (
          <>
            <div className="note-card">
              <h3>Airtel is now Dialog</h3>
              <p>
                Dialog bought Airtel Lanka in June 2024 and merged it on 30 Aug 2024.
                The Airtel brand is still sold, and its packs mirror Dialog Ultra
                (TRC/D/PRO/25/07). There is no separate Airtel network to compare —
                coverage is now Dialog&apos;s. See the Bundles tab for Airtel packs.
              </p>
            </div>
            {INDICATIVE.filter((i) => i.operator !== "Airtel").map((i) => (
              <div className="note-card" key={i.title}>
                <h3>{i.title} — indicative only</h3>
                <p>{i.text} <a href={i.sourceUrl} target="_blank" rel="noreferrer">Check the operator site</a>.</p>
              </div>
            ))}
          </>
        )}

        {tab === "fibre" && (
          <div className="note-card">
            <h3>About the fibre bill</h3>
            <p>
              SLT and Dialog advertise fibre ex-tax. The incl-tax price shown is
              ex-tax × 1.235 (23.5% tax). Some SLT bills also show a Rs 430 monthly
              fibre line / voice fee — check your own bill. Dialog Fibre has a
              Rs 12,500 connection fee incl. tax and a 1-year commitment for new
              connections. Speeds are best-effort maximums, not guaranteed.
            </p>
          </div>
        )}

        <p className="footnote">
          Prices as of {LAST_CHECKED}. Every plan lists its source — a TRC
          approved tariff or the operator&apos;s own site. Plans marked
          “Reported — verify” were not confirmed against the operator site;
          confirm the price, validity and FUP on the operator&apos;s site or app
          before you buy, and check whether a plan is prepaid-only. “Unlimited”
          plans have a fair-use policy: speeds drop after the FUP threshold
          shown. This is a comparison, not financial advice. Update prices in{" "}
          <code>src/data/plans.js</code>.
        </p>
      </div>
    </div>
  );
}
