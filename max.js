/* TypeRush max: 3 and 5 minute lengths, link presets, lesson drills, ghost race, practice calendar, shortcuts panel, key sound packs, levels and XP. Separate file; a failure here never affects the test. */
(() => {
'use strict';
const $ = (id) => document.getElementById(id);
const get = (k, d) => { try { const v = localStorage.getItem('typerush.' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } };
const put = (k, v) => { try { localStorage.setItem('typerush.' + k, JSON.stringify(v)); } catch (e) {} };
document.head.append(Object.assign(document.createElement('style'), { textContent: `
#passage [data-ghost]{outline:2px dashed var(--accent2);outline-offset:-2px;border-radius:3px}
#ghostInfo{margin:-.4rem 0 .6rem;min-height:1.4em}
.cal{display:grid;grid-auto-flow:column;grid-template-rows:repeat(7,14px);gap:4px;overflow-x:auto;padding:.4rem 0}.cal i{width:14px;height:14px;border-radius:3px;background:color-mix(in srgb,var(--accent) calc(var(--a,0)*100%),var(--line))}
.kmodal{position:fixed;inset:0;z-index:70;display:grid;place-items:center;background:rgba(0,0,0,.6)}.kmodal>div{background:var(--card);color:var(--ink);border:1px solid var(--accent);border-radius:16px;padding:1.25rem 1.5rem;max-width:420px;width:calc(100% - 2rem);box-shadow:0 0 40px rgba(255,46,151,.3);animation:pop .3s}.kmodal dl{display:grid;grid-template-columns:auto 1fr;gap:.5rem 1rem;margin:.8rem 0 0}.kmodal dd{margin:0;color:var(--muted)}
.lv{font-weight:700;font-size:.9rem;background:var(--card);border:1px solid var(--line);border-radius:99px;padding:.3rem .7rem;white-space:nowrap}
.spanel select{background:var(--bg);color:var(--ink);border:1px solid var(--line);border-radius:8px;padding:.3rem;font:inherit;max-width:100%}` }));
const key = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const inp = $('typingInput'), res = $('results'), bar = document.querySelector('.progress');

/* levels and XP: every finished test earns XP from speed and accuracy */
const TITLES = ['Rookie', 'Typist', 'Speedster', 'Hacker', 'Pro', 'Master', 'Legend'];
let xp = get('xp', 0);
const lv = (x) => Math.floor(Math.sqrt(x / 40)) + 1, title = (l) => TITLES[Math.min(l - 1, 6)];
const tools = document.querySelector('.tools'); let chip = null;
if (tools) { chip = document.createElement('span'); chip.className = 'lv'; chip.title = 'Your typing level'; tools.prepend(chip); }
const showLv = () => { if (chip) chip.textContent = 'Lv ' + lv(xp) + ' ' + title(lv(xp)); };
showLv();
const addXp = (n) => {
  const before = lv(xp); xp += n; put('xp', xp); showLv();
  if (lv(xp) > before) setTimeout(() => { const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.innerHTML = '<b>&#11088;</b><span><strong>Level up! Level ' + lv(xp) + ': ' + title(lv(xp)) + '</strong></span>'; document.body.append(t); setTimeout(() => t.remove(), 4600); }, 1800);
};

/* key sound packs: swaps the built-in beep for another sound when a pack is chosen (the Sound button must be on) */
const PACKS = [['classic', 'Classic beep'], ['click', 'Mechanical click'], ['soft', 'Soft tap'], ['arcade', 'Arcade'], ['bubble', 'Bubble pop']];
let pack = get('pack', 'classic');
const AC = window.AudioContext || window.webkitAudioContext, orig = AC && AC.prototype.createOscillator;
if (AC) {
  const tone = (c, type, f0, f1, d, v) => { const o = orig.call(c), g = c.createGain(), t = c.currentTime; o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + d + 0.02); };
  const noise = (c, d, v) => { const n = Math.floor(c.sampleRate * d), b = c.createBuffer(1, n, c.sampleRate), a = b.getChannelData(0); for (let i = 0; i < n; i++) a[i] = (Math.random() * 2 - 1) * (1 - i / n); const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; g.gain.value = v; s.connect(g); g.connect(c.destination); s.start(); };
  const voice = (c, p, bad) => {
    if (bad) return tone(c, 'sawtooth', 150, 90, 0.09, 0.05);
    if (p === 'click') { noise(c, 0.03, 0.25); tone(c, 'triangle', 160, 70, 0.05, 0.08); }
    else if (p === 'soft') tone(c, 'sine', 700 + Math.random() * 120, 500, 0.06, 0.06);
    else if (p === 'arcade') tone(c, 'square', 520 + Math.random() * 60, 520, 0.04, 0.03);
    else if (p === 'bubble') tone(c, 'sine', 320, 720, 0.07, 0.07);
  };
  AC.prototype.createOscillator = function () {
    const o = orig.call(this);
    if (pack === 'classic') return o;
    o.start = () => { try { voice(this, pack, o.frequency.value < 300); } catch (e) {} }; o.stop = () => {};
    return o;
  };
}
const addSel = (p) => {
  if (p.querySelector('#packSel')) return;
  const l = document.createElement('label'); l.className = 'tg'; l.style.flexWrap = 'wrap';
  l.innerHTML = 'Key sound <select id="packSel" aria-label="Key sound pack">' + PACKS.map(([v, n]) => '<option value="' + v + '"' + (v === pack ? ' selected' : '') + '>' + n + '</option>').join('') + '</select>';
  p.append(l); l.querySelector('select').addEventListener('change', (e) => { pack = e.target.value; put('pack', pack); });
  const h = document.createElement('p'); h.className = 'hint'; h.textContent = 'Turn on Sound in the header to hear it.'; p.append(h);
};
const findPanel = () => { const p = document.querySelector('.spanel'); if (p) addSel(p); return !!p; };
if (!findPanel()) { const mo = new MutationObserver(() => { if (findPanel()) mo.disconnect(); }); mo.observe(document.body, { childList: true }); }

/* extra footer links to the newest pages */
const addLink = (label, href, text) => { const n = document.querySelector('footer.site nav[aria-label="' + label + '"]'); if (n && !n.querySelector('[href="' + href + '"]')) n.insertAdjacentHTML('beforeend', '<a href="' + href + '">' + text + '</a>'); };
addLink('Tests', 'wpm-calculator.html', 'WPM calculator');
addLink('Practice', 'how-to-type-faster.html', 'How to type faster');
addLink('Practice', 'touch-typing-for-beginners.html', 'Touch typing basics');

/* 3 and 5 minute lengths */
const dg = document.querySelector('[aria-label="Duration"]');
if (dg && !dg.querySelector('[data-dur="180"]')) { dg.style.flexWrap = 'wrap'; [['180', '3m'], ['300', '5m']].forEach(([d, l]) => { const b = document.createElement('button'); b.dataset.dur = d; b.textContent = l; dg.append(b); }); }

/* links can preset the test: ?mode=timed&dur=180 or ?drill=home-row */
const DR = { 'home-row': 'asdfjkl;', 'top-row': 'qwertyuiop', 'bottom-row': 'zxcvbnm,.', 'numbers': '1234567890', 'left-hand': 'qwertasdfgzxcvb', 'right-hand': 'yuiophjklnm' };
if (inp) {
  const q = new URLSearchParams(location.search), ok = (v, re) => (v && re.test(v)) ? v : '';
  const press = (sel) => { const b = document.querySelector(sel); if (b) b.click(); };
  const mode = ok(q.get('mode'), /^[a-z]+$/), dur = ok(q.get('dur'), /^\d+$/), diff = ok(q.get('diff'), /^[a-z]+$/), dr = ok(q.get('drill'), /^[a-z-]+$/);
  if (mode) press('[data-mode="' + mode + '"]');
  if (dur) press('[data-dur="' + dur + '"]');
  if (diff) press('[data-diff="' + diff + '"]');
  if (dr && DR[dr]) {
    press('[data-mode="custom"]');
    const L = DR[dr], w = () => Array.from({ length: 3 + Math.random() * 3 | 0 }, () => L[Math.random() * L.length | 0]).join('');
    const ta = $('customText'); if (ta) { ta.value = Array.from({ length: 18 }, w).join(' '); $('customGo').click(); }
  }
}

/* ghost race: your best run replays as a dashed marker, and results feed XP and the practice calendar */
const days = get('days', {});
if (inp && res && bar) {
  const info = document.createElement('p'); info.id = 'ghostInfo'; info.className = 'hint'; info.setAttribute('role', 'status'); bar.after(info);
  let run = [], t0 = 0, g = get('ghost', null);
  const clear = () => document.querySelectorAll('#passage [data-ghost]').forEach((e) => e.removeAttribute('data-ghost'));
  const idle = () => { info.textContent = g ? 'Ghost ready: race your best run (' + g.w + ' WPM).' : 'Finish a test to create your ghost, then race it next time.'; };
  idle();
  inp.addEventListener('input', () => {
    const n = inp.value.length; if (!n) { run = []; t0 = 0; clear(); idle(); return; }
    if (!t0) t0 = performance.now();
    const t = Math.round((performance.now() - t0) / 100), last = run[run.length - 1];
    if (last && last[0] === t) last[1] = n; else run.push([t, n]);
  });
  setInterval(() => {
    if (!g || !t0 || inp.readOnly || !res.hidden) return;
    const el = (performance.now() - t0) / 100; let idx = 0;
    for (const p of g.r) { if (p[0] <= el) idx = p[1]; else break; }
    const spans = [...$('passage').children].flatMap((e) => e.classList.contains('word') ? [...e.children] : [e]);
    clear(); const s = spans[Math.min(idx, spans.length - 1)]; if (s && idx > 0) s.dataset.ghost = '1';
    const d = inp.value.length - idx;
    info.textContent = d > 0 ? 'You are ' + d + ' characters ahead of your ghost.' : d < 0 ? 'Your ghost is ' + (-d) + ' characters ahead. Catch up!' : 'Neck and neck with your ghost.';
  }, 100);
  new MutationObserver(() => {
    if (res.hidden) { run = []; t0 = 0; clear(); idle(); return; }
    const k = key(); days[k] = (days[k] || 0) + 1; put('days', days);
    const b = document.querySelector('[data-mode][aria-pressed="true"]'), m = b ? b.dataset.mode : 'timed', w = +$('rWpm').textContent || 0, a = parseInt($('rAcc').textContent, 10) || 0;
    if (w > 0) addXp(Math.round(w * a / 100) + 5);
    if (['practice', 'custom', 'daily'].includes(m) || run.length < 10) return;
    if (!g || w > g.w) { g = { w, r: run.slice(0, 1500) }; put('ghost', g); }
  }).observe(res, { attributes: true, attributeFilter: ['hidden'] });
}

/* stats page: level progress and a 12-week practice calendar */
const sr = $('statsRoot');
if (sr) {
  const L = lv(xp), a0 = 40 * (L - 1) * (L - 1), a1 = 40 * L * L, pct = Math.round((xp - a0) / (a1 - a0) * 100);
  const lc = document.createElement('div'); lc.className = 'card';
  lc.innerHTML = '<h2>Level ' + L + ': ' + title(L) + '</h2><p class="hint">' + xp + ' XP. ' + (a1 - xp) + ' XP to the next level. Every test earns XP from your speed and accuracy.</p><div class="progress" role="progressbar" aria-label="Progress to next level" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><span style="width:' + pct + '%"></span></div>';
  const cells = [], start = new Date(); start.setDate(start.getDate() - 83);
  for (let i = 0; i < start.getDay(); i++) cells.push('<i style="visibility:hidden"></i>');
  for (let i = 0; i < 84; i++) { const d = new Date(start); d.setDate(start.getDate() + i); const n = days[key(d)] || 0; cells.push('<i style="--a:' + [0, 0.35, 0.55, 0.75, 1][Math.min(n, 4)] + '" title="' + key(d) + ': ' + n + ' test' + (n === 1 ? '' : 's') + '"></i>'); }
  const card = document.createElement('div'); card.className = 'card';
  card.innerHTML = '<h2>Practice calendar</h2><p class="hint">The last 12 weeks. Darker squares mean more tests that day. Counting starts from today.</p><div class="cal">' + cells.join('') + '</div>';
  sr.after(lc); lc.after(card);
}

/* press ? for shortcuts */
let modal = null;
const shut = () => { if (modal) { modal.remove(); modal = null; } };
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') shut();
  if (e.key !== '?' || /INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || '')) return;
  e.preventDefault(); if (modal) return shut();
  modal = document.createElement('div'); modal.className = 'kmodal'; modal.setAttribute('role', 'dialog'); modal.setAttribute('aria-modal', 'true'); modal.setAttribute('aria-label', 'Keyboard shortcuts');
  modal.innerHTML = '<div><h2 style="margin:0">Keyboard shortcuts</h2><dl><dt><kbd>Esc</kbd></dt><dd>Restart the current test</dd><dt><kbd>?</kbd></dt><dd>Show or hide this panel</dd><dt><kbd>Tab</kbd></dt><dd>Move between buttons</dd><dt>Any key</dt><dd>Click the text, then just start typing</dd></dl><p class="hint" style="margin-top:1rem">Press ? again or click outside to close.</p></div>';
  modal.addEventListener('click', (ev) => { if (ev.target === modal) shut(); });
  document.body.append(modal);
});
})();
