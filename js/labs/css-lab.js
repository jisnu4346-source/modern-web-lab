/**
 * W3C Modern CSS Interactive Lab
 * Covers: @container interactive width control, OKLCH + color-mix() studio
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
        else cqModeLabel.textContent = '3-col editorial (≥ 560px)';
      }
    };

    widthSlider.addEventListener('input', syncContainer);
    syncContainer();
  }

  // 2. OKLCH + color-mix() real-time generator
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
