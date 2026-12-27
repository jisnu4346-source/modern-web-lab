# Modern Web Lab

An interactive, zero-build web playground showcasing the latest **WHATWG HTML Living Standard**, **W3C Modern CSS**, and **ECMAScript (ES2024/ES2025) + Web Components** features — structured with clean multi-file standards so it runs anywhere (GitHub Pages, Termux, Acode, or desktop browsers).

## Project Structure

```text
modern-web-lab/
├── index.html              # Semantic HTML5 + WHATWG top-layer controls
├── css/
│   ├── tokens.css          # @layer cascade layers, light-dark(), oklch(), color-mix()
│   ├── base.css            # Modern CSS nesting, logical properties, fluid typography
│   └── components.css      # @container queries, :has(), @starting-style, ::view-transition
└── js/
    ├── app.js              # ES module entry, live browser checkup, View Transitions tabs
    └── labs/
        ├── html-lab.js     # Popover API, <dialog> + inert, <search> filtering
        ├── css-lab.js      # Interactive @container resizer & OKLCH color-mix studio
        └── js-lab.js       # Shadow DOM Web Component, Object.groupBy, Set methods, Intl
```

## Standards Demonstrated

- **WHATWG HTML Living Standard:** `popover="auto" | "manual"`, `popovertarget`, `<dialog>` with `method="dialog"` & `returnValue`, `inert` background locking, exclusive `<details name="...">` accordions, `<search>` landmark, and `<output>`.
- **W3C CSS:** `@layer`, `light-dark()`, `oklch()`, `color-mix()`, `@container` queries, `:has()` relational parent selector, `@starting-style` + `transition-behavior: allow-discrete`, CSS nesting, and View Transitions (`::view-transition-*`).
- **Modern JavaScript:** Native ES Modules, Custom Elements (`<spec-badge>`) with Shadow DOM & `<slot>`, `Object.groupBy()`, `Set.prototype.intersection()` / `difference()`, `structuredClone()`, and `Intl` formatters.

## Run Locally (Termux / Mobile / PC)

Because this uses native ES Modules (`<script type="module">`), serve it over HTTP rather than `file://`:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in Chrome or Safari.
