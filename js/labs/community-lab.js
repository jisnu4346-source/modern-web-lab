/**
 * Form Issues & Community Lab (3 Sub-Tabs: HTML Forms, CSS Forms, JS & Regex Forms)
 * Har sub-tab me real open GitHub issues + ek safe local demo form hai (no server/DB).
 */

const HTML_FORM_ISSUES = [
  {
    repo: 'whatwg/html',
    number: 3682,
    title: 'Form disabled attribute to disable the form submission',
    url: 'https://github.com/whatwg/html/issues/3682',
    updated: '2026-12-24',
    hinglishNote: '<fieldset disabled> se form group band hota hai, par pure <form disabled> attribute abhi HTML me nahi hai — ispar active spec discussion chal rahi hai.'
  },
  {
    repo: 'whatwg/html',
    number: 6868,
    title: 'Add required-attribute support for fieldsets',
    url: 'https://github.com/whatwg/html/issues/6868',
    updated: '2026-12-10',
    hinglishNote: 'Checkbox/radio group (<fieldset>) par required lagane se "kam se kam 1 option zaroori" jaisa native validation mil sake — iska proposal.'
  },
  {
    repo: 'whatwg/html',
    number: 10948,
    title: 'Proposal: Introduce <field-array> and <field-object> for Native Array/Object Handling in HTML Forms',
    url: 'https://github.com/whatwg/html/issues/10948',
    updated: '2026-12-10',
    hinglishNote: 'Multiple addresses ya dynamic rows wale forms ke liye HTML me native <field-array> aur <field-object> tags laane ka naya proposal!'
  },
  {
    repo: 'whatwg/html',
    number: 12343,
    title: 'Allow multiple elements with the same nearest ancestor autofocus scoping root element to have autofocus',
    url: 'https://github.com/whatwg/html/issues/12343',
    updated: '2026-12-10',
    hinglishNote: 'Alag-alag modals/dialogs ke andar autofocus attribute use karne par multiple autofocus elements ka scoping rule fix karne ka issue.'
  },
  {
    repo: 'whatwg/html',
    number: 4987,
    title: 'autocomplete attribute for credit-card expiration details',
    url: 'https://github.com/whatwg/html/issues/4987',
    updated: '2026-12-10',
    hinglishNote: 'Payment/card forms me autocomplete="cc-exp" aur month/year inputs par browser autofill edge-cases solve karne ka issue.'
  }
];

const CSS_FORM_ISSUES = [
  {
    repo: 'w3c/csswg-drafts',
    number: 14767,
    title: '[css-forms-1] Base appearance for options in selectedcontent in select multiple',
    url: 'https://github.com/w3c/csswg-drafts/issues/14767',
    updated: '2026-12-21',
    hinglishNote: 'Naye <select multiple> + <selectedcontent> me jab appearance: base lage toh selected items CSS se kaise dikhne chahiye.'
  },
  {
    repo: 'w3c/csswg-drafts',
    number: 11838,
    title: '[css-forms-1] Should field-sizing: content be in base appearance stylesheet?',
    url: 'https://github.com/w3c/csswg-drafts/issues/11838',
    updated: '2026-12-03',
    hinglishNote: 'Kya field-sizing: content (text ke hisaab se input/textarea auto-grow hona) base form styling me default hona chahiye?'
  },
  {
    repo: 'w3c/csswg-drafts',
    number: 14256,
    title: '[css-forms-1] Improve appearance: base <select> styling to be usable as-is',
    url: 'https://github.com/w3c/csswg-drafts/issues/14256',
    updated: '2026-12-10',
    hinglishNote: '<select> dropdown ki default CSS appearance ko bina extra code ke clean aur usable banane ka W3C issue.'
  },
  {
    repo: 'w3c/csswg-drafts',
    number: 12142,
    title: '[css-forms-1] Styles for color input',
    url: 'https://github.com/w3c/csswg-drafts/issues/12142',
    updated: '2026-12-03',
    hinglishNote: '<input type="color"> ko har browser par ek jaisa aur clean CSS se style karne ka issue.'
  },
  {
    repo: 'w3c/csswg-drafts',
    number: 14190,
    title: '[css-align][html] Should align-content work on a block-container <button>?',
    url: 'https://github.com/w3c/csswg-drafts/issues/14190',
    updated: '2026-12-18',
    hinglishNote: 'Form ke <button> tag par align-content CSS property kaise behave karni chahiye — ispar W3C alignment issue.'
  }
];

const JS_FORM_ISSUES = [
  {
    repo: 'tc39/ecma262',
    number: 4006,
    title: 'A lone General_Category value in \\p{…} is not case folded under the v and i flags, while gc=Value is',
    url: 'https://github.com/tc39/ecma262/issues/4006',
    updated: '2026-12-10',
    hinglishNote: 'Form regex validation me jab /\\p{Letter}/vi (Unicode v + i flag) likhte hain toh case-folding me ek subtle bug/difference aata hai.'
  },
  {
    repo: 'tc39/ecma262',
    number: 3563,
    title: 'RegExp CharacterRange early error',
    url: 'https://github.com/tc39/ecma262/issues/3563',
    updated: '2025-05-14',
    hinglishNote: 'Form <input pattern="..."> ya JS RegExp me character range [a-z] ke invalid syntax par early error rules.'
  },
  {
    repo: 'tc39/ecma262',
    number: 3166,
    title: 'Specify a maximal depth of backtracking for RegExp',
    url: 'https://github.com/tc39/ecma262/issues/3166',
    updated: '2023-09-06',
    hinglishNote: 'Form validation ka galat regex browser/phone ko hang (ReDoS) na kar de, isliye backtracking limit set karne ki discussion.'
  },
  {
    repo: 'tc39/ecma262',
    number: 3586,
    title: 'UnicodeMatchPropertyValue assertion fails by UnicodePropertyValueExpression',
    url: 'https://github.com/tc39/ecma262/issues/3586',
    updated: '2025-05-04',
    hinglishNote: 'Hindi/regional language name validation (\\p{Script=Devanagari} etc.) me Unicode property matching ka edge-case.'
  },
  {
    repo: 'tc39/ecma262',
    number: 2623,
    title: 'String operations should be documented and recognized as fallible',
    url: 'https://github.com/tc39/ecma262/issues/2623',
    updated: '2025-09-15',
    hinglishNote: 'Form textarea me bahut bada text paste karne par JS string operations ke failure/memory safety rules.'
  }
];

function renderIssues(issues, container) {
  if (!container) return;
  const fragment = document.createDocumentFragment();

  for (const item of issues) {
    const article = document.createElement('article');
    article.className = 'issue-item';

    const top = document.createElement('div');
    top.className = 'issue-top';

    const repoSpan = document.createElement('span');
    repoSpan.className = 'issue-repo';
    repoSpan.textContent = `${item.repo}#${item.number}`;

    const dateSpan = document.createElement('span');
    dateSpan.className = 'issue-date';
    dateSpan.textContent = `Updated ${item.updated}`;

    top.append(repoSpan, dateSpan);

    const link = document.createElement('a');
    link.className = 'issue-link';
    link.href = item.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = item.title;

    const note = document.createElement('p');
    note.className = 'card-desc';
    note.textContent = item.hinglishNote;

    article.append(top, link, note);
    fragment.appendChild(article);
  }

  container.replaceChildren(fragment);
}

function initFormSubTabs() {
  const btns = Array.from(document.querySelectorAll('.subtab-btn'));
  const panels = Array.from(document.querySelectorAll('.subtab-panel'));

  for (const btn of btns) {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.subtabTarget;
      for (const b of btns) {
        b.setAttribute('aria-selected', String(b.dataset.subtabTarget === targetId));
      }
      for (const p of panels) {
        p.hidden = p.id !== targetId;
      }
    });
  }
}

function initHtmlFormDemo() {
  const form = document.getElementById('demo-html-form');
  const nameInput = document.getElementById('html-demo-name');
  const charCount = document.getElementById('html-demo-charcount');
  const fieldset = document.getElementById('html-demo-fieldset');
  const toggleFieldsetBtn = document.getElementById('toggle-fieldset-btn');
  const focusBtn = document.getElementById('focus-html-name-btn');
  const out = document.getElementById('html-form-output');

  if (nameInput && charCount) {
    const syncCount = () => {
      const len = nameInput.value.length;
      const max = nameInput.maxLength > 0 ? nameInput.maxLength : 24;
      charCount.textContent = `${len}/${max} chars (maxlength=${max})`;
    };
    nameInput.addEventListener('input', syncCount);
    syncCount();
  }

  if (focusBtn && nameInput) {
    focusBtn.addEventListener('click', () => {
      nameInput.focus();
    });
  }

  if (toggleFieldsetBtn && fieldset) {
    toggleFieldsetBtn.addEventListener('click', () => {
      fieldset.disabled = !fieldset.disabled;
      toggleFieldsetBtn.textContent = fieldset.disabled
        ? 'Enable <fieldset> Group'
        : 'Disable <fieldset> Group';
    });
  }

  if (form && out) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      out.textContent = `Safe Demo Submit (No Server/DB): ${JSON.stringify(data)}`;
    });
  }

  // Live #12343 Modal Autofocus-Skip Demo
  const afBtn = document.getElementById('open-autofocus-demo-btn');
  const afDialog = document.getElementById('autofocus-demo-dialog');
  const afLog = document.getElementById('af-focus-log');

  if (afBtn && afDialog) {
    afBtn.addEventListener('click', () => {
      afDialog.showModal();
      requestAnimationFrame(() => {
        if (afLog) {
          const activeId = document.activeElement?.id || 'none';
          afLog.textContent =
            activeId === 'af-field-2'
              ? `✓ Browser ne disabled Field 1 skip karke khud "#${activeId}" par focus diya! (Issue #12343)`
              : `Active focus: #${activeId}`;
        }
      });
    });
  }
}

function initCssFormDemo() {
  const supportEl = document.getElementById('css-form-support');
  const form = document.getElementById('demo-css-form');
  const out = document.getElementById('css-form-output');

  if (supportEl && typeof CSS !== 'undefined') {
    const hasFieldSizing = CSS.supports('field-sizing: content');
    const hasUserInvalid = CSS.supports('selector(:user-invalid)');
    const hasAccent = CSS.supports('accent-color: red');
    supportEl.textContent =
      `field-sizing: ${hasFieldSizing ? '✓ Native' : '○ Fallback'} | :user-invalid: ${hasUserInvalid ? '✓ Native' : '○ Fallback'} | accent-color: ${hasAccent ? '✓ Native' : '○ Fallback'}`;
  }

  if (form && out) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      out.textContent = `CSS Demo Form Validated Locally: ${JSON.stringify(data)}`;
    });
  }
}

function initJsRegexFormDemo() {
  const form = document.getElementById('demo-js-form');
  const patternInput = document.getElementById('js-regex-pattern');
  const testInput = document.getElementById('js-regex-testvalue');
  const flagVCheck = document.getElementById('js-flag-v');
  const flagICheck = document.getElementById('js-flag-i');
  const regexStatus = document.getElementById('js-regex-status');
  const tc39PresetBtn = document.getElementById('load-tc39-4006-btn');
  const formOut = document.getElementById('js-form-output');

  const evaluateRegex = () => {
    if (!patternInput || !testInput || !regexStatus) return false;
    const rawPattern = patternInput.value;
    const flags = `${flagVCheck?.checked ? 'v' : 'u'}${flagICheck?.checked ? 'i' : ''}`;

    try {
      const re = new RegExp(rawPattern, flags);
      const matched = re.test(testInput.value);
      if (matched) {
        testInput.setCustomValidity('');
        regexStatus.textContent = `✓ Match hua! /${rawPattern}/${flags} -> true`;
      } else {
        testInput.setCustomValidity('Regex pattern match nahi hua!');
        regexStatus.textContent = `○ Match nahi hua: /${rawPattern}/${flags} -> false`;
      }
      return matched;
    } catch (err) {
      testInput.setCustomValidity('Invalid RegExp syntax');
      regexStatus.textContent = `⚠ RegExp Error (${flags}): ${err.message}`;
      return false;
    }
  };

  patternInput?.addEventListener('input', evaluateRegex);
  testInput?.addEventListener('input', evaluateRegex);
  flagVCheck?.addEventListener('change', evaluateRegex);
  flagICheck?.addEventListener('change', evaluateRegex);

  tc39PresetBtn?.addEventListener('click', () => {
    if (patternInput) patternInput.value = '^\\p{Letter}+$';
    if (testInput) testInput.value = 'JisnuForm';
    if (flagVCheck) flagVCheck.checked = true;
    if (flagICheck) flagICheck.checked = true;
    evaluateRegex();
  });

  if (form && formOut) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const ok = evaluateRegex();
      if (!form.checkValidity()) {
        form.reportValidity();
        formOut.textContent = 'Form blocked by setCustomValidity() — pehle valid text daalein.';
        return;
      }
      formOut.textContent = `Safe JS Validation Passed (${ok}): "${testInput?.value ?? ''}"`;
    });
  }

  evaluateRegex();
}

function initLiveIssueRefresh(btnId, statusId, listId, repo, query) {
  const btn = document.getElementById(btnId);
  const statusEl = document.getElementById(statusId);
  const listEl = document.getElementById(listId);
  if (!btn || !listEl) return;

  btn.addEventListener('click', async () => {
    if (statusEl) statusEl.textContent = `GitHub API se ${repo} ke form issues aa rahe hain...`;
    try {
      const q = encodeURIComponent(`repo:${repo} is:issue is:open ${query}`);
      const res = await fetch(`https://api.github.com/search/issues?q=${q}&sort=updated&order=desc&per_page=5`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const items = (data.items ?? []).map((x) => ({
        repo,
        number: x.number,
        title: x.title,
        url: x.html_url,
        updated: (x.updated_at ?? '').slice(0, 10),
        hinglishNote: 'GitHub Search API se abhi fetch hua live open issue — link kholkar details padhein aur phone par test karein.'
      }));

      if (items.length > 0) {
        renderIssues(items, listEl);
        if (statusEl) statusEl.textContent = `✓ ${items.length} live ${repo} issues refresh ho gaye!`;
      } else if (statusEl) {
        statusEl.textContent = 'Koi naya issue nahi mila — curated list dikh rahi hai.';
      }
    } catch {
      if (statusEl) statusEl.textContent = 'Live fetch rate-limit/network se ruka — curated form issues dikh rahe hain.';
    }
  });
}

export function initCommunityLab() {
  initFormSubTabs();

  // Render curated form issues into the 3 sub-tab lists
  renderIssues(HTML_FORM_ISSUES, document.getElementById('html-form-issues-list'));
  renderIssues(CSS_FORM_ISSUES, document.getElementById('css-form-issues-list'));
  renderIssues(JS_FORM_ISSUES, document.getElementById('js-form-issues-list'));

  // Optional live refresh buttons per sub-tab
  initLiveIssueRefresh('refresh-html-issues-btn', 'html-issues-status', 'html-form-issues-list', 'whatwg/html', 'form');
  initLiveIssueRefresh('refresh-css-issues-btn', 'css-issues-status', 'css-form-issues-list', 'w3c/csswg-drafts', 'css-forms');
  initLiveIssueRefresh('refresh-js-issues-btn', 'js-issues-status', 'js-form-issues-list', 'tc39/ecma262', 'RegExp');

  // Initialize safe local demo forms in all 3 sub-tabs
  initHtmlFormDemo();
  initCssFormDemo();
  initJsRegexFormDemo();
}
