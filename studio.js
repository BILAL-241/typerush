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

/* Keep the controls compact without inventing separate copies of engine state. */
(() => {
  'use strict';
  const test = document.querySelector('.studio-home #test');
  const options = document.getElementById('studioOptions');
  const output = document.getElementById('studioSelection');
  const done = document.getElementById('studioOptionsDone');
  const breakdown = document.getElementById('studioBreakdown');
  const review = document.getElementById('studioTypedReview');
  if (!test || !options || !output) return;
  const summary = options.querySelector('summary');
  const active = key => options.querySelector('button[data-' + key + '][aria-pressed="true"]:not([disabled])');
  function updateSelection() {
    const mode = active('mode')?.textContent.trim() ?? 'Focus drill';
    const duration = active('dur')?.textContent.trim();
    const difficulty = active('diff')?.textContent.trim();
    const next = [mode, duration, difficulty].filter(Boolean).join(' · ');
    if (output.textContent !== next) output.textContent = next;
  }
  updateSelection();
  if (typeof MutationObserver === 'function') {
    const configObserver = new MutationObserver(updateSelection);
    configObserver.observe(options, { subtree:true, attributes:true, attributeFilter:['aria-pressed','disabled'] });
  }
  done?.addEventListener('click', () => {
    options.open = false;
    summary?.focus({ preventScroll:true });
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const panel = document.activeElement?.closest?.('#studioOptions[open], #studioLiveResults[open], #studioBreakdown[open]');
    if (!panel || !test.contains(panel)) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    panel.open = false;
    panel.querySelector('summary')?.focus({ preventScroll:true });
  }, true);
  if (breakdown && typeof MutationObserver === 'function') {
    const result = document.getElementById('results');
    if (result) new MutationObserver(() => { if (result.hidden) breakdown.open = false; })
      .observe(result, { attributes:true, attributeFilter:['hidden'] });
  }
  if (review && typeof MutationObserver === 'function') {
    // Legacy review is injected asynchronously before the first test action. Keep it with the result breakdown.
    const tuckReview = () => {
      const panel = test.querySelector('.typed-wrap');
      if (!panel) return false;
      if (!review.contains(panel)) review.append(panel);
      return true;
    };
    if (!tuckReview()) {
      const observer = new MutationObserver(() => { if (tuckReview()) observer.disconnect(); });
      observer.observe(test, { subtree:true, childList:true });
      setTimeout(() => observer.disconnect(), 8500);
    }
  }
})();
