/* TypeRush more: settings panel, focus mode, page transitions, result card download, back-to-top, click bursts. Separate file; a failure here never affects the test. */
(() => {
'use strict';
const $ = (id) => document.getElementById(id);
const get = (k, d) => { try { const v = localStorage.getItem('typerush.' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } };
const put = (k, v) => { try { localStorage.setItem('typerush.' + k, JSON.stringify(v)); } catch (e) {} };
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const prefs = Object.assign({ accent: 0, zen: true, letters: true, glow: true }, get('prefs', {}));
const ACC = [['Violet', '#5b4bff', '#22c7e8'], ['Ocean', '#0a84d6', '#19c3b1'], ['Rose', '#e0457b', '#ff9a3c'], ['Emerald', '#1a9a6c', '#2bb8e0'], ['Ember', '#d9480f', '#f2b01e']];
document.head.append(Object.assign(document.createElement('style'), { textContent: `
body{animation:pin .45s ease-out}@keyframes pin{from{opacity:0}}
body.leave{opacity:0;transition:opacity .25s}
.noletters #fieldcv,.noglow .glow{display:none}
.gear{position:fixed;left:1rem;bottom:1rem;z-index:45;width:2.8rem;height:2.8rem;border-radius:50%;padding:0;font-size:1.3rem;box-shadow:var(--shadow)}
.gear:hover:not(:disabled){transform:rotate(90deg)}
.spanel{position:fixed;left:1rem;bottom:4.6rem;z-index:45;width:min(260px,calc(100vw - 2rem));background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:16px;padding:1rem;box-shadow:0 20px 50px rgba(15,27,61,.25);animation:pop .3s cubic-bezier(.2,.9,.3,1.3)}
.spanel h4{margin:0 0 .4rem}.spanel .hint{margin:0 0 .4rem}
.sw{display:flex;gap:.5rem;margin-bottom:.8rem}.sw button{width:2rem;height:2rem;padding:0;border-radius:50%}.sw button.on{outline:3px solid var(--ink);outline-offset:2px}
.tg{display:flex;gap:.5rem;align-items:center;padding:.25rem 0;cursor:pointer}
body.zen header.site,body.zen footer.site,body.zen main>:not(#test),body.zen .gear{opacity:.12!important}
.hero,.marq,.gear{transition:opacity .5s}header.site{transition:box-shadow .25s,opacity .5s}
.totop{position:fixed;right:1rem;bottom:4.6rem;width:44px;height:44px;padding:0;border-radius:50%;display:grid;place-items:center;z-index:44;opacity:0;pointer-events:none;transition:opacity .3s,transform .15s}
.totop.show{opacity:1;pointer-events:auto}.totop svg{position:absolute;inset:0}
.bst{position:fixed;width:6px;height:6px;margin:-3px;border-radius:50%;background:var(--accent2);pointer-events:none;z-index:60;animation:bst .55s ease-out forwards}
@keyframes bst{to{transform:rotate(var(--a)) translateX(38px) scale(.2);opacity:0}}` }));

/* settings panel: accent colour and effect switches */
const apply = () => {
  const r = document.documentElement.style, a = ACC[prefs.accent] || ACC[0];
  if (prefs.accent) { r.setProperty('--accent', a[1]); r.setProperty('--accent2', a[2]); r.setProperty('--accent-ink', '#fff'); }
  else ['--accent', '--accent2', '--accent-ink'].forEach((p) => r.removeProperty(p));
  document.body.classList.toggle('noletters', !prefs.letters); document.body.classList.toggle('noglow', !prefs.glow);
  put('prefs', prefs);
};
const gear = document.createElement('button'); gear.className = 'gear'; gear.type = 'button'; gear.textContent = '⚙'; gear.setAttribute('aria-label', 'Settings'); gear.setAttribute('aria-expanded', 'false');
const panel = document.createElement('div'); panel.className = 'spanel'; panel.hidden = true;
panel.innerHTML = '<h4>Make it yours</h4><p class="hint">Accent colour</p><div class="sw">' + ACC.map((a, i) => '<button type="button" data-i="' + i + '" aria-label="' + a[0] + '" style="background:linear-gradient(135deg,' + a[1] + ',' + a[2] + ')"></button>').join('') + '</div>' + [['zen', 'Focus mode while typing'], ['letters', 'Floating letters'], ['glow', 'Cursor glow']].map((t) => '<label class="tg"><input type="checkbox" data-k="' + t[0] + '"> ' + t[1] + '</label>').join('');
document.body.append(gear, panel);
const sync = () => { panel.querySelectorAll('input').forEach((i) => { i.checked = !!prefs[i.dataset.k]; }); panel.querySelectorAll('.sw button').forEach((b) => b.classList.toggle('on', +b.dataset.i === prefs.accent)); };
panel.addEventListener('click', (e) => { const b = e.target.closest('.sw button'); if (b) { prefs.accent = +b.dataset.i; apply(); sync(); } });
panel.addEventListener('change', (e) => { const k = e.target.dataset.k; if (k) { prefs[k] = e.target.checked; apply(); } });
const shut = () => { panel.hidden = true; gear.setAttribute('aria-expanded', 'false'); };
gear.addEventListener('click', () => { panel.hidden = !panel.hidden; gear.setAttribute('aria-expanded', String(!panel.hidden)); });
document.addEventListener('click', (e) => { if (!panel.hidden && !e.target.closest('.spanel,.gear')) shut(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') shut(); });
apply(); sync();

/* focus mode: everything but the test fades while you type */
const inp = $('typingInput'), res = $('results');
if (inp && res) {
  const z = () => document.body.classList.toggle('zen', prefs.zen && inp.value.length > 0 && res.hidden);
  inp.addEventListener('input', z);
  new MutationObserver(z).observe(res, { attributes: true, attributeFilter: ['hidden'] });
  document.addEventListener('click', () => setTimeout(z, 0));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setTimeout(z, 0); });
}

/* smooth fade between pages */
if (!calm) {
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.target || a.origin !== location.origin || a.pathname === location.pathname) return;
    e.preventDefault(); document.body.classList.add('leave'); setTimeout(() => { location.href = a.href; }, 250);
  });
  addEventListener('pageshow', () => document.body.classList.remove('leave'));
}

/* download a shareable result card as an image */
const acts = document.querySelector('#results .actions'), shareBtn = $('shareBtn');
if (acts && shareBtn) {
  const d = document.createElement('button'); d.type = 'button'; d.textContent = 'Download card'; shareBtn.after(d);
  d.addEventListener('click', () => {
    const c = document.createElement('canvas'); c.width = 1200; c.height = 630; const x = c.getContext('2d');
    const g = x.createLinearGradient(0, 0, 1200, 630); g.addColorStop(0, '#0f1b3d'); g.addColorStop(1, '#2b2470'); x.fillStyle = g; x.fillRect(0, 0, 1200, 630);
    const ac = getComputedStyle(document.documentElement).getPropertyValue('--accent2').trim() || '#22c7e8';
    x.fillStyle = ac; x.fillRect(80, 70, 64, 64); x.fillStyle = '#0f1b3d'; x.font = '700 44px sans-serif'; x.fillText('T', 100, 118);
    x.fillStyle = '#fff'; x.font = '700 46px sans-serif'; x.fillText('TypeRush', 164, 118);
    const num = $('rWpm').textContent; x.font = '700 260px sans-serif'; const w = x.measureText(num).width; x.fillText(num, 80, 400);
    x.fillStyle = ac; x.font = '600 56px sans-serif'; x.fillText('WPM', 110 + w, 400);
    x.fillStyle = '#cfd6f5'; x.font = '600 42px sans-serif'; x.fillText('Accuracy ' + $('rAcc').textContent + '   |   ' + $('rTime').textContent + '   |   ' + new Date().toLocaleDateString(), 80, 500);
    x.fillStyle = '#8e99bd'; x.font = '500 30px sans-serif'; x.fillText('Test your typing speed for free on TypeRush', 80, 575);
    c.toBlob((b) => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'typerush-result.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); });
  });
}

/* back to top with a progress ring */
const top = document.createElement('button'); top.type = 'button'; top.className = 'totop'; top.setAttribute('aria-label', 'Back to top');
top.innerHTML = '<svg viewBox="0 0 36 36" width="44" height="44" aria-hidden="true"><circle cx="18" cy="18" r="16" fill="none" stroke="var(--line)" stroke-width="3"/><circle id="ring" cx="18" cy="18" r="16" fill="none" stroke="var(--accent)" stroke-width="3" stroke-dasharray="100.5" stroke-dashoffset="100.5" stroke-linecap="round" transform="rotate(-90 18 18)"/></svg><span>↑</span>';
document.body.append(top);
addEventListener('scroll', () => { const m = document.documentElement.scrollHeight - innerHeight; top.classList.toggle('show', scrollY > 500); $('ring').setAttribute('stroke-dashoffset', 100.5 * (1 - (m > 0 ? scrollY / m : 0))); }, { passive: true });
top.addEventListener('click', () => scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }));

/* click sparks and a friendly tab title */
if (!calm) document.addEventListener('pointerdown', (e) => {
  if (e.target.closest('input,textarea,.spanel,.gear')) return;
  for (let i = 0; i < 8; i++) { const s = document.createElement('i'); s.className = 'bst'; s.style.cssText = 'left:' + e.clientX + 'px;top:' + e.clientY + 'px;--a:' + i * 45 + 'deg'; document.body.append(s); setTimeout(() => s.remove(), 600); }
});
const T = document.title;
document.addEventListener('visibilitychange', () => { document.title = document.hidden ? 'Come back and type! ⌨' : T; });
})();
