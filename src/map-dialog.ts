/** Load the full reference map only when requested; keep focus in the dialog. */
export function createMapDialog(modal: HTMLElement, opener: HTMLButtonElement, onChange: (open: boolean) => void) {
  const close = modal.querySelector<HTMLButtonElement>('#closeMap')!;
  const image = modal.querySelector<HTMLImageElement>('img')!;
  const status = modal.querySelector<HTMLElement>('.map-status')!;
  const retry = modal.querySelector<HTMLButtonElement>('#mapRetry')!;
  const inactive = new Map<HTMLElement, boolean>();
  let previousFocus: HTMLElement | null = null, open = false;
  function load() {
    retry.hidden = true; status.hidden = false; status.textContent = '地图加载中…';
    modal.setAttribute('aria-busy', 'true');
    image.src = image.dataset.src!;
  }
  image.addEventListener('load', () => {
    status.hidden = true; retry.hidden = true; modal.setAttribute('aria-busy', 'false');
  });
  image.addEventListener('error', () => {
    status.textContent = '地图暂时无法显示，请重试'; retry.hidden = false;
    modal.setAttribute('aria-busy', 'false');
  });
  retry.addEventListener('click', load);
  function setOpen(value: boolean) {
    if (open === value) return;
    open = value;
    if (open) {
      previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : opener;
      for (const sibling of modal.parentElement!.children) if (sibling instanceof HTMLElement && sibling !== modal) {
        inactive.set(sibling, sibling.inert); sibling.inert = true;
      }
      if (!image.getAttribute('src')) load();
    } else {
      for (const [element, wasInert] of inactive) element.inert = wasInert;
      inactive.clear();
    }
    modal.classList.toggle('show', open); modal.setAttribute('aria-hidden', String(!open));
    onChange(open);
    if (open) close.focus(); else (previousFocus?.isConnected ? previousFocus : opener).focus();
  }
  modal.addEventListener('keydown', event => {
    if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); setOpen(false); }
    if (event.key !== 'Tab') return;
    const buttons = [...modal.querySelectorAll<HTMLButtonElement>('button:not([disabled])')].filter(button => !button.hidden);
    const current = buttons.indexOf(document.activeElement as HTMLButtonElement);
    event.preventDefault(); buttons[(current + (event.shiftKey ? -1 : 1) + buttons.length) % buttons.length]?.focus();
  });
  opener.addEventListener('click', () => setOpen(true));
  close.addEventListener('click', () => setOpen(false));
  modal.addEventListener('click', event => { if (event.target === modal) setOpen(false); });
  return { setOpen };
}
