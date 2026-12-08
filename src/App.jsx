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

const OPERATOR_DOTS = {
  Dialog: "#FF4F40",
  Mobitel: "#1E5B97",
  Hutch: "#FCCA05",
  Airtel: "#EF8051",
  SLT: "#91D8BC",
};

const TAB_LABELS = {
  wifi: "Home WiFi",
};

function statusLabel(p) {
  if (p.status === "verified") return null;
  if (p.status === "reported") return "Reported — verify";
  return "Indicative";
}

function PlanCard({ plan, cheapest, index }) {
  const per = perGB(plan);
  const monthly = monthlyCost(plan);
  return (
    <article className={cheapest ? "plan cheapest" : "plan"} id={`plan-${plan.id}`}>
      <span className="plan-num" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
      <div>
        <div className="plan-head">
          <span
            className="op-dot"
            aria-hidden="true"
            style={{ background: OPERATOR_DOTS[plan.operator] || "#91D8BC" }}
          />
          <span className="plan-op">{plan.operator}</span>
          <h3 className="plan-name">{plan.name}</h3>
          {cheapest && <span className="badge">Lowest Rs / GB</span>}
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
        {plan.bestFor && (
          <p className="bestfor">
            <strong>Best for:</strong> {plan.bestFor}
          </p>
        )}
        <p className="plan-extras">{plan.extras}</p>
        <p className="plan-meta">
          <span>{plan.type} · {plan.validityLabel}</span>
          {plan.ussd && <span>Activate: {plan.ussd}</span>}
        </p>
        <p className="plan-source">
          <a href={plan.sourceUrl} target="_blank" rel="noreferrer">
            Source: {plan.source}
            {plan.trc ? ` — ${plan.trc}` : ""}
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

  // Operator counts in the current tab, shown on the filter chips.
  const operatorCounts = useMemo(() => {
    const counts = {};
    for (const p of PLANS) {
      if (p.category !== tab) continue;
      counts[p.operator] = (counts[p.operator] || 0) + 1;
    }
    return counts;
  }, [tab]);

  const tabCounts = useMemo(() => {
    const counts = {};
    for (const p of PLANS) counts[p.category] = (counts[p.category] || 0) + 1;
    return counts;
  }, []);

  const hasActiveFilters =
    operators.length > 0 || typeFilter !== "all" || tagFilter !== "all" || sort !== "perGB";

  const clearFilters = () => {
    setOperators([]);
    setTypeFilter("all");
    setTagFilter("all");
    setSort("perGB");
  };

  const toggleOperator = (op) =>
    setOperators((prev) => (prev.includes(op) ? prev.filter((o) => o !== op) : [...prev, op]));

  const useCaseBlurb = USE_CASES.find((u) => u.id === useCase)?.blurb || "";
  const selectedUseCase = USE_CASES.find((u) => u.id === useCase);

  const onTabKeyDown = (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const idx = CATEGORIES.findIndex((c) => c.id === tab);
    const next =
      e.key === "ArrowRight"
        ? CATEGORIES[(idx + 1) % CATEGORIES.length]
        : CATEGORIES[(idx - 1 + CATEGORIES.length) % CATEGORIES.length];
    setTab(next.id);
    document.getElementById(`tab-${next.id}`)?.focus();
  };

  return (
    <div className={`page tab-${tab}`}>
      <div className="wrap">
        <header>
          <p className="kicker">Sri Lanka · Dialog · Mobitel · Hutch · Airtel · SLT</p>
          <h1>Mobile &amp; broadband, <em>compared.</em></h1>
          <p className="intro">
            Mobile data, bundles, fibre and home WiFi plans, ranked by what
            they actually cost per GB.
          </p>
          <p className="checked">
            Prices as of {LAST_CHECKED} · Sources: TRC approved tariffs and
            the operators&apos; own sites · Fibre prices are advertised
            ex-tax — the incl-tax bill at 23.5% is shown too.
          </p>
        </header>

        <section className="calc" id="calculator" aria-label="Data calculator">
          <h2>How much data do <em>you</em> need a month?</h2>
          <div className="calc-row">
            <div className="calc-field">
              <label htmlFor="gb">
                Data per month <output htmlFor="gb" className="tnum">{gb} GB</output>
              </label>
              <input
                id="gb"
                type="range"
                min="1"
                max="300"
                step="1"
                value={gb}
                aria-valuetext={`${gb} GB per month`}
                onChange={(e) => setGb(Number(e.target.value))}
              />
              <div className="scale tnum" aria-hidden="true">
                <span>1 GB</span>
                <span>100 GB</span>
                <span>300 GB</span>
              </div>
              <div className="calc-value">
                1 GB — light browsing · 30 GB — social + some video · 100 GB+ — streaming, work, family
              </div>
            </div>
            <div className="calc-field">
              <label htmlFor="budget">Monthly budget</label>
              <div className="money-input">
                <span aria-hidden="true">Rs</span>
                <input
                  id="budget"
                  type="number"
                  min="0"
                  step="100"
                  value={budget}
                  onChange={(e) => setBudget(Number(e.target.value) || 0)}
                />
              </div>
              <div className="calc-value">
                A soft budget — we also show the next best if it is a bit over.
              </div>
            </div>
          </div>
          <div className="use-cases" role="group" aria-label="What is the data for?">
            <span className="group-label" id="usecase-label">What is it for?</span>
            <div className="segmented" aria-labelledby="usecase-label">
              {USE_CASES.map((u) => (
                <button
                  key={u.id}
                  type="button"
                  className="seg"
                  aria-pressed={useCase === u.id}
                  onClick={() => setUseCase(u.id)}
                >
                  {u.label}
                </button>
              ))}
            </div>
            <p className="usecase-blurb">{selectedUseCase?.label}: {useCaseBlurb}</p>
          </div>
          <div className="calc-result">
            <h3>Cheapest for {gb} GB a month · <em>{selectedUseCase?.label}</em></h3>
            {cheapestCalc ? (
              <>
                <ol className="picks">
                  {calcPicks.map((p, i) => (
                    <li key={p.id} className="pick tnum">
                      <span className="pick-rank" aria-hidden="true">{i + 1}</span>
                      <span className="pick-body">
                        <span className="pick-name">{p.operator} — {p.name}</span>
                        <span className="pick-detail">
                          {p.dataLabel}, {p.validityLabel.toLowerCase()}
                          {p.extras ? ` · ${p.extras}` : ""}
                        </span>
                      </span>
                      <span className="pick-price">
                        <span className="pick-amount">{fmtRs(p.price)} upfront</span>
                        {monthlyCost(p) !== p.price && (
                          <span className="pick-monthly">{fmtRs(monthlyCost(p))} / month</span>
                        )}
                        {perGB(p) !== null && (
                          <span className="muted small">{fmtRs(perGB(p))} / GB</span>
                        )}
                      </span>
                      <button
                        type="button"
                        className="pick-link"
                        onClick={() => {
                          setTab(p.category);
                          setTimeout(() => {
                            document
                              .getElementById(`plan-${p.id}`)
                              ?.scrollIntoView?.({ behavior: "smooth", block: "start" });
                          }, 60);
                        }}
                      >
                        View in list ↓
                      </button>
                    </li>
                  ))}
                </ol>
                <p className="calc-note">
                  {useCaseBlurb}.{" "}
                  {monthlyCost(cheapestCalc) > budget && (
                    <>The cheapest plan that covers {gb} GB is{" "}
                      <strong>{fmtRs(monthlyCost(cheapestCalc) - budget)} over your budget</strong>.{" "}
                    </>
                  )}
                  {useCase === "gaming" && "For gaming, fibre usually beats mobile on latency even at a similar price — see the Home Fibre tab. "}
                  {gb >= 100 && "At 100 GB or more a month, check Home Fibre unlimited — it is often cheaper per GB than mobile data. "}
                  Prices are the full amount you pay; a “per month” figure is the upfront price spread over the validity.
                </p>
              </>
            ) : (
              <p>No plan in the list covers {gb} GB a month within a reasonable budget. Try Home Fibre unlimited, or lower the GB.</p>
            )}
          </div>
        </section>

        <nav className="tabs" role="tablist" aria-label="Plan categories" onKeyDown={onTabKeyDown}>
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              id={`tab-${c.id}`}
              className="tab"
              role="tab"
              aria-selected={tab === c.id}
              aria-controls="plans-panel"
              onClick={() => setTab(c.id)}
            >
              {TAB_LABELS[c.id] || c.label}
              <span className="tab-count tnum">{tabCounts[c.id] || 0}</span>
            </button>
          ))}
        </nav>
        <p className="tab-note">{category.note}</p>

        <div className="filters" aria-label="Filter plans">
          <span className="group-label" id="operator-label">Operator</span>
          <div className="filter-chips" role="group" aria-labelledby="operator-label">
            {OPERATORS.map((op) => (
              <button
                key={op}
                type="button"
                className="filter-chip"
                aria-pressed={operators.includes(op)}
                onClick={() => toggleOperator(op)}
              >
                {op} <span className="tnum">{operatorCounts[op] || 0}</span>
              </button>
            ))}
          </div>
          <div className="filter-fields">
            <label className="field-label">
              <span>Prepaid / postpaid</span>
              <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
                <option value="all">Prepaid + postpaid</option>
                <option value="Prepaid">Prepaid only</option>
                <option value="Postpaid">Postpaid only</option>
              </select>
            </label>
            <label className="field-label">
              <span>Plan type</span>
              <select value={tagFilter} onChange={(e) => setTagFilter(e.target.value)}>
                <option value="all">All types</option>
                <option value="social">Social</option>
                <option value="youtube">YouTube</option>
                <option value="night">Night</option>
              </select>
            </label>
            <label className="field-label">
              <span>Sort by</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="perGB">Rs / GB, lowest first</option>
                <option value="price">Total price, lowest first</option>
                <option value="speed">Speed, fastest first</option>
              </select>
            </label>
            {hasActiveFilters && (
              <button type="button" className="clear" onClick={clearFilters}>
                Clear filters
              </button>
            )}
          </div>
        </div>
        <p className="list-head tnum">
          {filtered.length} plans · Sorted by{" "}
          {sort === "perGB" ? "Rs / GB" : sort === "price" ? "total price" : "speed"} ·{" "}
          “Lowest Rs / GB” marks the cheapest plan per GB in this list, not necessarily the cheapest monthly bill.
        </p>

        <section className="list" id="plans-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} aria-label="Plans">
          {filtered.length === 0 ? (
            <div className="empty">
              <h2>No plans match those filters.</h2>
              <p>Try clearing an operator or a type filter.</p>
              <button type="button" className="clear" onClick={clearFilters}>
                Clear all filters
              </button>
            </div>
          ) : (
            filtered.map((p, i) => (
              <PlanCard key={p.id} plan={p} cheapest={p.id === cheapestId} index={i} />
            ))
          )}
        </section>

        {tab === "mobile" && (
          <>
            <aside className="note">
              <h3>Airtel is now Dialog</h3>
              <p>
                Dialog bought Airtel Lanka in June 2024 and merged it on 30 Aug 2024.
                The Airtel brand is still sold, and its packs mirror Dialog Ultra
                (TRC/D/PRO/25/07). There is no separate Airtel network to compare —
                coverage is now Dialog&apos;s. See the Bundles tab for Airtel packs.
              </p>
            </aside>
            {INDICATIVE.filter((i) => i.operator !== "Airtel").map((i) => (
              <aside className="note" key={i.title}>
                <h3>{i.title} — indicative only</h3>
                <p>{i.text} <a href={i.sourceUrl} target="_blank" rel="noreferrer">Check the operator site</a>.</p>
              </aside>
            ))}
          </>
        )}

        {tab === "fibre" && (
          <aside className="note">
            <h3>About the fibre bill</h3>
            <p>
              SLT and Dialog advertise fibre ex-tax. The incl-tax price shown is
              ex-tax × 1.235 (23.5% tax). Some SLT bills also show a Rs 430 monthly
              fibre line / voice fee — check your own bill. Dialog Fibre has a
              Rs 12,500 connection fee incl. tax and a 1-year commitment for new
              connections. Speeds are best-effort maximums, not guaranteed.
            </p>
          </aside>
        )}

        <p className="back-top">
          <a href="#calculator">Back to the calculator ↑</a>
        </p>

        <p className="footnote">
          Prices as of {LAST_CHECKED}. Every plan lists its source — a TRC
          approved tariff or the operator&apos;s own site. Plans marked
          “Reported — verify” were not confirmed against the operator site;
          confirm the price, validity and FUP on the operator&apos;s site or app
          before you buy, and check whether a plan is prepaid-only. “Unlimited”
          plans have a fair-use policy: speeds drop after the FUP threshold
          shown. This is a comparison, not financial advice.
        </p>
      </div>
    </div>
  );
}
