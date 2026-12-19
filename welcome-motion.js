/* Limit decorative motion to the first time each block enters the viewport. */
(() => {
  'use strict';
  if (!window.matchMedia || !window.matchMedia('(prefers-reduced-motion: no-preference)').matches
    || !('IntersectionObserver' in window)) return;

  const targets = document.querySelectorAll('[data-welcome-motion]');
  if (!targets.length) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in-view');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.16 });
  targets.forEach(target => observer.observe(target));
})();
