/* TypeRush effects: reveal, count-up, hero demo, ripple, confetti, stats and contact pages. Typing logic stays in script.js. */
(() => {
'use strict';
const $ = (id) => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const read = (k, d) => { try { const v = localStorage.getItem('typerush.' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } };
const onIndex = !!$('typingInput');

/* theme toggle on pages that do not load script.js */
if (!onIndex && $('themeBtn')) {
  const b = $('themeBtn'), set = (t) => { document.documentElement.dataset.theme = t; try { localStorage.setItem('typerush.theme', JSON.stringify(t)); } catch (e) {} b.setAttribute('aria-pressed', t === 'dark'); };
  set(document.documentElement.dataset.theme || 'light');
  b.addEventListener('click', () => set(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));
}

/* sticky header shadow, card glow, button ripple */
const head = document.querySelector('header.site');
addEventListener('scroll', () => head && head.classList.toggle('scrolled', scrollY > 8), { passive: true });
document.addEventListener('pointermove', (e) => { const c = e.target.closest && e.target.closest('.card'); if (!c) return; const r = c.getBoundingClientRect(); c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px'); });
document.addEventListener('pointerdown', (e) => { const b = e.target.closest && e.target.closest('button,.btn'); if (!b || calm) return; const r = b.getBoundingClientRect(), s = document.createElement('span'), d = Math.max(r.width, r.height); s.className = 'rip'; s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`; b.append(s); setTimeout(() => s.remove(), 650); });

/* scroll reveal with stagger, and count-up numbers */
const els = [...document.querySelectorAll('.reveal')];
els.forEach((el, i) => el.style.setProperty('--d', (i % 4) * 0.08 + 's'));
const count = (el) => { const to = +el.dataset.count, t0 = performance.now(); const f = (t) => { const p = Math.min(1, (t - t0) / 1200); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(f); }; calm ? el.textContent = to : requestAnimationFrame(f); };
const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; e.target.classList.add('in'); e.target.querySelectorAll('[data-count]').forEach(count); io.unobserve(e.target); }), { threshold: 0.15 }) : null;
els.forEach((el) => io ? io.observe(el) : el.classList.add('in'));

/* hero demo: types a phrase on a loop with a live WPM readout */
const demo = $('demoText');
if (demo && !calm) {
  const phrases = ['The quick brown fox jumps over the lazy dog.', 'Practise a little every day and speed will follow.', 'Accuracy first, then rhythm, then pace.'];
  let p = 0, i = 0, t0 = performance.now();
  const step = () => {
    const s = phrases[p]; i++;
    demo.innerHTML = '<span class="t">' + s.slice(0, i) + '</span>' + s.slice(i);
    const mins = Math.max((performance.now() - t0) / 60000, 0.004);
    $('demoWpm').textContent = Math.min(110, Math.round(i / 5 / mins));
    if (i >= s.length) { i = 0; p = (p + 1) % phrases.length; t0 = performance.now(); return setTimeout(step, 1400); }
    setTimeout(step, 70 + Math.random() * 60);
  };
  step();
} else if (demo) { demo.textContent = 'The quick brown fox jumps over the lazy dog.'; }

/* confetti when script.js reveals the new personal best badge */
const nb = $('newBest');
if (nb && !calm) new MutationObserver(() => { if (!nb.hidden) burst(); }).observe(nb, { attributes: true, attributeFilter: ['hidden'] });
function burst() {
  const c = document.createElement('canvas'); c.id = 'confetti'; c.width = innerWidth; c.height = innerHeight; document.body.append(c);
  const x = c.getContext('2d'), cols = ['#5b4bff', '#22c7e8', '#ff7ad9', '#ffd166', '#2fa36b'];
  const ps = Array.from({ length: 140 }, () => ({ x: innerWidth / 2, y: innerHeight * 0.55, vx: (Math.random() - 0.5) * 16, vy: -Math.random() * 15 - 4, s: 4 + Math.random() * 5, c: cols[Math.random() * 5 | 0], r: Math.random() * 6 }));
  let f = 0;
  (function draw() { x.clearRect(0, 0, c.width, c.height); ps.forEach((q) => { q.vy += 0.35; q.x += q.vx; q.y += q.vy; q.r += 0.2; x.fillStyle = q.c; x.save(); x.translate(q.x, q.y); x.rotate(q.r); x.fillRect(-q.s / 2, -q.s / 2, q.s, q.s * 0.6); x.restore(); }); if (++f < 150) requestAnimationFrame(draw); else c.remove(); })();
}

/* stats page: reads results saved by the test */
const root = $('statsRoot');
if (root) {
  const h = read('history', []), best = read('best', 0);
  if (!h.length) { root.innerHTML = '<div class="card"><h2>No results yet</h2><p>Finish a typing test and your numbers will appear here. Results stay in this browser.</p><a class="btn primary" href="index.html#test">Take a test</a></div>'; }
  else {
    const avg = (k) => Math.round(h.reduce((a, r) => a + r[k], 0) / h.length);
    const box = (n, l) => '<div class="card reveal in"><b style="font-size:2rem">' + n + '</b><br><span class="hint">' + l + '</span></div>';
    const list = h.slice().reverse(), top = Math.max(...h.map((r) => r.wpm), 1);
    root.innerHTML = '<div class="grid" style="grid-template-columns:repeat(4,1fr)">' + box(best || '–', 'Personal best (WPM)') + box(avg('wpm'), 'Average WPM') + box(avg('acc') + '%', 'Average accuracy') + box(h.length, 'Tests saved') + '</div><div class="card"><h2>Your last ' + h.length + ' results</h2><div class="bars">' + list.map((r) => '<span data-h="' + Math.round(r.wpm / top * 100) + '" data-v="' + r.wpm + '" title="' + r.wpm + ' WPM, ' + r.acc + '%"></span>').join('') + '</div><p class="hint">Oldest on the left, newest on the right.</p></div>';
    requestAnimationFrame(() => setTimeout(() => root.querySelectorAll('.bars span').forEach((b) => { b.style.height = b.dataset.h + '%'; }), 80));
  }
}

/* contact page: opens the visitor's email app */
const cf = $('contactForm');
if (cf) cf.addEventListener('submit', async (e) => {
  e.preventDefault();
  const button = cf.querySelector('button[type="submit"]'), status = $('sent');
  if (button.disabled) return;
  const field = n => cf.elements[n].value.trim();
  const name = field('name'), subject = field('subject'), message = field('message');
  if (!name || !subject || !message) { status.textContent = 'Please fill in all three fields.'; return; }
  button.disabled = true;
  status.textContent = 'Preparing your email draft…';
  try {
    const reply = await fetch('/api/contact', { cache:'no-store', headers:{Accept:'application/json'} });
    if (!reply.ok) throw new Error('Contact unavailable');
    const { recipient } = await reply.json();
    if (!/^[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$/.test(recipient || '')) throw new Error('Invalid recipient');
    const draft = 'mailto:' + recipient + '?subject=' + encodeURIComponent('[TypeRush] ' + subject)
      + '&body=' + encodeURIComponent(message + '\n\n' + name);
    const link = document.createElement('a');
    link.href = draft;
    link.textContent = 'Open your email draft';
    status.replaceChildren(document.createTextNode('Nothing has been sent. '), link);
    location.href = draft;
  } catch {
    status.textContent = 'Could not open contact right now. Your draft is still here; please try again shortly.';
  } finally { button.disabled = false; }
});
})();

/* animated keyboard: lights keys as you type, marks the next key on the test, shimmers when idle */
(() => {
  const css = '.kb{display:flex;flex-direction:column;gap:6px;margin:1rem auto 0;max-width:640px;user-select:none}.kb div{display:flex;gap:6px;justify-content:center}.kb i{flex:1 1 0;min-width:0;max-width:44px;height:38px;display:grid;place-items:center;font:600 .8rem var(--mono);font-style:normal;color:var(--muted);background:var(--bg);border:1px solid var(--line);border-bottom-width:3px;border-radius:8px;transition:transform .08s,background .2s,box-shadow .3s,color .2s}.kb i.w{max-width:78px;flex-grow:1.7}.kb i.sp{max-width:300px;flex-grow:8}.kb i.hit{transform:translateY(3px);border-bottom-width:1px;background:linear-gradient(135deg,var(--accent),var(--accent2));color:#fff;border-color:transparent;box-shadow:0 0 18px var(--accent2)}.kb i.bad{background:#e5484d;box-shadow:0 0 18px #e5484d}.kb i.next{border-color:var(--accent);color:var(--accent);animation:kbn 1s ease-in-out infinite}.kb i.idle{background:var(--accent);color:#fff;border-color:transparent}@keyframes kbn{50%{box-shadow:0 0 14px var(--accent)}}.kbcard{text-align:center}@media (pointer:coarse){#test .kb{display:none}}';
  document.head.append(Object.assign(document.createElement('style'), { textContent: css }));
  const rows = [['1234567890-=', 'Backspace'], [null, 'qwertyuiop[]'], [null, "asdfghjkl;'"], ['Shift', 'zxcvbnm,./']];
  const kb = document.createElement('div'); kb.className = 'kb'; kb.setAttribute('aria-hidden', 'true');
  const keys = {};
  const add = (row, k, label, cls) => { const i = document.createElement('i'); i.textContent = label; if (cls) i.className = cls; row.append(i); keys[k] = i; };
  rows.forEach((r) => { const row = document.createElement('div');
    if (r[0] === 'Shift') add(row, 'shift', 'Shift', 'w'); else if (r[0]) [...r[0]].forEach((c) => add(row, c, c));
    [...(r[1] === 'Backspace' ? '' : r[1])].forEach((c) => add(row, c, c.toUpperCase()));
    if (r[1] === 'Backspace') add(row, 'backspace', '\u232b', 'w');
    kb.append(row); });
  const sp = document.createElement('div'); add(sp, ' ', 'space', 'sp'); kb.append(sp);
  const codes = { Minus: '-', Equal: '=', BracketLeft: '[', BracketRight: ']', Semicolon: ';', Quote: "'", Comma: ',', Period: '.', Slash: '/', Space: ' ', Backspace: 'backspace', ShiftLeft: 'shift', ShiftRight: 'shift' };
  const keyOf = (e) => codes[e.code] || (/^Key[A-Z]$/.test(e.code) ? e.code[3].toLowerCase() : /^Digit\d$/.test(e.code) ? e.code[5] : null);
  const cur = () => { const c = document.querySelector('#passage .cur'); return c ? c.textContent : ''; };
  const live = (e) => { if (!e.target.closest) return false; return true; };
  /* place the keyboard: inside the test card on the home page, in its own card elsewhere */
  const pw = document.querySelector('.passage-wrap');
  if (pw) pw.after(kb);
  else { const m = document.querySelector('main'); if (!m) return; const s = document.createElement('section'); s.className = 'card kbcard reveal in'; s.innerHTML = '<h2>Press any key</h2><p class="hint">This keyboard lights up as you type. Try it.</p>'; s.append(kb); m.append(s); }
  let lastHit = Date.now();
  document.addEventListener('keydown', (e) => {
    if (!live(e)) return; const k = keyOf(e), el = k && keys[k]; if (!el) return; lastHit = Date.now();
    const want = cur(); el.classList.toggle('bad', !!pw && e.key.length === 1 && !!want && e.key !== want);
    el.classList.add('hit'); setTimeout(() => el.classList.remove('hit', 'bad'), 220);
  });
  document.addEventListener('keyup', (e) => { const k = keyOf(e); if (k && keys[k]) keys[k].classList.remove('hit', 'bad'); });
  /* next-key hint on the test */
  const hint = () => { Object.values(keys).forEach((i) => i.classList.remove('next')); const ch = cur(); if (!ch) return; const lo = ch.toLowerCase(); if (keys[lo]) keys[lo].classList.add('next'); if (ch !== lo) keys.shift.classList.add('next'); };
  const ps = document.getElementById('passage');
  if (ps) { new MutationObserver(hint).observe(ps, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] }); hint(); }
  /* idle shimmer */
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(() => {
    if (Date.now() - lastHit < 3000 || document.hidden) return;
    const all = Object.values(keys), el = all[Math.random() * all.length | 0]; el.classList.add('idle'); setTimeout(() => el.classList.remove('idle'), 450);
  }, 350);
})();

/* streak, badges and live graph live in a separate file so they can never break the page */
document.head.append(Object.assign(document.createElement('script'), { src: 'extras.js', defer: true }));
