import { initHtmlLab } from './labs/html-lab.js';
import { initCssLab } from './labs/css-lab.js';
import { initJsLab } from './labs/js-lab.js';
import { initCommunityLab } from './labs/community-lab.js';

/**
 * Live Browser Feature Checkup (WHATWG + W3C + TC39)
 * Seedha aapke mobile/desktop browser me 2025-2026 standards check karta hai
 */
function runBrowserCheckup() {
  const checks = [
    {
      label: 'Popover API',
      ok: 'popover' in HTMLElement.prototype
    },
    {
      label: 'commandfor',
      ok: 'commandForElement' in HTMLButtonElement.prototype
    },
    {
      label: '<dialog closedby>',
      ok: typeof HTMLDialogElement !== 'undefined' && 'closedBy' in HTMLDialogElement.prototype
    },
    {
      label: 'base-select',
      ok: typeof CSS !== 'undefined' && CSS.supports('appearance: base-select')
    },
    {
      label: 'inert',
      ok: 'inert' in HTMLElement.prototype
    },
    {
      label: '@container',
      ok: typeof CSS !== 'undefined' && CSS.supports('container-type: inline-size')
    },
    {
      label: ':has()',
      ok: typeof CSS !== 'undefined' && CSS.supports('selector(:has(*))')
    },
    {
      label: 'Anchor Pos',
      ok: typeof CSS !== 'undefined' && CSS.supports('anchor-name: --a')
    },
    {
      label: 'CSS if()',
      ok: typeof CSS !== 'undefined' && CSS.supports('padding: if(style(--a: 1): 1px; else: 2px)')
    },
    {
      label: 'sibling-index()',
      ok: typeof CSS !== 'undefined' && CSS.supports('z-index: sibling-index()')
    },
    {
      label: 'color-mix()',
      ok: typeof CSS !== 'undefined' && CSS.supports('color: color-mix(in oklch, red, blue)')
    },
    {
      label: 'View Transitions',
      ok: typeof document.startViewTransition === 'function'
    },
    {
      label: 'Iterator Helpers',
      ok: typeof Iterator !== 'undefined' && typeof Iterator.from === 'function'
    },
    {
      label: 'RegExp.escape()',
      ok: typeof RegExp.escape === 'function'
    },
    {
      label: 'Error.isError()',
      ok: typeof Error.isError === 'function'
    },
    {
      label: 'Temporal API',
      ok: typeof Temporal !== 'undefined'
    }
  ];

  const container = document.getElementById('checkup-pills');
  const scoreEl = document.getElementById('checkup-score');
  if (!container) return;

  const supportedCount = checks.filter((c) => c.ok).length;
  if (scoreEl) {
    scoreEl.textContent = `${supportedCount}/${checks.length} Ready`;
  }

  const fragment = document.createDocumentFragment();
  for (const item of checks) {
    const chip = document.createElement('span');
    chip.className = 'feature-chip';
    chip.dataset.supported = String(item.ok);
    chip.textContent = `${item.ok ? '✓' : '○'} ${item.label}`;
    fragment.appendChild(chip);
  }
  container.replaceChildren(fragment);
}

/**
 * View Transitions API Tab Navigation
 */
function initTabs() {
  const tabButtons = Array.from(document.querySelectorAll('.tab-btn'));
  const panels = Array.from(document.querySelectorAll('.lab-panel'));

  const activateTab = (targetId) => {
    const updateDom = () => {
      for (const btn of tabButtons) {
        const selected = btn.dataset.tabTarget === targetId;
        btn.setAttribute('aria-selected', String(selected));
      }

      for (const panel of panels) {
        panel.hidden = panel.id !== targetId;
      }
    };

    if (typeof document.startViewTransition === 'function') {
      document.startViewTransition(updateDom);
    } else {
      updateDom();
    }
  };

  for (const btn of tabButtons) {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.tabTarget;
      if (targetId) activateTab(targetId);
    });
  }
}

/**
 * Theme Switcher using W3C `color-scheme` + `light-dark()`
 */
function initThemeToggle() {
  const btn = document.getElementById('theme-toggle-btn');
  if (!btn) return;

  const root = document.documentElement;
  const saved = localStorage.getItem('mwl-theme');
  if (saved === 'light' || saved === 'dark') {
    root.dataset.theme = saved;
  }

  const syncLabel = () => {
    const current = root.dataset.theme;
    if (current === 'dark') btn.textContent = 'Theme: Dark';
    else if (current === 'light') btn.textContent = 'Theme: Light';
    else btn.textContent = 'Theme: Auto';
  };

  btn.addEventListener('click', () => {
    const current = root.dataset.theme;
    const next = current === 'light' ? 'dark' : current === 'dark' ? '' : 'light';
    if (next) {
      root.dataset.theme = next;
      localStorage.setItem('mwl-theme', next);
    } else {
      delete root.dataset.theme;
      localStorage.removeItem('mwl-theme');
    }
    syncLabel();
  });

  syncLabel();
}

/**
 * Clipboard Copy Buttons for Code Blocks
 */
function initCopyButtons() {
  const buttons = document.querySelectorAll('.copy-btn');
  for (const btn of buttons) {
    btn.addEventListener('click', async () => {
      const targetId = btn.dataset.copyTarget;
      const codeEl = targetId ? document.getElementById(targetId) : null;
      if (!codeEl) return;

      try {
        await navigator.clipboard.writeText(codeEl.textContent ?? '');
        const original = btn.textContent;
        btn.textContent = 'Copied!';
        setTimeout(() => {
          btn.textContent = original;
        }, 1500);
      } catch {
        btn.textContent = 'Copy failed';
      }
    });
  }
}

function initShortSummary() {
  const modal = document.getElementById('short-summary-dialog');
  const openBtn = document.getElementById('open-short-summary-btn');
  const hasInvokerCommands = 'commandForElement' in HTMLButtonElement.prototype;

  if (modal && openBtn) {
    openBtn.addEventListener('click', () => {
      if (!hasInvokerCommands && !modal.open) {
        modal.showModal();
      }
    });
  }

  const jumpBtns = document.querySelectorAll('[data-jump-tab]');
  for (const btn of jumpBtns) {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.jumpTab;
      if (modal?.open) modal.close();
      const tabBtn = document.querySelector(`.tab-btn[data-tab-target="${targetId}"]`);
      tabBtn?.click();
      tabBtn?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  runBrowserCheckup();
  initTabs();
  initThemeToggle();
  initCopyButtons();
  initShortSummary();
  initHtmlLab();
  initCssLab();
  initJsLab();
  initCommunityLab();
});
