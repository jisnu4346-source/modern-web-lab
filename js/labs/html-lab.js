/**
 * WHATWG HTML Living Standard Interactive Lab
 * Covers: <dialog> modal + returnValue + inert, Popover API, and <search> filtering
 */

export function initHtmlLab() {
  const modal = document.getElementById('spec-dialog');
  const openModalBtn = document.getElementById('open-dialog-btn');
  const cancelDialogBtn = document.getElementById('cancel-dialog-btn');
  const dialogForm = document.getElementById('dialog-form');
  const dialogOutput = document.getElementById('dialog-result');
  const appShell = document.getElementById('app-main');

  if (modal && openModalBtn && dialogForm && dialogOutput) {
    openModalBtn.addEventListener('click', () => {
      // Lock background via WHATWG `inert` attribute during modal interaction
      if (appShell) appShell.inert = true;
      modal.showModal();
    });

    cancelDialogBtn?.addEventListener('click', () => {
      modal.close('cancelled');
    });

    modal.addEventListener('close', () => {
      if (appShell) appShell.inert = false;
      const value = modal.returnValue || 'dismissed';
      const titleInput = dialogForm.elements.namedItem('specName');
      const specName = titleInput?.value?.trim();

      if (value === 'saved' && specName) {
        dialogOutput.textContent = `Saved via <dialog> form: "${specName}" (returnValue="${value}").`;
      } else {
        dialogOutput.textContent = `Dialog closed with returnValue="${value}".`;
      }
    });
  }

  // Native <search> landmark live filter for exclusive <details name="whatwg-faq">
  const searchInput = document.getElementById('whatwg-search');
  const items = Array.from(document.querySelectorAll('#whatwg-accordion .spec-details'));
  const matchCount = document.getElementById('search-match-count');

  if (searchInput && items.length > 0) {
    const updateFilter = () => {
      const query = searchInput.value.trim().toLowerCase();
      let visible = 0;

      for (const item of items) {
        const text = item.textContent?.toLowerCase() ?? '';
        const matched = !query || text.includes(query);
        item.hidden = !matched;
        if (matched) visible++;
      }

      if (matchCount) {
        matchCount.textContent = `${visible}/${items.length} specs`;
      }
    };

    searchInput.addEventListener('input', updateFilter);
    updateFilter();
  }

  // Manual Popover Toast auto-hide helper (optional progressive enhancement)
  const toast = document.getElementById('manual-toast');
  const toastBtn = document.getElementById('show-toast-btn');
  let toastTimer = null;

  if (toast && toastBtn && typeof toast.showPopover === 'function') {
    toastBtn.addEventListener('click', () => {
      toast.showPopover();
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        if (toast.matches(':popover-open')) {
          toast.hidePopover();
        }
      }, 3200);
    });
  }
}
