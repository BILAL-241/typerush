/* TypeRush plus: weak-key heatmap, typing certificate, comfort options and offline support. Separate file; a failure here never affects the test. */
(() => {
'use strict';
const $ = (id) => document.getElementById(id);
const get = (k, d) => { try { const v = localStorage.getItem('typerush.' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } };
const put = (k, v) => { try { localStorage.setItem('typerush.' + k, JSON.stringify(v)); } catch (e) {} };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const root = document.documentElement;
document.head.append(Object.assign(document.createElement('style'), { textContent: `
.wk{margin-top:1rem}.wk h3{margin:.2rem 0 .4rem}.chips{display:flex;flex-wrap:wrap;gap:.4rem}.ch{border:1px solid var(--line);border-radius:99px;padding:.15rem .7rem;font:600 .85rem var(--mono);background:var(--bg)}
.heat{display:flex;flex-direction:column;gap:6px;align-items:center;margin:.8rem 0}.heat div{display:flex;gap:6px}.heat i{width:38px;height:38px;display:grid;place-items:center;border-radius:8px;border:1px solid var(--line);font:600 .85rem var(--mono);font-style:normal;color:var(--ink)}
html.big{font-size:112.5%}
html.easy body,html.easy button,html.easy input,html.easy textarea{font-family:Lexend,var(--sans)!important}
html.calm *,html.calm *::before,html.calm *::after{animation:none!important;transition:none!important}html.calm .reveal{opacity:1;transform:none}html.calm canvas,html.calm .glow,html.calm .nshapes{display:none!important}
@media (max-width:520px){.heat i{width:28px;height:28px}}` }));

/* track which keys and words you miss */
const data = get('keys', { k: {}, w: {} });
let dirty = false;
const save = () => { if (!dirty) return; dirty = false; const ws = Object.entries(data.w).sort((a, b) => b[1] - a[1]).slice(0, 60); data.w = Object.fromEntries(ws); put('keys', data); };
setInterval(save, 2000); addEventListener('pagehide', save); document.addEventListener('visibilitychange', save);
document.addEventListener('keydown', (e) => {
  const inp = $('typingInput'); if (!inp || e.target !== inp || inp.readOnly || e.key.length !== 1) return;
  const cur = document.querySelector('#passage .cur'); if (!cur) return;
  const want = cur.textContent, k = want.toLowerCase(); if (!k.trim()) return;
  const r = data.k[k] || (data.k[k] = [0, 0]); r[0]++;
  if (e.key !== want) {
    r[1]++;
    const w = ((cur.closest('.word') || {}).textContent || '').toLowerCase().replace(/[^a-z']/g, '');
    if (w.length > 2) data.w[w] = (data.w[w] || 0) + 1;
  }
  dirty = true;
}, true);
const rate = (a) => a[0] >= 5 ? a[1] / a[0] : 0;
const weak = () => Object.entries(data.k).filter(([, a]) => a[0] >= 5 && a[1] > 0).sort((a, b) => rate(b[1]) - rate(a[1])).slice(0, 6);
const words = () => Object.entries(data.w).sort((a, b) => b[1] - a[1]).slice(0, 8);

/* results: weakest keys, plus a certificate button */
const res = $('results');
if (res) {
  new MutationObserver(() => {
    if (res.hidden) return; save();
    const old = res.querySelector('.wk'); if (old) old.remove();
    const w = weak(), viz = res.querySelector('.viz'); if (!w.length || !viz) return;
    const box = document.createElement('div'); box.className = 'wk';
    box.innerHTML = '<h3>Keys to practise</h3><div class="chips">' + w.map(([k, a]) => '<span class="ch">' + esc(k.toUpperCase()) + ' ' + Math.round(rate(a) * 100) + '% missed</span>').join('') + '</div>';
    viz.after(box);
  }).observe(res, { attributes: true, attributeFilter: ['hidden'] });
  const sb = $('shareBtn');
  if (sb) {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = 'Get certificate'; sb.after(b);
    b.addEventListener('click', () => {
      const name = (prompt('Name to print on your certificate:', get('name', '')) || '').trim().slice(0, 40); if (!name) return; put('name', name);
      const c = document.createElement('canvas'); c.width = 1600; c.height = 1131; const x = c.getContext('2d');
      const g = x.createLinearGradient(0, 0, 1600, 1131); g.addColorStop(0, '#0f1b3d'); g.addColorStop(1, '#2b2470'); x.fillStyle = g; x.fillRect(0, 0, 1600, 1131);
      x.strokeStyle = '#00f0ff'; x.lineWidth = 6; x.strokeRect(60, 60, 1480, 1011); x.strokeStyle = '#ff2e97'; x.lineWidth = 3; x.strokeRect(84, 84, 1432, 963);
      x.textAlign = 'center';
      const t = (s, y, font, col) => { x.font = font; x.fillStyle = col; x.fillText(s, 800, y); };
      t('TYPERUSH', 200, '600 40px sans-serif', '#00f0ff');
      t('Certificate of Typing Speed', 330, '700 86px sans-serif', '#ffffff');
      t('This certifies that', 430, '500 38px sans-serif', '#cfd6f5');
      t(name, 550, '700 100px sans-serif', '#ff2e97');
      t('typed at a net speed of', 650, '500 38px sans-serif', '#cfd6f5');
      t($('rWpm').textContent + ' WPM', 820, '700 190px sans-serif', '#ffffff');
      t('with ' + $('rAcc').textContent + ' accuracy   |   ' + new Date().toLocaleDateString(), 910, '500 40px sans-serif', '#cfd6f5');
      t('Self-timed result from the TypeRush online typing test', 990, '500 28px sans-serif', '#8e99bd');
      c.toBlob((bl) => { const a = document.createElement('a'); a.href = URL.createObjectURL(bl); a.download = 'typerush-certificate.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); });
    });
  }
}

/* stats page: weak-key heatmap and words to practise */
const sr = $('statsRoot');
if (sr) {
  const rows = ['1234567890', 'qwertyuiop', 'asdfghjkl;', 'zxcvbnm,./'];
  const cell = (k) => { const a = data.k[k], r = a && a[0] >= 3 ? a[1] / a[0] : 0; return '<i style="background:rgba(255,46,151,' + Math.min(0.95, r * 2.5).toFixed(2) + ')" title="' + esc(k.toUpperCase()) + (a ? ': ' + a[1] + ' of ' + a[0] + ' missed' : '') + '">' + esc(k.toUpperCase()) + '</i>'; };
  const card = document.createElement('div'); card.className = 'card';
  const ws = words();
  card.innerHTML = '<h2>Weak-key heatmap</h2><p class="hint">' + (Object.keys(data.k).length ? 'Redder keys are the ones you miss most often, built from every test you take on this device.' : 'Take a few tests and your most-missed keys will light up here.') + '</p><div class="heat">' + rows.map((r) => '<div>' + [...r].map(cell).join('') + '</div>').join('') + '</div>' + (ws.length ? '<h3>Words to practise</h3><div class="chips">' + ws.map(([w, n]) => '<span class="ch">' + esc(w) + ' x' + n + '</span>').join('') + '</div>' : '');
  sr.after(card);
}

/* comfort options added to the settings panel */
const A = Object.assign({ big: false, easy: false, calm: false }, get('a11y', {}));
const applyA = () => {
  root.classList.toggle('big', A.big); root.classList.toggle('easy', A.easy); root.classList.toggle('calm', A.calm);
  if (A.easy && !$('lexend')) { const l = document.createElement('link'); l.id = 'lexend'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Lexend:wght@400;600;700&display=swap'; document.head.append(l); }
  put('a11y', A);
};
applyA();
const addPanel = (p) => {
  if (p.querySelector('[data-a]')) return;
  const h = document.createElement('div');
  h.innerHTML = '<p class="hint" style="margin:.6rem 0 .2rem">Comfort</p>' + [['big', 'Larger text'], ['easy', 'Easy-read font'], ['calm', 'Reduce motion']].map((t) => '<label class="tg"><input type="checkbox" data-a="' + t[0] + '"' + (A[t[0]] ? ' checked' : '') + '> ' + t[1] + '</label>').join('');
  p.append(h);
  p.addEventListener('change', (e) => { const a = e.target.dataset && e.target.dataset.a; if (a) { A[a] = e.target.checked; applyA(); } });
};
const find = () => { const p = document.querySelector('.spanel'); if (p) addPanel(p); return !!p; };
if (!find()) { const mo = new MutationObserver(() => { if (find()) mo.disconnect(); }); mo.observe(document.body, { childList: true }); }

/* offline support */
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('/sw.js').catch(() => {});
})();
