/* TypeRush review: shows what you typed, with wrong words in red and underlined, in place of the live WPM readout. Separate file; a failure here never affects the test. */
(() => {
'use strict';
const inp = document.getElementById('typingInput'), pass = document.getElementById('passage'), res = document.getElementById('results'), act = document.querySelector('.test .actions');
if (!inp || !pass || !act) return;
document.head.append(Object.assign(document.createElement('style'), { textContent: `
.typed-wrap{margin-top:1rem}.typed-wrap .hint{margin:0 0 .35rem;font-weight:600}
.typed{background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:.8rem 1rem;font:1rem/1.9 var(--mono);min-height:4.6rem;max-height:9.5rem;overflow:auto;overflow-wrap:anywhere}
.typed .ok{color:var(--ink)}.typed .cur{color:var(--muted)}
.typed .bad{color:#ff5c6c;font-weight:700;text-decoration:underline wavy #ff5c6c;text-decoration-thickness:2px;text-underline-offset:4px}
.typed .empty{color:var(--muted);font-family:var(--sans);font-size:.95rem}` }));
const wrap = document.createElement('div'); wrap.className = 'typed-wrap';
wrap.innerHTML = '<p class="hint" id="typedLabel">What you typed</p><div class="typed" id="typedBlock" role="region" aria-labelledby="typedLabel"></div>';
act.before(wrap);
const box = document.getElementById('typedBlock');
const render = () => {
  const typed = inp.value, exp = pass.textContent;
  box.textContent = '';
  if (!typed) { const e = document.createElement('span'); e.className = 'empty'; e.textContent = 'Your typed text will appear here. Any wrong word turns red and is underlined.'; box.append(e); return; }
  const tw = typed.split(' '), ew = exp.split(' ');
  tw.forEach((w, i) => {
    if (i) box.append(' ');
    if (!w) return;
    const e = ew[i] || '', s = document.createElement('span');
    s.className = w === e ? 'ok' : ((i === tw.length - 1 && e.startsWith(w)) ? 'cur' : 'bad');
    s.textContent = w; box.append(s);
  });
  box.scrollTop = box.scrollHeight;
};
render();
inp.addEventListener('input', render);
if (res) new MutationObserver(() => { if (res.hidden) render(); }).observe(res, { attributes: true, attributeFilter: ['hidden'] });
})();
