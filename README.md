# Modern Web Lab (Hinglish Edition)

An interactive, zero-build web playground showcasing the latest **WHATWG HTML Living Standard**, **W3C Modern CSS**, and **TC39 ECMAScript (ES2025/ES2026 + Temporal)** features — explained in Hinglish with live mobile compatibility checkup and open GitHub spec issue repro testers.

## Project Structure

```text
modern-web-lab/
├── index.html
├── css/
│   ├── tokens.css              # @layer, color-scheme, light-dark(), oklch(), color-mix()
│   ├── base.css                # CSS nesting, logical properties, fluid typography
│   └── components.css          # @container, :has(), Anchor Positioning, if(), sibling-index()
└── js/
    ├── app.js                  # ES modules entry, 16-point browser checkup, View Transitions
    └── labs/
        ├── html-lab.js         # commandfor, popover="auto|hint|manual", <dialog closedby>, base-select
        ├── css-lab.js          # Anchor Positioning, if(), sibling-index(), @container, OKLCH
        ├── js-lab.js           # Temporal API, RegExp.escape(), Iterator Helpers, Error.isError(), Web Component
        └── community-lab.js    # Live WHATWG/W3C/TC39 GitHub issues & mobile repro testers
```

## Run Locally (Termux / Mobile / PC)

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000` in Chrome or Safari.
