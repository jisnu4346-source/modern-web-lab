/**
 * WHATWG HTML Living Standard Interactive Lab (Hinglish Edition)
 * Covers: Invoker Commands (commandfor/command), Popover API (auto/hint/manual),
 * <dialog closedby="any"> + inert, Customizable <select>, and <search> + <details name>
 */

export function initHtmlLab() {
  const modal = document.getElementById('spec-dialog');
  const openModalBtn = document.getElementById('open-dialog-btn');
  const invokerDialogBtn = document.getElementById('invoker-dialog-btn');
  const cancelDialogBtn = document.getElementById('cancel-dialog-btn');
  const dialogForm = document.getElementById('dialog-form');
  const dialogOutput = document.getElementById('dialog-result');
  const invokerStatus = document.getElementById('invoker-status');
  const appShell = document.getElementById('app-main');

  const hasInvokerCommands = 'commandForElement' in HTMLButtonElement.prototype;
  const hasClosedBy = typeof HTMLDialogElement !== 'undefined' && 'closedBy' in HTMLDialogElement.prototype;

  if (invokerStatus) {
    invokerStatus.textContent = hasInvokerCommands
      ? '✓ Aapke browser me native commandfor/command active hai (zero-JS dialog open!).'
      : '○ Is browser me commandfor abhi nahi hai — JS fallback chal raha hai.';
  }

  const openModalWithInert = () => {
    if (!modal) return;
    if (appShell) appShell.inert = true;
    if (!modal.open) modal.showModal();
  };

  if (modal && dialogForm && dialogOutput) {
    openModalBtn?.addEventListener('click', openModalWithInert);

    // Agar browser native commandfor support karta hai toh woh khud modal kholega;
    // warna fallback handler modal open karega.
    invokerDialogBtn?.addEventListener('click', () => {
      if (!hasInvokerCommands) {
        openModalWithInert();
      } else if (appShell) {
        appShell.inert = true;
      }
    });

    cancelDialogBtn?.addEventListener('click', () => {
      modal.close('cancelled');
    });

    modal.addEventListener('close', () => {
      if (appShell) appShell.inert = false;
      const value = modal.returnValue || 'light-dismiss';
      const titleInput = dialogForm.elements.namedItem('specName');
      const specName = titleInput?.value?.trim();

      if (value === 'saved' && specName) {
        dialogOutput.textContent = `Dialog se save hua: "${specName}" (returnValue="${value}", closedBy=${hasClosedBy ? 'supported' : 'fallback'}).`;
      } else {
        dialogOutput.textContent = `Dialog band hua — returnValue="${value}" (bahar click ya Esc se bhi close test kar sakte ho).`;
      }
    });
  }

  // Customizable <select> readout
  const customSelect = document.getElementById('custom-spec-select');
  const selectOut = document.getElementById('custom-select-out');
  if (customSelect && selectOut) {
    const supportsBaseSelect = typeof CSS !== 'undefined' && CSS.supports('appearance: base-select');
    const updateSelect = () => {
      const mode = supportsBaseSelect ? 'appearance: base-select active' : 'native OS picker fallback';
      selectOut.textContent = `Selected: "${customSelect.value}" (${mode})`;
    };
    customSelect.addEventListener('change', updateSelect);
    updateSelect();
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
        matchCount.textContent = `${visible}/${items.length} specs dikh rahe hain`;
      }
    };

    searchInput.addEventListener('input', updateFilter);
    updateFilter();
  }

  // Manual Popover Toast auto-hide helper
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
