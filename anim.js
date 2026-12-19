/* TypeRush anim: extra motion. Separate file; a failure here never affects the test. */
(() => {
'use strict';
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (calm) return;
const fine = matchMedia('(pointer:fine)').matches;
const $ = (id) => document.getElementById(id);
document.head.append(Object.assign(document.createElement('style'), { textContent: `
.sbar{position:fixed;top:0;left:0;height:3px;width:100%;transform-origin:0 50%;transform:scaleX(0);background:linear-gradient(90deg,var(--accent),var(--accent2),#ff7ad9);z-index:50;pointer-events:none}
.glow{position:fixed;left:0;top:0;width:340px;height:340px;margin:-170px 0 0 -170px;border-radius:50%;background:radial-gradient(circle,rgba(91,75,255,.16),transparent 65%);pointer-events:none;z-index:-1;will-change:transform}
#fieldcv{position:fixed;inset:0;z-index:-1;pointer-events:none}
.w{display:inline-block;opacity:0;transform:translateY(.6em) rotate(4deg);animation:wIn .7s cubic-bezier(.2,.9,.3,1.2) forwards}
@keyframes wIn{to{opacity:1;transform:none}}
header.site{animation:hdr .7s cubic-bezier(.2,.8,.2,1) both}
@keyframes hdr{from{transform:translateY(-100%)}}
.mark{animation:spin1 1s .2s cubic-bezier(.3,1.4,.5,1) both}
@keyframes spin1{from{transform:rotate(-200deg) scale(.3)}}
.sec::after{content:'';display:block;height:3px;width:0;margin:.5rem auto 0;border-radius:3px;background:linear-gradient(90deg,var(--accent),var(--accent2));transition:width .9s .2s cubic-bezier(.2,.8,.2,1)}
.sec.in::after{width:64px}
.fire{display:inline-block;animation:flick 1.6s ease-in-out infinite}
@keyframes flick{50%{transform:scale(1.08) rotate(-2deg)}}
.pop{animation:wpop .25s}
@keyframes wpop{50%{transform:scale(1.25);color:var(--accent)}}
.tilting{transition:transform .08s!important}` }));

/* scroll progress bar */
const sb = document.createElement('div'); sb.className = 'sbar'; document.body.append(sb);
const upd = () => { const m = document.documentElement.scrollHeight - innerHeight; sb.style.transform = 'scaleX(' + (m > 0 ? scrollY / m : 0) + ')'; };
addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();

/* headline: words fly in one by one */
const h1 = document.querySelector('h1');
if (h1 && !h1.children.length) h1.innerHTML = h1.textContent.trim().split(/\s+/).map((w, i) => '<span class="w" style="animation-delay:' + (0.15 + i * 0.09) + 's">' + w + '</span>').join(' ');

/* drifting letters in the background */
const cv = document.createElement('canvas'); cv.id = 'fieldcv'; document.body.prepend(cv);
const x = cv.getContext('2d'); let W = 0, H = 0;
const size = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; }; size(); addEventListener('resize', size);
const L = 'abcdefghijklmnopqrstuvwxyz0123456789'.split('');
const ps = Array.from({ length: Math.min(28, Math.floor(innerWidth / 45)) }, () => ({ x: Math.random() * W, y: Math.random() * H, v: 0.15 + Math.random() * 0.35, s: 14 + Math.random() * 18, c: L[Math.random() * L.length | 0], r: Math.random() * 6.28, w: (Math.random() - 0.5) * 0.004 }));
let ac = '#5b4bff'; const col = () => { ac = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || ac; }; col(); setInterval(col, 2000);
(function loop() {
  if (!document.hidden) {
    x.clearRect(0, 0, W, H); x.fillStyle = ac;
    ps.forEach((p) => { p.y -= p.v; p.r += p.w; if (p.y < -30) { p.y = H + 30; p.x = Math.random() * W; p.c = L[Math.random() * L.length | 0]; }
      x.save(); x.globalAlpha = 0.16; x.translate(p.x, p.y); x.rotate(p.r); x.font = '600 ' + p.s + 'px monospace'; x.fillText(p.c, 0, 0); x.restore(); });
  }
  requestAnimationFrame(loop);
})();

/* WPM number pops when it changes */
const w = $('wpm');
if (w) { let last = w.textContent; new MutationObserver(() => { if (w.textContent === last) return; last = w.textContent; w.classList.remove('pop'); void w.offsetWidth; w.classList.add('pop'); }).observe(w, { childList: true, characterData: true, subtree: true }); }

/* result WPM counts up */
const res = $('results'), rw = $('rWpm');
if (res && rw) new MutationObserver(() => {
  if (res.hidden) return;
  const to = +rw.textContent || 0;
  requestAnimationFrame((t0) => { (function f(t) { const p = Math.min(1, (t - t0) / 900); rw.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(f); })(t0); });
}).observe(res, { attributes: true, attributeFilter: ['hidden'] });

/* mouse effects: soft light that follows the cursor, 3D card tilt, magnetic buttons */
if (fine) {
  const g = document.createElement('div'); g.className = 'glow'; document.body.append(g);
  let tx = innerWidth / 2, ty = innerHeight / 2, cx = tx, cy = ty;
  (function f() { cx += (tx - cx) * 0.12; cy += (ty - cy) * 0.12; g.style.transform = 'translate(' + cx + 'px,' + cy + 'px)'; requestAnimationFrame(f); })();
  const clear = (keep) => document.querySelectorAll('.tilting').forEach((el) => { if (el !== keep) { el.style.transform = ''; el.classList.remove('tilting'); } });
  document.addEventListener('pointermove', (e) => {
    tx = e.clientX; ty = e.clientY;
    const t = e.target.closest && e.target.closest('.steps .card,.grid .card,.blog .card,.cta .btn');
    clear(t);
    if (!t) return;
    const r = t.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
    t.classList.add('tilting');
    t.style.transform = t.classList.contains('btn') ? 'translate(' + px * 14 + 'px,' + py * 10 + 'px)' : 'perspective(700px) rotateX(' + (-py * 8) + 'deg) rotateY(' + px * 8 + 'deg) translateY(-6px)';
  });
  document.addEventListener('pointerleave', () => clear(null));
}
})();
