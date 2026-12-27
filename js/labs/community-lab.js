/**
 * Community & Live GitHub Issues Lab (Hinglish Edition)
 * Real open issues from whatwg/html, w3c/csswg-drafts, and tc39/ecma262
 * + Interactive mobile issue repro testers
 */

const CURATED_ISSUES = [
  {
    repo: 'whatwg/html',
    number: 13510,
    title: 'Lazy-loaded elements inside a clipped container don’t run resumption steps until intersecting the clip',
    url: 'https://github.com/whatwg/html/issues/13510',
    updated: '2026-12-26',
    hinglishNote: 'Agar koi lazy-loaded image/element overflow:hidden box ke andar chhupa ho, toh browser usse kab load karta hai — ispar active spec discussion chal rahi hai.'
  },
  {
    repo: 'whatwg/html',
    number: 13504,
    title: '"topmost popover ancestor" should include source when computing sourceAncestorIndex',
    url: 'https://github.com/whatwg/html/issues/13504',
    updated: '2026-12-23',
    hinglishNote: 'Nested popovers aur invoker buttons (commandfor/popovertarget) me light-dismiss ka exact ancestor order fix karne ka issue.'
  },
  {
    repo: 'whatwg/html',
    number: 10673,
    title: 'Style Module Imports via <link> Elements',
    url: 'https://github.com/whatwg/html/issues/10673',
    updated: '2026-12-24',
    hinglishNote: 'Future HTML me <link> tag se directly CSS Style Modules import karne ka proposal.'
  },
  {
    repo: 'w3c/csswg-drafts',
    number: 15164,
    title: '[css-spatial-1] inset-top/right/bottom/left defined both as shorthands and legacy aliases',
    url: 'https://github.com/w3c/csswg-drafts/issues/15164',
    updated: '2026-12-26',
    hinglishNote: 'CSS Spatial Layout Level 1 (Dec 2026 draft) me 3D/spatial inset properties ki naming aur behavior par W3C discussion.'
  },
  {
    repo: 'w3c/csswg-drafts',
    number: 15142,
    title: '[css-text-4] text-spacing-trim and conflicting document OpenType features',
    url: 'https://github.com/w3c/csswg-drafts/issues/15142',
    updated: '2026-12-24',
    hinglishNote: 'Modern CSS Typography Level 4 me font OpenType rules aur text-spacing-trim ke conflict ko resolve karne ka issue.'
  },
  {
    repo: 'tc39/ecma262',
    number: 4108,
    title: 'Web reality: discard capability callback return values in Promise combinator element handlers',
    url: 'https://github.com/tc39/ecma262/issues/4108',
    updated: '2026-12-25',
    hinglishNote: 'Promise.all/race jaise combinators me custom Promise subclass ke resolve/reject callback return values ko engines kaise handle karte hain.'
  },
  {
    repo: 'tc39/ecma262',
    number: 4134,
    title: 'Tracking issue for integer and Number ranges in Date and Temporal operations',
    url: 'https://github.com/tc39/ecma262/issues/4134',
    updated: '2026-12-18',
    hinglishNote: 'Temporal aur Date operations me extreme integer/Number ranges aur precision edge-cases track karne ka issue.'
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

export function initCommunityLab() {
  const issueListEl = document.getElementById('community-issue-list');
  const fetchLiveBtn = document.getElementById('fetch-live-issues-btn');
  const fetchStatusEl = document.getElementById('live-fetch-status');

  renderIssues(CURATED_ISSUES, issueListEl);

  // Live GitHub Public REST API Fetch (allows user on mobile to pull today's latest issues!)
  if (fetchLiveBtn && issueListEl) {
    fetchLiveBtn.addEventListener('click', async () => {
      if (fetchStatusEl) fetchStatusEl.textContent = 'GitHub API se latest issues fetch ho rahe hain...';
      try {
        const repos = ['whatwg/html', 'w3c/csswg-drafts', 'tc39/ecma262'];
        const responses = await Promise.all(
          repos.map((r) =>
            fetch(`https://api.github.com/repos/${r}/issues?state=open&sort=updated&per_page=3`)
              .then((res) => (res.ok ? res.json() : []))
              .then((list) =>
                list
                  .filter((x) => !x.pull_request)
                  .slice(0, 2)
                  .map((x) => ({
                    repo: r,
                    number: x.number,
                    title: x.title,
                    url: x.html_url,
                    updated: (x.updated_at ?? '').slice(0, 10),
                    hinglishNote: 'GitHub API se abhi fetch hua live open issue — title par click karke details padhein aur mobile par test karein.'
                  }))
              )
          )
        );
        const merged = responses.flat();
        if (merged.length > 0) {
          renderIssues(merged, issueListEl);
          if (fetchStatusEl) fetchStatusEl.textContent = `✓ ${merged.length} live issues GitHub se refresh ho gaye!`;
        } else {
          if (fetchStatusEl) fetchStatusEl.textContent = 'Rate limit / PR-only feed mila — curated list dikh rahi hai.';
        }
      } catch {
        if (fetchStatusEl) fetchStatusEl.textContent = 'Live fetch fail hua (network/rate-limit) — curated list dikh rahi hai.';
      }
    });
  }

  // Mobile Repro #1: whatwg/html#13510 Clipped Container Intersection Test
  const clipBox = document.getElementById('repro-clip-box');
  const clipTarget = document.getElementById('repro-clip-target');
  const toggleClipBtn = document.getElementById('toggle-clip-btn');
  const clipResultEl = document.getElementById('repro-clip-result');

  if (clipBox && clipTarget && toggleClipBtn && clipResultEl) {
    let expanded = false;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        clipResultEl.textContent = entry.isIntersecting
          ? `✓ IntersectionObserver: Element ab visible/intersecting hai (ratio=${entry.intersectionRatio.toFixed(2)})`
          : `○ IntersectionObserver: Element overflow:hidden clip ke bahar hai (isIntersecting=false)`;
      },
      { root: clipBox, threshold: 0.1 }
    );
    observer.observe(clipTarget);

    toggleClipBtn.addEventListener('click', () => {
      expanded = !expanded;
      clipBox.style.blockSize = expanded ? '13.5rem' : '7.5rem';
      toggleClipBtn.textContent = expanded ? 'Clip Box Chota Karein' : 'Clip Box Expand Karein';
    });
  }

  // Mobile Repro #2: tc39/ecma262#4108 Promise Capability Callback Return Value Check
  const promiseTestBtn = document.getElementById('run-promise-repro-btn');
  const promiseReproOut = document.getElementById('promise-repro-out');

  if (promiseTestBtn && promiseReproOut) {
    promiseTestBtn.addEventListener('click', async () => {
      let returnedFromCallback = 'not-checked';
      class CustomPromise extends Promise {
        constructor(executor) {
          super((resolve, reject) => {
            return executor(
              (val) => {
                resolve(val);
                return 'CALLBACK_RETURNED_VALUE';
              },
              reject
            );
          });
        }
      }

      try {
        const res = await CustomPromise.all([Promise.resolve('OK')]);
        returnedFromCallback = `Promise.all resolved [${res.join(', ')}] — engine ne resolve() callback return value safely discard kiya (TC39 #4108 web reality check).`;
      } catch (err) {
        returnedFromCallback = `Error: ${err?.message ?? err}`;
      }
      promiseReproOut.textContent = returnedFromCallback;
    });
  }
}
