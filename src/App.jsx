import { useEffect, useMemo, useState } from "react";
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
  { id: "work", label: "Work from home", blurb: "Video calls, email, cloud: needs real anytime data" },
  { id: "gaming", label: "Gaming", blurb: "Low latency matters more than GB; fibre wins" },
  { id: "night", label: "Night use", blurb: "Big downloads after midnight" },
];

const TAB_LABELS = {
  wifi: "Home WiFi",
};

// Operator logos, downloaded locally into public/logos/ (never hotlinked).
// Dialog: Wikimedia Commons "Dialog Axiata logo.svg" (current, dialog.lk).
// Mobitel: Wikimedia Commons "SLTMobitel Logo.svg" — Mobitel's standalone
//   brand ended in 2021; its current identity is the unified SLT-Mobitel mark.
// Airtel: Wikimedia Commons "Bharti Airtel Logo.svg" (2010–present mark).
// Hutch and SLT have no clean current SVG on Commons (Hutch's Commons SVG is
//   "until 2018"; its current mark is the 2019 PNG, which the UTF-8-only
//   snapshot push cannot carry; the pre-2020 SLT logo is outdated), so they
//   fall back to a text wordmark in the brand colour — never a wrong logo.
const OPERATOR_LOGOS = {
  Dialog: "/logos/dialog.svg",
  Mobitel: "/logos/sltmobitel.svg",
  Airtel: "/logos/airtel.svg",
};
const OPERATOR_WORDMARK_CLASS = {
  Hutch: "wordmark-hutch",
  SLT: "wordmark-slt",
};

// Site logo — hand-drawn inline SVG, not a raster image. Three ascending
// bars (light tint, mid, full indigo) with a dot above the tallest bar,
// suggesting data / signal rising. Text colour uses the CSS variables so
// it stays readable in dark mode. The standalone file version is
// public/logo.svg; this inline version is the live header logo.
function SiteLogo() {
  return (
    <a className="site-logo" href="/" aria-label="Sri Lanka Data Plans, home">
      <svg className="site-logo-mark" viewBox="0 0 40 40" width="40" height="40" aria-hidden="true">
        <circle cx="32" cy="5" r="3.5" fill="var(--accent)" />
        <rect x="4" y="26" width="8" height="10" rx="2" fill="var(--accent)" opacity="0.35" />
        <rect x="16" y="20" width="8" height="16" rx="2" fill="var(--accent)" opacity="0.65" />
        <rect x="28" y="12" width="8" height="24" rx="2" fill="var(--accent)" />
      </svg>
      <span className="site-logo-word">
        <span className="site-logo-word-a">Sri Lanka</span>{" "}
        <span className="site-logo-word-b">Data Plans</span>
      </span>
    </a>
  );
}

function OperatorMark({ operator, size = "row" }) {
  const logo = OPERATOR_LOGOS[operator];
  const wordmarkClass = OPERATOR_WORDMARK_CLASS[operator];
  if (logo) {
    return (
      <img
        src={logo}
        alt={`${operator} logo`}
        className={size === "strip" ? "strip-logo" : "op-logo"}
        loading="lazy"
      />
    );
  }
  return <span className={`op-wordmark ${wordmarkClass || ""}`}>{operator === "Hutch" ? "HUTCH" : operator}</span>;
}

// Currency: prices are stored in LKR. The viewer can show Rs only, USD
// only, or both; USD figures are always approximate, converted at the live
// USD/LKR rate below. Fallback rate 333 LKR per USD, dated 9 Dec 2026,
// used when the rate fetch fails. Choice persists in localStorage.
const CURRENCY_KEY = "sldp-currency";
const CURRENCY_MODES = ["rs", "usd", "both"];
const FALLBACK_RATE = 333;
const FALLBACK_RATE_DATE = "9 Dec 2026";
const RATE_API = "https://open.er-api.com/v6/latest/USD";

function fmtUsd(lkr, rate) {
  return `$${(lkr / rate).toFixed(2)}`;
}

function formatRateDate(value) {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return FALLBACK_RATE_DATE;
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

// Renders one LKR amount in the chosen currency mode.
// Rs: "Rs 1,590". USD: "about $4.77" with the Rs figure smaller beside it,
// so the rupee price is never hidden. Rs + USD: "Rs 1,590 (about $4.77)".
// `suffix` (e.g. "/ GB") goes after the whole figure in every mode.
function Price({ lkr, fx, mainClass, suffix, inline }) {
  const usd = fmtUsd(lkr, fx.rate);
  const rs = fmtRs(lkr);
  const suf = suffix ? ` ${suffix}` : "";
  if (fx.mode === "usd") {
    return (
      <>
        <span className={mainClass}>
          about {usd}
          {suf}
        </span>
        {!inline && <span className="price-sub">{rs}{suf}</span>}
        {inline && (
          <>
            {" "}
            <span className="price-sub-inline">{rs}{suf}</span>
          </>
        )}
      </>
    );
  }
  if (fx.mode === "both") {
    return (
      <span className={mainClass}>
        {rs} <span className="price-note">(about {usd})</span>
        {suf}
      </span>
    );
  }
  return (
    <span className={mainClass}>
      {rs}
      {suf}
    </span>
  );
}

// Plain-text version of Price for the WhatsApp share link.
function sharePrice(lkr, fx) {
  if (fx.mode === "usd") return `about ${fmtUsd(lkr, fx.rate)} (${fmtRs(lkr)})`;
  if (fx.mode === "both") return `${fmtRs(lkr)} (about ${fmtUsd(lkr, fx.rate)})`;
  return fmtRs(lkr);
}

function statusLabel(p) {
  if (p.status === "verified") return null;
  if (p.status === "reported") return "Reported: verify";
  return "Indicative";
}

function PlanCard({ plan, cheapest, fx, perGbUnit }) {
  const per = perGB(plan);
  const monthly = monthlyCost(plan);
  const status = statusLabel(plan);
  return (
    <article className={cheapest ? "plan cheapest" : "plan"} id={`plan-${plan.id}`}>
      <div className="plan-op-col">
        <OperatorMark operator={plan.operator} />
        <span className="plan-op">{plan.operator}</span>
      </div>
      <div className="plan-main">
        <div className="plan-head">
          <h3 className="plan-name">{plan.name}</h3>
          {cheapest && <span className="lowest">Lowest {perGbUnit}</span>}
        </div>
        <p className="plan-data tnum">{plan.dataLabel}</p>
        <details className="plan-details">
          <summary>Details</summary>
          <div className="plan-details-body">
            {status && <p className="plan-status">{status}</p>}
            {plan.bestFor && (
              <p className="bestfor">
                <strong>Best for:</strong> {plan.bestFor}
              </p>
            )}
            {plan.extras && <p className="plan-extras">{plan.extras}</p>}
            {plan.ussd && (
              <p className="plan-meta">
                <span>Activate: {plan.ussd}</span>
              </p>
            )}
            {plan.priceExTax && (
              <p className="plan-meta">
                ex-tax <Price lkr={plan.priceExTax} fx={fx} inline /> · incl. tax at 23.5%
              </p>
            )}
            {monthly !== plan.price && (
              <p className="plan-meta">
                <Price lkr={monthly} fx={fx} inline suffix="/ month" />
              </p>
            )}
            <p className="plan-source">
              <a href={plan.sourceUrl} target="_blank" rel="noreferrer">
                Source: {plan.source}
                {plan.trc ? `, ${plan.trc}` : ""}
              </a>
            </p>
          </div>
        </details>
      </div>
      <div className="plan-meta-col">
        {plan.speedDown && (
          <p className="speed tnum">
            {plan.speedDown} Mbps down
            {plan.speedUp ? ` / ${plan.speedUp} Mbps up` : ""}
          </p>
        )}
        <p className="plan-meta">{plan.type} · {plan.validityLabel}</p>
      </div>
      <div className="plan-price tnum">
        <Price lkr={plan.price} fx={fx} mainClass="amount" />
        {per !== null && (
          <Price lkr={per} fx={fx} mainClass="per" suffix="/ GB" />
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
  // Dark mode: manual toggle, persisted in localStorage, defaulting to the
  // system preference on first visit. The inline script in index.html sets
  // data-theme on <html> before React renders, so there is no light flash.
  const [theme, setTheme] = useState(
    () =>
      (typeof document !== "undefined" &&
        document.documentElement.getAttribute("data-theme")) ||
      "light"
  );
  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("sldp-theme", next);
    } catch {
      /* storage unavailable — theme still applies for this visit */
    }
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", next === "dark" ? "#0f1115" : "#ffffff");
  };
  // Currency: Rs, USD, or both, persisted in localStorage. Default Rs.
  const [currency, setCurrencyState] = useState(() => {
    try {
      const saved = localStorage.getItem(CURRENCY_KEY);
      return CURRENCY_MODES.includes(saved) ? saved : "rs";
    } catch {
      return "rs";
    }
  });
  const setCurrency = (value) => {
    if (!CURRENCY_MODES.includes(value)) return;
    setCurrencyState(value);
    try {
      localStorage.setItem(CURRENCY_KEY, value);
    } catch {
      /* storage unavailable, choice still applies for this visit */
    }
  };
  // USD/LKR rate: live from open.er-api.com (no key), falling back to
  // 333 LKR per USD, dated 9 Dec 2026, when the fetch fails.
  const [fxRate, setFxRate] = useState({
    rate: FALLBACK_RATE,
    date: FALLBACK_RATE_DATE,
    live: false,
  });
  useEffect(() => {
    let cancelled = false;
    fetch(RATE_API)
      .then((r) => r.json())
      .then((d) => {
        const rate = d?.rates?.LKR;
        if (!cancelled && typeof rate === "number" && rate > 0) {
          setFxRate({
            rate,
            date: formatRateDate(d.time_last_update_utc),
            live: true,
          });
        }
      })
      .catch(() => {
        /* keep the fallback rate */
      });
    return () => {
      cancelled = true;
    };
  }, []);
  const fx = { mode: currency, rate: fxRate.rate };
  const perGbUnit = currency === "usd" ? "$ / GB" : "Rs / GB";
  const rateText = `Rate: 1 USD = ${
    Number.isInteger(fxRate.rate) ? fxRate.rate : fxRate.rate.toFixed(2)
  } LKR (${fxRate.live ? `live rate, ${fxRate.date}` : fxRate.date})`;
  const [operators, setOperators] = useState([]);
  const [typeFilter, setTypeFilter] = useState("all");
  const [tagFilter, setTagFilter] = useState("all");
  const [sort, setSort] = useState("perGB");
  // Show-more: first 10 plans, then 10 at a time. No numbered pagination —
  // with 14–24 plans per tab, pages would split the comparison and hide the
  // footer. Resets whenever the list changes (see goToTab / filter handlers).
  const [visibleCount, setVisibleCount] = useState(10);

  const goToTab = (id, reset = true) => {
    setTab(id);
    if (reset) setVisibleCount(10);
  };

  const applyFilters = (list, cat) => {
    let out = list.filter((p) => p.category === cat);
    if (operators.length) out = out.filter((p) => operators.includes(p.operator));
    if (typeFilter !== "all") out = out.filter((p) => p.type === typeFilter);
    if (tagFilter !== "all") {
      out = out.filter((p) => (p.tags || []).includes(tagFilter) || p.dataLabel.toLowerCase().includes(tagFilter));
    }
    const sorted = [...out];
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
  };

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
    return sorted.slice(0, 2);
  }, [gb, budget, useCase]);

  const cheapestCalc = calcPicks[0] || null;

  const filtered = useMemo(
    () => applyFilters(PLANS, tab),
    [tab, operators, typeFilter, tagFilter, sort]
  );

  const visiblePlans = filtered.slice(0, visibleCount);
  const remaining = filtered.length - visibleCount;

  const cheapestId = useMemo(() => {
    const withGb = filtered.filter((p) => perGB(p) !== null);
    if (!withGb.length) return filtered[0]?.id;
    return withGb.reduce((best, p) => (perGB(p) < perGB(best) ? p : best)).id;
  }, [filtered]);

  // Operator counts in the current tab, shown on the filter toggles.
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
    setVisibleCount(10);
  };

  const toggleOperator = (op) => {
    setOperators((prev) => (prev.includes(op) ? prev.filter((o) => o !== op) : [...prev, op]));
    setVisibleCount(10);
  };

  const changeSort = (value) => {
    setSort(value);
    setVisibleCount(10);
  };
  const changeTypeFilter = (value) => {
    setTypeFilter(value);
    setVisibleCount(10);
  };
  const changeTagFilter = (value) => {
    setTagFilter(value);
    setVisibleCount(10);
  };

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
    goToTab(next.id);
    document.getElementById(`tab-${next.id}`)?.focus();
  };

  // Calculator "View in list": switch to the plan's tab (without resetting
  // the list) and expand Show-more to include the target plan, then scroll.
  const viewInList = (p) => {
    const targetList = applyFilters(PLANS, p.category);
    const idx = targetList.findIndex((x) => x.id === p.id);
    goToTab(p.category, false);
    if (idx >= 0) setVisibleCount(Math.max(10, idx + 1));
    setTimeout(() => {
      document
        .getElementById(`plan-${p.id}`)
        ?.scrollIntoView?.({ behavior: "smooth", block: "start" });
    }, 80);
  };

  const overBudgetAmount =
    cheapestCalc && monthlyCost(cheapestCalc) > budget
      ? monthlyCost(cheapestCalc) - budget
      : null;

  // WhatsApp share: the calculator's cheapest pick, with a link back to the
  // site. window.location.origin (not a hardcoded domain) so the same link
  // works on Vercel now and on srilankadataplans.com later. No tracking.
  const waShareUrl = cheapestCalc
    ? `https://wa.me/?text=${encodeURIComponent(
        `My cheapest plan for ${gb} GB a month on Sri Lanka Data Plans: ${cheapestCalc.operator}: ${cheapestCalc.name}, ${sharePrice(cheapestCalc.price, fx)}${
          monthlyCost(cheapestCalc) !== cheapestCalc.price
            ? ` (${sharePrice(monthlyCost(cheapestCalc), fx)} / month)`
            : ""
        }${
          perGB(cheapestCalc) !== null
            ? `, ${sharePrice(perGB(cheapestCalc), fx)} / GB`
            : ""
        }. Compare plans: ${window.location.origin}/`
      )}`
    : null;
  const waGeneralUrl = `https://wa.me/?text=${encodeURIComponent(
    `Compare Sri Lanka mobile and broadband plans by ${perGbUnit}: Sri Lanka Data Plans: ${window.location.origin}/`
  )}`;

  return (
    <div className="page">
      <div className="wrap">
        <header>
          <div className="header-top">
            <SiteLogo />
            <div className="header-actions">
              <div className="header-actions-row">
                <select
                  className="currency-select"
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  aria-label="Show prices in rupees, US dollars, or both"
                >
                  <option value="rs">Rs</option>
                  <option value="usd">USD</option>
                  <option value="both">Rs + USD</option>
                </select>
                <button
                  type="button"
                  className="theme-toggle"
                  aria-label={
                    theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
                  }
                  aria-pressed={theme === "dark"}
                  onClick={toggleTheme}
                >
              {theme === "dark" ? (
                <svg className="icon-sun" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                </svg>
              ) : (
                <svg className="icon-moon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
                </svg>
              )}
                </button>
              </div>
              <p className="rate-line">{rateText}</p>
            </div>
          </div>
          <nav className="site-nav" aria-label="Guides">
            <a href="#calculator">Calculator</a>
            <a href="/dialog-vs-mobitel">Dialog vs Mobitel</a>
            <a href="/best-fibre-sri-lanka">Best fibre</a>
            <a href="/cheapest-data-plan-sri-lanka">Cheapest data</a>
            <a href="/cheapest-unlimited-data-sri-lanka">Cheapest unlimited</a>
            <a href="/tourist-sim-sri-lanka">Tourist SIM</a>
            <a href="/about">About</a>
          </nav>
          <div className="header-main">
            <div className="header-copy">
              <h1>Mobile &amp; broadband, compared.</h1>
              <p className="intro">
                Sri Lankan plans, ranked by what they actually cost per GB.
              </p>
            </div>
            <section className="compare-strip" aria-label="Operators we compare">
              <p className="strip-label">We compare</p>
              <ul className="strip-logos">
                {OPERATORS.map((op) => (
                  <li key={op} className="strip-item">
                    <OperatorMark operator={op} size="strip" />
                    {OPERATOR_LOGOS[op] && <span className="strip-name">{op}</span>}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </header>

        <section className="calc" id="calculator" aria-label="Data calculator">
          <h2>How much data do I need a month?</h2>
          <div className="calc-controls">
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
                style={{ "--fill": `${(((gb - 1) / 299) * 100).toFixed(1)}%` }}
                onChange={(e) => setGb(Number(e.target.value))}
              />
              <div className="scale tnum" aria-hidden="true">
                <span>1 GB</span>
                <span>100 GB</span>
                <span>300 GB</span>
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
          </div>
          </div>
          <div className="calc-result">
            <h3>Cheapest for {gb} GB a month · {selectedUseCase?.label}</h3>
            {cheapestCalc ? (
              <>
                <ol className="picks">
                  {calcPicks.map((p, i) => (
                    <li key={p.id} className={i === 0 ? "pick pick-top tnum" : "pick tnum"}>
                      <span className="pick-rank" aria-hidden="true">{i + 1}</span>
                      <span className="pick-body">
                        <span className="pick-name">
                          <OperatorMark operator={p.operator} />
                          {OPERATOR_LOGOS[p.operator] ? `${p.operator}: ` : ": "}
                          {p.name}
                        </span>
                        <span className="pick-detail">
                          {p.dataLabel}, {p.validityLabel.toLowerCase()}
                        </span>
                      </span>
                      <span className="pick-price">
                        <Price lkr={p.price} fx={fx} mainClass="pick-amount" suffix="upfront" />
                        {monthlyCost(p) !== p.price && (
                          <Price lkr={monthlyCost(p)} fx={fx} mainClass="pick-monthly" suffix="/ month" />
                        )}
                        {perGB(p) !== null && (
                          <Price lkr={perGB(p)} fx={fx} mainClass="muted small" suffix="/ GB" />
                        )}
                      </span>
                      <button
                        type="button"
                        className="pick-link"
                        onClick={() => viewInList(p)}
                      >
                        View in list ↓
                      </button>
                    </li>
                  ))}
                </ol>
                <p className="calc-note">
                  {overBudgetAmount !== null
                    ? <>The cheapest plan that covers {gb} GB is <Price lkr={overBudgetAmount} fx={fx} inline /> over your budget.</>
                    : "Prices are the full amount you pay; a “per month” figure is the upfront price spread over the validity."}
                </p>
                {waShareUrl && (
                  <p className="share-row">
                    <a
                      className="share-wa"
                      href={waShareUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Share on WhatsApp
                    </a>
                  </p>
                )}
                <details className="more">
                  <summary>How this is calculated</summary>
                  <p>{useCaseBlurb}.</p>
                  <p>We also show the next best plan if it is a bit over your budget.</p>
                  {useCase === "gaming" && <p>For gaming, fibre usually beats mobile on latency even at a similar price, see the Home Fibre tab.</p>}
                  {gb >= 100 && <p>At 100 GB or more a month, check Home Fibre unlimited, it is often cheaper per GB than mobile data.</p>}
                  <p>Prices are the full amount you pay; a “per month” figure is the upfront price spread over the validity.</p>
                </details>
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
              onClick={() => goToTab(c.id)}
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
              <span>Sort by</span>
              <select value={sort} onChange={(e) => changeSort(e.target.value)}>
                <option value="perGB">{perGbUnit}, lowest first</option>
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
          <details className="more filters-more">
            <summary>Filters</summary>
            <div className="filter-fields">
              <label className="field-label">
                <span>Prepaid / postpaid</span>
                <select value={typeFilter} onChange={(e) => changeTypeFilter(e.target.value)}>
                  <option value="all">Prepaid + postpaid</option>
                  <option value="Prepaid">Prepaid only</option>
                  <option value="Postpaid">Postpaid only</option>
                </select>
              </label>
              <label className="field-label">
                <span>Plan type</span>
                <select value={tagFilter} onChange={(e) => changeTagFilter(e.target.value)}>
                  <option value="all">All types</option>
                  <option value="social">Social</option>
                  <option value="youtube">YouTube</option>
                  <option value="night">Night</option>
                </select>
              </label>
            </div>
          </details>
        </div>
        <p className="list-head tnum">
          {filtered.length} plans · Sorted by{" "}
          {sort === "perGB" ? perGbUnit : sort === "price" ? "total price" : "speed"}
        </p>
        <p className="showing tnum" aria-live="polite">
          Showing {Math.min(visibleCount, filtered.length)} of {filtered.length} plans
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
            visiblePlans.map((p) => (
              <PlanCard key={p.id} plan={p} cheapest={p.id === cheapestId} fx={fx} perGbUnit={perGbUnit} />
            ))
          )}
        </section>

        {filtered.length > 10 && remaining > 0 && (
          <button type="button" className="show-more" onClick={() => setVisibleCount((c) => c + 10)}>
            {remaining >= 10
              ? `Show 10 more (${remaining} remaining)`
              : `Show ${remaining} more`}
          </button>
        )}
        {filtered.length > 10 && remaining <= 0 && (
          <button type="button" className="show-more show-fewer" onClick={() => setVisibleCount(10)}>
            Show fewer
          </button>
        )}

        <p className="back-top">
          <a href="#calculator">Back to the calculator ↑</a>
        </p>

        <footer>
          <p>
            Prices as of {LAST_CHECKED} · Sources: TRC approved tariffs and the operators&apos; own sites.
          </p>
          <p>
            © 2026 Sri Lanka Data Plans: Compare mobile and broadband plans in Sri Lanka. Not affiliated with Dialog, Mobitel, Hutch, Airtel or SLT.
          </p>
          <nav className="footer-guides" aria-label="Guides">
            <p>Guides</p>
            <ul>
              <li><a href="/dialog-vs-mobitel">Dialog vs Mobitel</a></li>
              <li><a href="/best-fibre-sri-lanka">Best fibre in Sri Lanka</a></li>
              <li><a href="/cheapest-data-plan-sri-lanka">Cheapest data plan</a></li>
              <li><a href="/cheapest-unlimited-data-sri-lanka">Cheapest unlimited data</a></li>
              <li><a href="/tourist-sim-sri-lanka">Tourist SIM in Sri Lanka</a></li>
              <li><a href="/about">About Sri Lanka Data Plans</a></li>
            </ul>
          </nav>
          <p>
            <a href={waGeneralUrl} target="_blank" rel="noopener noreferrer">
              Share the calculator on WhatsApp
            </a>
          </p>
          <p>
            Logos are trademarks of their respective operators, shown to identify the plans compared.
          </p>
          <details className="more">
            <summary>About these prices</summary>
            <p>
              Every plan lists its source, a TRC approved tariff or the
              operator&apos;s own site. Plans marked “Reported: verify” were
              not confirmed against the operator site; confirm the price,
              validity and FUP on the operator&apos;s site or app before you
              buy, and check whether a plan is prepaid-only. “Unlimited”
              plans have a fair-use policy: speeds drop after the FUP
              threshold shown. “Lowest {perGbUnit}” marks the cheapest plan per
              GB in the list, not necessarily the cheapest monthly bill.
              This is a comparison, not financial advice.
            </p>
            <p>
              Fibre prices are advertised ex-tax, the incl-tax bill at
              23.5% is shown too. Some SLT bills also show a <Price lkr={430} fx={fx} inline /> monthly
              fibre line / voice fee, check your own bill. Dialog Fibre
              has a <Price lkr={12500} fx={fx} inline /> connection fee incl. tax and a 1-year
              commitment for new connections. Speeds are best-effort
              maximums, not guaranteed.
            </p>
            {INDICATIVE.map((i) => (
              <p key={i.title}>
                <strong>{i.title}: indicative only.</strong> {i.text}{" "}
                <a href={i.sourceUrl} target="_blank" rel="noreferrer">
                  Check the operator site
                </a>
                .
              </p>
            ))}
          </details>
        </footer>
      </div>
    </div>
  );
}
