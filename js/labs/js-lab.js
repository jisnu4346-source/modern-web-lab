/**
 * TC39 ECMAScript (ES2025 / ES2026 / Temporal) & Web Components Lab
 * Covers: Temporal API, RegExp.escape(), Error.isError(), Promise.try(), Iterator Helpers,
 * Set Operations, Object.groupBy(), Custom Elements + Shadow DOM (<spec-badge>)
 */

class SpecBadge extends HTMLElement {
  static observedAttributes = ['standard', 'status'];

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  render() {
    const standard = this.getAttribute('standard') ?? 'WHATWG';
    const status = this.getAttribute('status') ?? 'Living Standard';

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.35rem 0.7rem;
          border-radius: 999px;
          border: 1px solid color-mix(in oklch, currentColor 22%, transparent);
          font-family: var(--font-mono, monospace);
          font-size: 0.75rem;
          background: color-mix(in oklch, currentColor 6%, transparent);
        }
        .org {
          font-weight: 700;
          letter-spacing: 0.04em;
        }
        .dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #178a5b;
        }
      </style>
      <span class="dot" aria-hidden="true"></span>
      <span class="org">${standard}</span>
      <span>•</span>
      <slot>${status}</slot>
    `;
  }
}

if (!customElements.get('spec-badge')) {
  customElements.define('spec-badge', SpecBadge);
}

const CORE_SPECS = [
  { name: 'Popover API', group: 'WHATWG' },
  { name: 'commandfor', group: 'WHATWG' },
  { name: '<dialog>', group: 'WHATWG' },
  { name: '@container', group: 'W3C CSS' },
  { name: 'Anchor Pos', group: 'W3C CSS' },
  { name: 'CSS if()', group: 'W3C CSS' },
  { name: 'Temporal', group: 'TC39 JS' },
  { name: 'RegExp.escape', group: 'TC39 JS' }
];

export function initJsLab() {
  // 1. TC39 Temporal API Live Checker (with safe Intl fallback)
  const temporalOut = document.getElementById('temporal-output');
  const temporalBtn = document.getElementById('refresh-temporal-btn');

  const renderTemporal = () => {
    if (!temporalOut) return;
    if (typeof Temporal !== 'undefined') {
      try {
        const istNow = Temporal.Now.zonedDateTimeISO('Asia/Kolkata');
        const nextWeek = istNow.add({ days: 7 });
        temporalOut.textContent =
          `✓ Native Temporal active! IST Abhi: ${istNow.toPlainDateTime().toString()} | +7 days: ${nextWeek.toPlainDate().toString()}`;
        return;
      } catch {
        // fallback below
      }
    }

    const fmt = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'medium',
      timeStyle: 'medium'
    });
    temporalOut.textContent =
      `○ Is browser me native Temporal abhi enable nahi hai — Intl fallback: ${fmt.format(new Date())} (IST)`;
  };

  temporalBtn?.addEventListener('click', renderTemporal);
  renderTemporal();

  // 2. ES2025 / ES2026 Playground: RegExp.escape(), Iterator Helpers, Error.isError(), Promise.try()
  const regexInput = document.getElementById('regexp-escape-input');
  const regexOut = document.getElementById('regexp-escape-out');
  const iterOut = document.getElementById('iterator-helpers-out');
  const errorCheckOut = document.getElementById('error-iserror-out');
  const runEsBtn = document.getElementById('run-es2026-btn');

  const runModernEsDemo = () => {
    const raw = regexInput?.value ?? 'Price: $199+ [Offer]';

    // RegExp.escape (ES2025/2026)
    if (regexOut) {
      if (typeof RegExp.escape === 'function') {
        regexOut.textContent = `✓ RegExp.escape(): ${RegExp.escape(raw)}`;
      } else {
        const poly = raw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        regexOut.textContent = `○ Fallback escape: ${poly}`;
      }
    }

    // Lazy Iterator Helpers (ES2025)
    if (iterOut) {
      const nums = [10, 25, 42, 60, 75, 90];
      if (typeof Iterator !== 'undefined' && typeof Iterator.from === 'function') {
        const result = Iterator.from(nums)
          .filter((n) => n >= 30)
          .map((n) => `${n}%`)
          .take(3)
          .toArray();
        iterOut.textContent = `✓ Iterator.from().filter().map().take(3): [${result.join(', ')}]`;
      } else {
        const result = nums.filter((n) => n >= 30).slice(0, 3).map((n) => `${n}%`);
        iterOut.textContent = `○ Array fallback: [${result.join(', ')}]`;
      }
    }

    // Error.isError() (ES2026) + Promise.try() (ES2025)
    if (errorCheckOut) {
      const hasIsError = typeof Error.isError === 'function';
      const hasPromiseTry = typeof Promise.try === 'function';
      const sampleErr = new TypeError('Demo error');
      const check = hasIsError ? Error.isError(sampleErr) : sampleErr instanceof Error;
      errorCheckOut.textContent =
        `Error.isError(): ${hasIsError ? '✓ Native' : '○ Fallback'} (${check}) | Promise.try(): ${hasPromiseTry ? '✓ Native' : '○ Fallback'}`;
    }
  };

  regexInput?.addEventListener('input', runModernEsDemo);
  runEsBtn?.addEventListener('click', runModernEsDemo);
  runModernEsDemo();

  // 3. ES2024/2025 Set Methods + Object.groupBy interactive playground
  const toggleButtons = Array.from(document.querySelectorAll('.tag-toggle'));
  const targetSet = new Set(['Popover API', 'commandfor', 'Anchor Pos', 'Temporal']);
  const userSet = new Set(['Popover API', '@container', 'Temporal']);

  const outIntersection = document.getElementById('set-intersection-out');
  const outDiff = document.getElementById('set-difference-out');
  const outGroupBy = document.getElementById('groupby-out');

  const safeIntersection = (a, b) =>
    typeof a.intersection === 'function'
      ? a.intersection(b)
      : new Set([...a].filter((x) => b.has(x)));

  const safeDifference = (a, b) =>
    typeof a.difference === 'function'
      ? a.difference(b)
      : new Set([...a].filter((x) => !b.has(x)));

  const safeGroupBy = (items, keyFn) => {
    if (typeof Object.groupBy === 'function') {
      return Object.groupBy(items, keyFn);
    }
    return items.reduce((acc, item) => {
      const k = keyFn(item);
      (acc[k] ??= []).push(item);
      return acc;
    }, {});
  };

  const renderSetLab = () => {
    const common = safeIntersection(userSet, targetSet);
    const missing = safeDifference(targetSet, userSet);

    if (outIntersection) {
      outIntersection.textContent = common.size ? [...common].join(', ') : 'Koi match nahi';
    }
    if (outDiff) {
      outDiff.textContent = missing.size ? [...missing].join(', ') : 'Sab matched!';
    }
    if (outGroupBy) {
      const selectedSpecs = CORE_SPECS.filter((s) => userSet.has(s.name));
      const grouped = safeGroupBy(selectedSpecs, (s) => s.group);
      const summary = Object.entries(grouped)
        .map(([org, list]) => `${org}: ${list.length}`)
        .join(' | ');
      outGroupBy.textContent = summary || 'Upar se specs select karein';
    }
  };

  for (const btn of toggleButtons) {
    const item = btn.dataset.specItem;
    btn.setAttribute('aria-pressed', String(userSet.has(item)));

    btn.addEventListener('click', () => {
      if (userSet.has(item)) userSet.delete(item);
      else userSet.add(item);

      btn.setAttribute('aria-pressed', String(userSet.has(item)));
      renderSetLab();
    });
  }
  renderSetLab();

  // 4. Web Component attribute mutation + structuredClone + Intl test
  const badge = document.getElementById('live-spec-badge');
  const cycleBtn = document.getElementById('cycle-badge-btn');
  const intlOut = document.getElementById('intl-output');

  const states = [
    { standard: 'WHATWG', status: 'HTML Living Standard' },
    { standard: 'W3C', status: 'CSS Level 4 / 5' },
    { standard: 'TC39', status: 'ES2025 / ES2026' }
  ];
  let idx = 0;

  if (badge && cycleBtn) {
    cycleBtn.addEventListener('click', () => {
      idx = (idx + 1) % states.length;
      const cloned = structuredClone(states[idx]);
      badge.setAttribute('standard', cloned.standard);
      badge.textContent = cloned.status;
    });
  }

  if (intlOut) {
    const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
    const listFmt = new Intl.ListFormat('en', { style: 'long', type: 'conjunction' });
    const stackText = listFmt.format(['WHATWG HTML', 'W3C CSS', 'TC39 JS']);
    intlOut.textContent = `Built with ${stackText} • Verified ${rtf.format(0, 'day')}`;
  }
}
