/* Currency conversion for the static guide pages (Dialog vs Mobitel,
   Best fibre, Cheapest data, Cheapest unlimited, About).
 *
 * USAGE: add these two lines to each guide page, nothing else.
 *   1. In the header, next to the theme toggle, inside .header-top:
 *        <div data-currency-slot></div>
 *      The script renders a currency selector (Rs / USD / Rs + USD) and a
 *      rate line into that element. If the element is absent, the script
 *      still converts prices, it just shows no selector.
 *   2. Just before </body>:
 *        <script src="/currency.js" defer></script>
 *
 * Behaviour: the choice is stored in localStorage under 'sldp-currency'
 * (shared with the main React app, so the choice carries across pages).
 * Default Rs. The USD/LKR rate is fetched live from
 * https://open.er-api.com/v6/latest/USD (no key); if the fetch fails the
 * fallback rate of 333 LKR per USD, dated 9 Dec 2026, is used. USD figures
 * are always labelled approximate ("about $X.XX") and the Rs figure is
 * never hidden: USD mode shows "about $4.77 Rs 1,590", Rs + USD mode shows
 * "Rs 1,590 (about $4.77)". Prices on the page are found as "Rs N,NNN"
 * text, wrapped in a span with a data-lkr attribute holding the numeric
 * value; the original text is kept in data-orig, so re-rendering never
 * double-converts. Script, style, noscript and JSON-LD script tags are
 * skipped. Colours are inherited from the page, so it works in the
 * guides' dark mode too.
 */
(function () {
  "use strict";

  var KEY = "sldp-currency";
  var FALLBACK_RATE = 333;
  var FALLBACK_DATE = "9 Dec 2026";
  var API = "https://open.er-api.com/v6/latest/USD";

  // Guard against the script being included twice.
  if (document.documentElement.hasAttribute("data-sldp-currency")) return;
  document.documentElement.setAttribute("data-sldp-currency", "");

  var state = {
    mode: loadMode(),
    rate: FALLBACK_RATE,
    date: FALLBACK_DATE,
    live: false,
    selectEl: null,
    rateEl: null,
  };

  function loadMode() {
    try {
      var v = localStorage.getItem(KEY);
      if (v === "rs" || v === "usd" || v === "both") return v;
    } catch (e) {
      /* storage unavailable */
    }
    return "rs";
  }

  function saveMode(mode) {
    try {
      localStorage.setItem(KEY, mode);
    } catch (e) {
      /* storage unavailable, choice still applies for this visit */
    }
  }

  function fmtRs(n) {
    return "Rs " + Math.round(n).toLocaleString("en-LK");
  }

  function fmtUsd(n) {
    return "$" + (n / state.rate).toFixed(2);
  }

  function rateText() {
    var rate = Number.isInteger(state.rate)
      ? String(state.rate)
      : state.rate.toFixed(2);
    return (
      "Rate: 1 USD = " +
      rate +
      " LKR (" +
      (state.live ? "live rate, " + state.date : state.date) +
      ")"
    );
  }

  function renderAmount(span) {
    var lkr = parseFloat(span.getAttribute("data-lkr"));
    var orig = span.getAttribute("data-orig") || fmtRs(lkr);
    var usd = fmtUsd(lkr);
    if (state.mode === "usd") {
      span.textContent = "";
      span.appendChild(document.createTextNode("about " + usd + " "));
      var sub = document.createElement("span");
      sub.className = "sldp-sub";
      sub.textContent = orig;
      span.appendChild(sub);
    } else if (state.mode === "both") {
      span.textContent = "";
      span.appendChild(document.createTextNode(orig + " "));
      var note = document.createElement("span");
      note.className = "sldp-sub";
      note.textContent = "(about " + usd + ")";
      span.appendChild(note);
    } else {
      span.textContent = orig;
    }
  }

  function renderAll() {
    var spans = document.querySelectorAll("span[data-lkr]");
    for (var i = 0; i < spans.length; i++) renderAmount(spans[i]);
    if (state.selectEl) state.selectEl.value = state.mode;
    if (state.rateEl) state.rateEl.textContent = rateText();
  }

  // Wrap every "Rs N,NNN" amount in a span carrying its numeric value.
  // The original text is preserved in data-orig, so renderAmount can
  // re-render for a new mode without ever double-converting.
  function wrapAmounts() {
    var walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode: function (node) {
          var parent = node.parentElement;
          if (!parent) return NodeFilter.FILTER_REJECT;
          var tag = parent.tagName;
          if (
            tag === "SCRIPT" ||
            tag === "STYLE" ||
            tag === "NOSCRIPT" ||
            tag === "TEMPLATE"
          ) {
            return NodeFilter.FILTER_REJECT;
          }
          if (parent.closest("[data-currency-slot]")) {
            return NodeFilter.FILTER_REJECT;
          }
          if (parent.closest("span[data-lkr]")) {
            return NodeFilter.FILTER_REJECT;
          }
          return /Rs\s\d/.test(node.nodeValue)
            ? NodeFilter.FILTER_ACCEPT
            : NodeFilter.FILTER_REJECT;
        },
      }
    );
    var nodes = [];
    var node;
    while ((node = walker.nextNode())) nodes.push(node);
    var re = /Rs\s(\d[\d,]*(?:\.\d+)?)/g;
    nodes.forEach(function (textNode) {
      var text = textNode.nodeValue;
      var match;
      var last = 0;
      var frag = document.createDocumentFragment();
      var found = false;
      re.lastIndex = 0;
      while ((match = re.exec(text))) {
        // Per-unit rates under Rs 1 (e.g. "Rs 0.30 per MB") are not prices:
        // converting them would show a meaningless "about $0.00", so leave
        // them as plain Rs text.
        if (parseFloat(match[1].replace(/,/g, "")) < 1) continue;
        found = true;
        if (match.index > last) {
          frag.appendChild(
            document.createTextNode(text.slice(last, match.index))
          );
        }
        var span = document.createElement("span");
        span.className = "sldp-amount";
        span.setAttribute("data-lkr", match[1].replace(/,/g, ""));
        span.setAttribute("data-orig", match[0]);
        span.textContent = match[0];
        frag.appendChild(span);
        last = match.index + match[0].length;
      }
      if (!found) return;
      if (last < text.length) {
        frag.appendChild(document.createTextNode(text.slice(last)));
      }
      textNode.parentNode.replaceChild(frag, textNode);
    });
  }

  function buildSlot(slot) {
    var label = document.createElement("label");
    label.className = "sldp-currency-label";
    var select = document.createElement("select");
    select.className = "sldp-currency-select";
    select.setAttribute(
      "aria-label",
      "Show prices in rupees, US dollars, or both"
    );
    [
      ["rs", "Rs"],
      ["usd", "USD"],
      ["both", "Rs + USD"],
    ].forEach(function (opt) {
      var o = document.createElement("option");
      o.value = opt[0];
      o.textContent = opt[1];
      select.appendChild(o);
    });
    select.value = state.mode;
    select.addEventListener("change", function () {
      state.mode = select.value;
      saveMode(select.value);
      renderAll();
    });
    label.appendChild(select);
    var rate = document.createElement("p");
    rate.className = "sldp-rate";
    rate.textContent = rateText();
    slot.appendChild(label);
    slot.appendChild(rate);
    state.selectEl = select;
    state.rateEl = rate;
  }

  function injectStyles() {
    var style = document.createElement("style");
    style.textContent =
      ".sldp-currency-slot, [data-currency-slot] { display: flex; flex-direction: column; align-items: flex-end; gap: 4px; flex: 0 0 auto; }" +
      ".sldp-currency-select { min-height: 44px; border: 1px solid var(--border, currentColor); border-radius: 8px; background: var(--surface, transparent); color: inherit; padding: 8px 10px; font: inherit; font-size: 13px; font-weight: 500; cursor: pointer; }" +
      ".sldp-currency-select:hover { background: var(--surface-alt, transparent); }" +
      ".sldp-rate { margin: 0; font-size: 11px; color: var(--dim, inherit); text-align: right; }" +
      ".sldp-sub { font-size: 0.85em; color: var(--dim, inherit); }";
    document.head.appendChild(style);
  }

  function fetchRate() {
    fetch(API)
      .then(function (r) {
        return r.json();
      })
      .then(function (d) {
        var rate = d && d.rates && d.rates.LKR;
        if (typeof rate === "number" && rate > 0) {
          state.rate = rate;
          state.live = true;
          var dt = d.time_last_update_utc
            ? new Date(d.time_last_update_utc)
            : null;
          if (dt && !Number.isNaN(dt.getTime())) {
            state.date = dt.toLocaleDateString("en-GB", {
              day: "numeric",
              month: "short",
              year: "numeric",
            });
          }
          renderAll();
        }
      })
      .catch(function () {
        /* keep the fallback rate */
      });
  }

  function init() {
    injectStyles();
    var slot = document.querySelector("[data-currency-slot]");
    if (slot) buildSlot(slot);
    wrapAmounts();
    renderAll();
    fetchRate();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
