/* Legacy links and presets that used the old homepage still open the test. */
(() => {
  'use strict';
  if (location.pathname !== '/' && location.pathname !== '/welcome.html') return;
  const query = new URLSearchParams(location.search);
  const testAnchor = ['#test', '#practice'].includes(location.hash);
  const testPreset = ['mode', 'dur', 'diff', 'drill'].some(key => query.has(key));
  if (testAnchor || testPreset) location.replace('/index.html' + location.search + location.hash);
})();
