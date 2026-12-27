# AGENTS.md — Modern Web Lab Project Rules

## Core Goal & Priorities
- **Priority #1 (Forms First):** Focus on HTML, CSS, and JS features/issues related to **Forms** (`<form>`, `<label for>`, `autofocus`, `maxlength`, `<fieldset>`, validation, `field-sizing`, `:user-valid`/`:user-invalid`, `RegExp`).
- **Other Web Updates:** Keep non-form HTML/CSS/JS updates as brief, practical summaries unless requested otherwise.
- **Safe Demo Forms:** All demo forms must stay 100% client-side (no backend/DB). Use `e.preventDefault()` or `method="dialog"` and show `FormData` output locally.

## UI, Mobile & Accessibility Standards
- **Mobile-First:** Zero horizontal overflow at `390px` width (`overflow-x: clip` on `html`/`body`, `minmax(0, 1fr)` grid tracks, `min-inline-size: 0` on cards/code blocks), touch targets `>= 44px`.
- **Eye-Friendly Contrast & Accessibility:** High-contrast readable palettes (`oklch()`, `light-dark()`), semantic landmarks (`<header>`, `<nav>`, `<main>`, `<search>`, `<footer>`), explicit `<label for>`, and clear `:focus-visible` states.

## Architecture & Language
- **Zero-Build Multi-File Structure:** Standard `index.html`, `css/`, and `js/` (ES Modules). No frameworks or build steps.
- **Language:** Clean standard code/tags with natural **Hinglish** descriptions, labels, and explanations.
