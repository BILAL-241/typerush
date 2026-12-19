/* TypeRush extras: live speed graph, streak counter and achievement badges. Loaded by fx.js; a failure here never affects the test. */
(() => {
'use strict';
const $ = (id) => document.getElementById(id);
const get = (k, d) => { try { const v = localStorage.getItem('typerush.' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } };
const put = (k, v) => { try { localStorage.setItem('typerush.' + k, JSON.stringify(v)); } catch (e) {} };
const today = () => { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
const BADGES = [
  ['first', '🎯', 'First test', 'Finish any test'],
  ['w30', '🐢', '30 WPM', 'Reach 30 WPM'],
  ['w50', '🚀', '50 WPM', 'Reach 50 WPM'],
  ['w70', '⚡', '70 WPM', 'Reach 70 WPM'],
  ['acc95', '🎖', 'Sharp', '95% accuracy at 20+ WPM'],
  ['perfect', '💎', 'Flawless', '100% accuracy at 20+ WPM'],
  ['t10', '🔟', 'Regular', 'Finish 10 tests'],
  ['s3', '🔥', '3-day streak', 'Practise 3 days in a row'],
  ['s7', '🏆', '7-day streak', 'Practise 7 days in a row']
];
document.head.append(Object.assign(document.createElement('style'), { textContent:
  '.fire{font-weight:700;font-size:.9rem;background:var(--card);border:1px solid var(--line);border-radius:99px;padding:.3rem .7rem;white-space:nowrap}' +
  '.spark{margin:.75rem 0;background:var(--bg);border-radius:12px;padding:.5rem .75rem}.spark p{margin:0 0 .25rem}.spark svg{width:100%;height:70px;display:block}' +
  '.toast{position:fixed;right:1rem;bottom:1rem;z-index:40;display:flex;gap:.7rem;align-items:center;background:var(--card);color:var(--ink);border:1px solid var(--accent);border-radius:14px;padding:.7rem 1rem;box-shadow:0 12px 30px rgba(91,75,255,.35);animation:pop .5s cubic-bezier(.2,.9,.3,1.3),tfade .5s 4s forwards}.toast b{font-size:1.8rem}@keyframes tfade{to{opacity:0;transform:translateY(12px)}}' +
  '.badges{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:.75rem;margin-top:.75rem}.bd{text-align:center;padding:.8rem;border:1px solid var(--line);border-radius:14px;background:var(--bg);transition:transform .3s}.bd:hover{transform:translateY(-4px)}.bd span{font-size:2rem;display:block}.bd small{color:var(--muted);display:block}.bd.off{opacity:.45;filter:grayscale(1)}' }));

/* streak pill in the header */
let st = get('streak', { d: 0, n: 0 });
const live = () => (st.d === today() || st.d === today() - 1) ? st.n : 0;
const tools = document.querySelector('.tools');
let pill = null;
if (tools) { pill = document.createElement('span'); pill.className = 'fire'; pill.title = 'Days practised in a row'; tools.prepend(pill); }
const showStreak = () => { if (pill) pill.textContent = '🔥 ' + live(); };
showStreak();

function toast(b) {
  const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status');
  t.innerHTML = '<b>' + b[1] + '</b><span><strong>Badge unlocked: ' + b[2] + '</strong><br><small>' + b[3] + '</small></span>';
  document.body.append(t); setTimeout(() => t.remove(), 4600);
}

function record(wpm, acc) {
  const t = today();
  if (st.d !== t) { st = { d: t, n: st.d === t - 1 ? st.n + 1 : 1 }; put('streak', st); }
  showStreak();
  const have = get('ach', []), cnt = get('count', 0) + 1; put('count', cnt);
  const ok = { first: true, w30: wpm >= 30, w50: wpm >= 50, w70: wpm >= 70, acc95: acc >= 95 && wpm >= 20, perfect: acc === 100 && wpm >= 20, t10: cnt >= 10, s3: st.n >= 3, s7: st.n >= 7 };
  const fresh = BADGES.filter((b) => ok[b[0]] && !have.includes(b[0]));
  if (!fresh.length) return;
  put('ach', have.concat(fresh.map((b) => b[0])));
  fresh.forEach((b, i) => setTimeout(() => toast(b), i * 1500));
}
const res = $('results');
if (res) new MutationObserver(() => { if (!res.hidden) record(+$('rWpm').textContent || 0, parseInt($('rAcc').textContent, 10) || 0); }).observe(res, { attributes: true, attributeFilter: ['hidden'] });

/* live speed graph under the progress bar */
const bar = document.querySelector('.progress'), inp = $('typingInput');
if (bar && inp) {
  const box = document.createElement('div'); box.className = 'spark';
  box.innerHTML = '<p class="hint">Live speed (WPM)</p><svg viewBox="0 0 300 60" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b4bff" stop-opacity=".45"/><stop offset="1" stop-color="#5b4bff" stop-opacity="0"/></linearGradient></defs><path id="sa" fill="url(#sg)"/><polyline id="sl" fill="none" stroke="#5b4bff" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg>';
  bar.after(box);
  let pts = [];
  const draw = () => {
    const n = pts.length, mx = Math.max(40, ...pts);
    const xy = pts.map((v, i) => (n < 2 ? 0 : i / (n - 1) * 300).toFixed(1) + ',' + (58 - v / mx * 54).toFixed(1));
    $('sl').setAttribute('points', xy.join(' '));
    $('sa').setAttribute('d', n < 2 ? '' : 'M0,60 L' + xy.join(' L') + ' L300,60Z');
  };
  setInterval(() => {
    if (!inp.value.length) { if (pts.length) { pts = []; draw(); } return; }
    if (inp.readOnly || !res.hidden) return;
    pts.push(+$('wpm').textContent || 0); draw();
  }, 1000);
}

/* badge shelf on the stats page */
const root = $('statsRoot');
if (root) {
  const have = get('ach', []), card = document.createElement('div'); card.className = 'card';
  card.innerHTML = '<h2>Achievements</h2><p class="hint">' + have.length + ' of ' + BADGES.length + ' unlocked. Current streak: ' + live() + ' day(s).</p><div class="badges">' + BADGES.map((b) => '<div class="bd' + (have.includes(b[0]) ? '' : ' off') + '"><span>' + b[1] + '</span><strong>' + b[2] + '</strong><small>' + b[3] + '</small></div>').join('') + '</div>';
  root.after(card);
}
})();

/* footer lives in its own file for the same reason */
document.head.append(Object.assign(document.createElement('script'), { src: 'footer.js', defer: true }));
