/* Homepage-only mobile menu. Other pages keep the existing footer navigation. */
(() => {
  'use strict';
  const head = document.querySelector('.studio-home header.site');
  if (!head || typeof window.matchMedia !== 'function') return;
  const button = head.querySelector('.studio-menu-toggle');
  const panel = head.querySelector('#studioNavPanel');
  if (!button || !panel || head.querySelector('.navtoggle') || document.documentElement.classList.contains('navjs')) return;
  const mobile = matchMedia('(max-width: 1049px)');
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
  const result = document.getElementById('results');
  const wordReview = document.getElementById('studioWrongWords');
  const wordReviewLive = document.getElementById('studioWrongWordsLive');
  const wordReviewFinished = document.getElementById('finishedWrongWords');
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
  if (result && typeof MutationObserver === 'function') {
    // Reparent the one live comparison on completion; reset returns it to Live results.
    const updateReport = () => {
      if (result.hidden && breakdown) breakdown.open = false;
      const target = result.hidden ? wordReviewLive : wordReviewFinished;
      if (target && wordReview && wordReview.parentNode !== target) target.append(wordReview);
    };
    updateReport();
    new MutationObserver(updateReport).observe(result, { attributes:true, attributeFilter:['hidden'] });
  }
})();
