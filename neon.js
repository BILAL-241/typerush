/* TypeRush neon extras: style switch, cursor trail, drifting wireframes, heading decode effect. Separate file; a failure here never affects the test. */
(() => {
'use strict';
const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const load = () => { try { return JSON.parse(localStorage.getItem('typerush.skin')) || 'neon'; } catch (e) { return 'neon'; } };
const save = (v) => { try { localStorage.setItem('typerush.skin', JSON.stringify(v)); } catch (e) {} };
let skin = load();
document.head.append(Object.assign(document.createElement('style'), { textContent: `
.skinbtn{position:fixed;left:4.4rem;bottom:1rem;z-index:45;height:2.8rem;border-radius:99px;padding:0 1rem;box-shadow:var(--shadow)}
body.zen .skinbtn{opacity:.12!important}
.nshapes{position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden}
.nshapes i{position:absolute;width:var(--s);height:var(--s);border:2px solid var(--accent2);box-shadow:0 0 14px var(--accent2),inset 0 0 12px rgba(0,240,255,.25);opacity:.45;animation:nfloat var(--d) ease-in-out infinite alternate}
.nshapes i:nth-child(3n){border-color:var(--accent);box-shadow:0 0 14px var(--accent),inset 0 0 12px rgba(255,46,151,.25);border-radius:50%}
.nshapes i:nth-child(3n+1){transform:rotate(45deg)}
@keyframes nfloat{to{transform:translate(46px,-70px) rotate(200deg)}}
html[data-skin=classic] .nshapes{display:none}` }));

const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'skinbtn'; btn.setAttribute('aria-label', 'Switch between neon and classic style');
const apply = () => {
  if (skin === 'classic') root.dataset.skin = 'classic'; else root.removeAttribute('data-skin');
  btn.setAttribute('aria-pressed', String(skin === 'neon')); btn.textContent = skin === 'neon' ? 'Style: Neon' : 'Style: Classic'; save(skin);
};
btn.addEventListener('click', () => { skin = skin === 'neon' ? 'classic' : 'neon'; apply(); });
document.body.append(btn); apply();

/* drifting neon wireframes behind the page */
const sh = document.createElement('div'); sh.className = 'nshapes'; sh.setAttribute('aria-hidden', 'true');
sh.innerHTML = Array.from({ length: 7 }, (_, i) => '<i style="left:' + (6 + i * 13) + '%;top:' + (10 + (i * 37) % 70) + '%;--s:' + (26 + (i * 13) % 40) + 'px;--d:' + (13 + i * 3) + 's"></i>').join('');
document.body.append(sh);

/* glowing cursor trail */
if (!calm && matchMedia('(pointer:fine)').matches) {
  const c = document.createElement('canvas'); c.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:55'; document.body.append(c);
  const x = c.getContext('2d'), fit = () => { c.width = innerWidth; c.height = innerHeight; }; fit(); addEventListener('resize', fit);
  const pts = [];
  addEventListener('pointermove', (e) => { pts.push({ x: e.clientX, y: e.clientY, t: performance.now() }); if (pts.length > 40) pts.shift(); });
  (function loop(t) {
    x.clearRect(0, 0, c.width, c.height);
    if (root.dataset.skin !== 'classic') for (let i = pts.length - 1; i >= 0; i--) {
      const p = pts[i], a = 1 - (t - p.t) / 600;
      if (a <= 0) { pts.splice(i, 1); continue; }
      x.beginPath(); x.arc(p.x, p.y, 6 * a + 1, 0, 6.283); x.fillStyle = 'hsla(' + (180 + a * 140) + ',100%,60%,' + a * 0.7 + ')'; x.shadowColor = '#ff2e97'; x.shadowBlur = 14; x.fill();
    }
    requestAnimationFrame(loop);
  })(performance.now());
}

/* section titles decode like a terminal when they scroll into view */
const G = '!<>-_/[]{}=+*^?#01';
const scramble = (el) => { const t = el.textContent; let n = 0; const id = setInterval(() => { el.textContent = t.split('').map((ch, i) => (ch === ' ' || i < n) ? ch : G[Math.random() * G.length | 0]).join(''); if (++n > t.length) { clearInterval(id); el.textContent = t; } }, 35); };
if (!calm) document.querySelectorAll('.sec').forEach((el) => new MutationObserver(() => { if (el.classList.contains('in') && root.dataset.skin !== 'classic') scramble(el); }).observe(el, { attributes: true, attributeFilter: ['class'] }));
})();
