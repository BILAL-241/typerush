/* Shared TypeRush footer, accessibility, and additional practice tools. */
(() => {
'use strict';
document.head.append(Object.assign(document.createElement('style'), { textContent:
  '.foot{position:relative;padding:2.2rem 0 1.2rem}.foot::before{content:"";position:absolute;top:-1px;left:0;right:0;height:2px;background:linear-gradient(90deg,var(--accent),var(--accent2),var(--accent));background-size:200% 100%;animation:shine 3s linear infinite}' +
  '.foot .fgrid{display:grid;grid-template-columns:1.5fr 1fr 1fr 1fr 1.5fr;gap:1.5rem;align-items:start}' +
  '.fh{margin:0 0 .6rem;color:var(--ink);font-size:1rem;font-weight:700}' +
  '.foot .fgrid a{display:block;color:var(--muted);text-decoration:none;padding:.5rem 0;transition:color .2s,transform .2s}.foot .fgrid a:hover{color:var(--accent);transform:translateX(4px)}' +
  '.foot .logo{display:flex;color:var(--ink);padding:0}.foot .logo:hover{transform:none;color:var(--ink)}' +
  '.foot .fbrand p{margin:.7rem 0 0;max-width:30ch;line-height:1.5}' +
  '.foot form textarea{min-height:4.2rem;margin-bottom:.5rem}' +
  '.foot .fbottom{display:flex;justify-content:space-between;flex-wrap:wrap;gap:.5rem;border-top:1px solid var(--line);margin-top:1.5rem;padding-top:1rem}' +
  'header.site nav a{padding:.7rem .8rem}.group button,.tools button,.actions button,.opts button{min-height:44px}summary{padding:.5rem 0}' +
  'button.primary,.btn.primary{background:var(--accent);color:var(--accent-ink)}.mark{background:var(--accent);color:var(--accent-ink)}' +
  '@media (max-width:900px){.foot .fgrid{grid-template-columns:1fr 1fr}.foot .fbrand,.foot form{grid-column:1/-1}}' +
  '@media (max-width:520px){.foot .fgrid{grid-template-columns:1fr}}' }));
const f = document.querySelector('footer.site');
if (f) {
  f.innerHTML = '<div class="wrap fgrid">' +
    '<div class="fbrand"><a class="logo" href="index.html" aria-label="TypeRush home"><span class="mark">T</span>TypeRush</a><p>A free typing speed test. Type faster with fewer mistakes, and keep your results private on your own device.</p></div>' +
    '<nav aria-label="Practice"><p class="fh">Practice</p><a href="index.html#test">Typing test</a><a href="index.html#practice">Practice mode</a><a href="lessons.html">Typing lessons</a><a href="stats.html">Your stats</a></nav>' +
    '<nav aria-label="Tests"><p class="fh">Tests</p><a href="1-minute-typing-test.html">1-minute test</a><a href="3-minute-typing-test.html">3-minute test</a><a href="5-minute-typing-test.html">5-minute test</a><a href="average-typing-speed.html">Average typing speed</a></nav>' +
    '<nav aria-label="Company"><p class="fh">Company</p><a href="blog.html">Typing guides</a><a href="about.html">About</a><a href="contact.html">Contact</a><a href="privacy.html">Privacy policy</a></nav>' +
    '<div><p class="fh">Send feedback</p><p class="hint">Questions or suggestions? Use the live TypeRush contact page.</p><a href="https://typerush-liart.vercel.app/contact.html">Open contact page</a></div>' +
    '</div><div class="wrap fbottom"><p>&copy; ' + new Date().getFullYear() + ' typerush. All rights reserved.</p><p>Made for faster fingers. Press ? for shortcuts.</p></div>';
}
})();

/* The studio homepage owns its mobile menu. */
(() => {
  if (document.body.classList.contains('studio-home')) return;
  const bar = document.querySelector('header.site .bar'), nav = bar && bar.querySelector('nav');
  if (!nav) return;
  const b = document.createElement('button'); b.type = 'button'; b.className = 'navtoggle'; nav.id = 'mainnav';
  b.setAttribute('aria-label', 'Menu'); b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', 'mainnav');
  b.innerHTML = '<span></span><span></span><span></span>';
  bar.insertBefore(b, nav);
  document.documentElement.classList.add('navjs');
  const set = (o) => { nav.classList.toggle('open', o); b.classList.toggle('on', o); b.setAttribute('aria-expanded', String(o)); };
  b.addEventListener('click', () => set(!nav.classList.contains('open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
  document.addEventListener('click', (e) => { if (!e.target.closest('header.site')) set(false); });
})();

/* extra motion and extra features live in their own files so they can never break the page */
['anim.js', 'more.js', 'neon.js', 'plus.js', 'max.js', 'review.js'].forEach((s) => {
  const el = Object.assign(document.createElement('script'), { src: s, defer: true });
  /* the settings panel is created by more.js: keep its title out of the heading outline */
  if (s === 'more.js') el.onload = () => document.querySelectorAll('.spanel h4').forEach((h) => { const p = document.createElement('p'); p.className = 'fh'; p.innerHTML = h.innerHTML; h.replaceWith(p); });
  document.head.append(el);
});
