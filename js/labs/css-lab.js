/**
 * W3C Modern CSS Interactive Lab (Hinglish Edition)
 * Covers: @container queries, CSS Anchor Positioning, CSS if() + sibling-index(), OKLCH + color-mix()
 */

export function initCssLab() {
  // 1. @container query live width slider
  const widthSlider = document.getElementById('cq-width-slider');
  const widthValue = document.getElementById('cq-width-value');
  const cqStage = document.getElementById('cq-stage');
  const cqModeLabel = document.getElementById('cq-mode-label');

  if (widthSlider && cqStage) {
    const syncContainer = () => {
      const px = Number(widthSlider.value);
      cqStage.style.setProperty('--box-width', `${px}px`);
      if (widthValue) widthValue.textContent = `${px}px`;

      if (cqModeLabel) {
        if (px < 420) cqModeLabel.textContent = '1-col stacked (< 420px)';
        else if (px < 560) cqModeLabel.textContent = '2-col split (420px–559px)';
        else cqModeLabel.textContent = '3-col wide (≥ 560px)';
      }
    };

    widthSlider.addEventListener('input', syncContainer);
    syncContainer();
  }

  // 2. CSS if() + sibling-index() interactive density toggle
  const densityBtn = document.getElementById('toggle-if-density-btn');
  const ifDemoBox = document.getElementById('if-demo-box');
  const ifSupportNote = document.getElementById('if-support-note');

  if (ifSupportNote && typeof CSS !== 'undefined') {
    const hasIf = CSS.supports('padding: if(style(--density: compact): 0.5rem; else: 1rem)');
    const hasSibling = CSS.supports('block-size: calc(sibling-index() * 1rem)');
    ifSupportNote.textContent = `if(): ${hasIf ? '✓ Native' : '○ Fallback'} | sibling-index(): ${hasSibling ? '✓ Native' : '○ Fallback'}`;
  }

  if (densityBtn && ifDemoBox) {
    densityBtn.addEventListener('click', () => {
      const next = ifDemoBox.dataset.density === 'compact' ? 'airy' : 'compact';
      ifDemoBox.dataset.density = next;
      densityBtn.textContent = `Density: ${next === 'compact' ? 'Compact' : 'Airy'} (Toggle)`;
    });
  }

  // 3. CSS Anchor Positioning status check
  const anchorStatus = document.getElementById('anchor-support-note');
  if (anchorStatus && typeof CSS !== 'undefined') {
    const hasAnchor = CSS.supports('anchor-name: --lab-anchor');
    anchorStatus.textContent = hasAnchor
      ? '✓ Aapke browser me native CSS Anchor Positioning active hai!'
      : '○ Is browser me Anchor Positioning abhi missing/partial hai (normal layout fallback dikh raha hai).';
  }

  // 4. OKLCH + color-mix() real-time generator
  const hueSlider = document.getElementById('oklch-hue-slider');
  const mixSlider = document.getElementById('oklch-mix-slider');
  const hueOut = document.getElementById('oklch-hue-value');
  const mixOut = document.getElementById('oklch-mix-value');
  const swatchBase = document.getElementById('swatch-base');
  const swatchMix = document.getElementById('swatch-mix');
  const swatchDark = document.getElementById('swatch-dark');
  const cssCodeOut = document.getElementById('oklch-live-code');

  if (hueSlider && mixSlider) {
    const syncColors = () => {
      const hue = Number(hueSlider.value);
      const mixPct = Number(mixSlider.value);
      const baseColor = `oklch(0.56 0.15 ${hue})`;
      const mixedColor = `color-mix(in oklch, ${baseColor} ${mixPct}%, white)`;
      const shadeColor = `color-mix(in oklch, ${baseColor} 78%, black)`;

      if (hueOut) hueOut.textContent = `${hue}deg`;
      if (mixOut) mixOut.textContent = `${mixPct}%`;

      if (swatchBase) swatchBase.style.background = baseColor;
      if (swatchMix) swatchMix.style.background = mixedColor;
      if (swatchDark) swatchDark.style.background = shadeColor;

      if (cssCodeOut) {
        cssCodeOut.textContent =
`--brand: ${baseColor};
--tint: ${mixedColor};
--shade: ${shadeColor};`;
      }
    };

    hueSlider.addEventListener('input', syncColors);
    mixSlider.addEventListener('input', syncColors);
    syncColors();
  }
}
