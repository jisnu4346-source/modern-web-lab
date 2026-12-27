/**
 * Modern ECMAScript & Web Components Lab
 * Covers: Custom Elements + Shadow DOM (<spec-badge>), Object.groupBy, Set operations, Intl, structuredClone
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
  { name: '<dialog>', group: 'WHATWG' },
  { name: '<search>', group: 'WHATWG' },
  { name: '@container', group: 'W3C CSS' },
  { name: ':has()', group: 'W3C CSS' },
  { name: 'color-mix()', group: 'W3C CSS' },
  { name: 'Object.groupBy', group: 'TC39 JS' },
  { name: 'Set.intersection', group: 'TC39 JS' }
];

export function initJsLab() {
  // 1. ES2024/2025 Set Methods + Object.groupBy interactive playground
  const toggleButtons = Array.from(document.querySelectorAll('.tag-toggle'));
  const targetSet = new Set(['Popover API', '<dialog>', '@container', 'Object.groupBy']);
  const userSet = new Set(['Popover API', ':has()', 'Object.groupBy']);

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
      outIntersection.textContent = common.size ? [...common].join(', ') : 'None';
    }
    if (outDiff) {
      outDiff.textContent = missing.size ? [...missing].join(', ') : 'All matched!';
    }
    if (outGroupBy) {
      const selectedSpecs = CORE_SPECS.filter((s) => userSet.has(s.name));
      const grouped = safeGroupBy(selectedSpecs, (s) => s.group);
      const summary = Object.entries(grouped)
        .map(([org, list]) => `${org}: ${list.length}`)
        .join(' | ');
      outGroupBy.textContent = summary || 'Select items above';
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

  // 2. Web Component attribute mutation + structuredClone + Intl test
  const badge = document.getElementById('live-spec-badge');
  const cycleBtn = document.getElementById('cycle-badge-btn');
  const intlOut = document.getElementById('intl-output');

  const states = [
    { standard: 'WHATWG', status: 'HTML Living Standard' },
    { standard: 'W3C', status: 'CSS Level 4 / 5' },
    { standard: 'ECMA-262', status: 'ES2025 Modern JS' }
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
    const stackText = listFmt.format(['WHATWG HTML', 'W3C CSS', 'ES Modules']);
    intlOut.textContent = `Built with ${stackText} • Verified ${rtf.format(0, 'day')}`;
  }
}
