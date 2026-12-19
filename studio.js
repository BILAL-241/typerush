/* Homepage-only mobile menu. Other pages keep the existing footer navigation. */
(() => {
  'use strict';
  const head = document.querySelector('.studio-home header.site');
  if (!head || typeof window.matchMedia !== 'function') return;
  const button = head.querySelector('.studio-menu-toggle');
  const panel = head.querySelector('#studioNavPanel');
  if (!button || !panel || head.querySelector('.navtoggle') || document.documentElement.classList.contains('navjs')) return;
  const mobile = matchMedia('(max-width: 760px)');
  let open = false;

  function render() {
    if (!mobile.matches) open = false;
    button.hidden = !mobile.matches;
    button.setAttribute('aria-expanded', String(mobile.matches && open));
    panel.hidden = mobile.matches && !open;
  }

  function close(restoreFocus) {
    if (!open) return;
    open = false;
    render();
    if (restoreFocus) button.focus({ preventScroll: true });
  }

  head.classList.add('studio-nav-ready');
  render();
  if (mobile.addEventListener) mobile.addEventListener('change', () => {
    const hadPanelFocus = panel.contains(document.activeElement);
    render();
    if (mobile.matches && hadPanelFocus && panel.hidden) button.focus({ preventScroll:true });
  });
  else if (mobile.addListener) mobile.addListener(render);

  button.addEventListener('click', () => { open = !open; render(); });
  panel.addEventListener('click', e => {
    if (e.target.closest?.('a[href]')) close(false);
  });
  document.addEventListener('click', e => {
    if (open && !head.contains(e.target)) close(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || !open || !head.contains(document.activeElement)) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    close(true);
  }, true);
})();
