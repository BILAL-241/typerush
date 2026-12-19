/* TypeRush: vanilla JS typing engine. No dependencies, no network requests. */
(() => {
'use strict';
const $ = (id) => document.getElementById(id);
const $$ = (sel) => [...document.querySelectorAll(sel)];

/* ---------- Sentence banks: random paragraphs are built from these, by difficulty ---------- */
const SENTENCES = {
  easy: [
    'The sun is up and the sky is blue.',
    'We walk to the park with our dog.',
    'It is a good day to play outside and have fun.',
    'I like to read a book after dinner.',
    'My cat sits on the bed and naps.',
    'The house is calm and warm tonight.',
    'Please open the door and come in.',
    'Put your bag on the chair and sit down.',
    'We can eat lunch when you are ready.',
    'The bus stops near the shop at nine.',
    'Tom buys milk, bread and fruit.',
    'Then he goes home and cooks a big meal.',
    'Rain falls on the green hill.',
    'The birds hide in the trees, and the road is wet.',
    'Soon the clouds will move away.',
    'My friend has a red bike and a small boat.',
    'We sit by the lake and watch the fish swim.',
    'She puts on her hat and goes to the farm.',
    'The kids run up the hill and laugh a lot.',
    'Dad makes hot soup when the day is cold.',
    'A little frog jumps into the pond.',
    'I can see the moon and a few bright stars.',
    'Mom sings a song while she cooks the rice.',
    'The ball rolls down the road and into the grass.',
    'We plant seeds in the garden each spring.',
    'He wakes up early and drinks a glass of water.'
  ],
  medium: [
    'Yesterday, I finally finished the report my manager asked for; it took longer than expected, but the results were worth it.',
    "If you leave at 7:30, you'll miss the traffic.",
    'Otherwise, bring a book, because the highway is usually slow on Fridays.',
    'She said, "Let\'s meet outside the library at noon," and then ran to catch the train.',
    "Good habits are built slowly: practise for ten minutes every day, review your mistakes, and don't rush.",
    "The cafe on Main Street sells fresh bread, strong coffee, and the best lemon cake in town.",
    "It's always busy by eight, so we usually arrive early to get a table by the window.",
    'My brother called at 9:15 to say that his flight, which was due at noon, had been delayed.',
    'After the meeting, we reviewed the budget, updated the schedule, and sent a short summary to the team.',
    'You can borrow my umbrella, but please return it on Monday; the forecast says it will rain all week.',
    '"Did you remember the tickets?" she asked, checking her bag for the third time.',
    'The new bakery opens at 6:00 a.m., and the line is already out the door.',
    'We painted the kitchen yellow, replaced the old table, and hung three pictures above the sink.',
    "Don't forget to water the plants, lock the back door, and turn off the lights before you go.",
    'The class starts at 10:30, but the teacher asked us to arrive fifteen minutes early.',
    'Although it was late, they kept talking about their trip, the food, and the people they met.',
    'He wrote down the address, folded the paper twice, and tucked it carefully into his wallet.',
    'Ask the clerk about the discount; sometimes, it applies to items that are not on the sale rack.',
    "There were 24 students in the room, and everyone finished the quiz before the bell rang.",
    'The river was calm, the air was cool, and the hike turned out to be easier than we had feared.'
  ],
  hard: [
    'Despite the unpredictable weather, the committee approved an ambitious proposal to renovate the historic library, which had been neglected for nearly three decades.',
    'Effective programmers write code that is readable, well-documented, and thoroughly tested; they refactor frequently, because maintainability matters more than cleverness.',
    'The archaeologist meticulously catalogued each fragment, hypothesising that the pottery originated from a sophisticated civilisation along the river valley.',
    'Although the quarterly figures were disappointing, the director remained optimistic, emphasising that sustainable growth requires patience, discipline, and consistent investment.',
    "Photosynthesis converts sunlight, water, and carbon dioxide into glucose and oxygen; consequently, forests influence both the climate and the atmosphere's chemical balance.",
    'Researchers discovered that unconventional training methods substantially improved concentration, although the long-term consequences remain uncertain.',
    'The negotiators reached a compromise only after exhaustive deliberation, acknowledging that neither delegation had achieved its original objectives.',
    'Infrastructure development, particularly in rural communities, depends on transparent governance, reliable funding, and meaningful collaboration among stakeholders.',
    'Contemporary astronomers have identified thousands of exoplanets, several of which orbit within the habitable zone of their respective stars.',
    'The entrepreneur attributed her success to relentless experimentation, rigorous accounting, and an uncommon willingness to abandon unprofitable ideas.',
    'Psychologists emphasise that perseverance, rather than natural talent, typically determines whether individuals master complicated skills.',
    'Bureaucratic inefficiency frequently undermines well-intentioned reforms; nevertheless, incremental improvements can accumulate into substantial progress.',
    'The orchestra performed an unfamiliar symphony with remarkable precision, captivating an audience that had anticipated something far more conventional.',
    'Biodiversity safeguards ecosystems against sudden disturbances, whereas monocultures tend to collapse when confronted with a single pathogen.',
    'Throughout the investigation, the journalist verified every allegation independently, scrutinising documents, interviewing witnesses, and cross-referencing public records.',
    'Cryptographic algorithms protect sensitive information by transforming readable data into sequences that appear entirely random to unauthorised observers.',
    'The architect reconciled functionality with aesthetics, designing a structure whose asymmetrical facade concealed an extraordinarily efficient interior.',
    'Economists continue to debate whether technological innovation ultimately creates more employment opportunities than it eliminates.',
    'Meteorologists synthesise satellite imagery, atmospheric measurements, and statistical models to forecast phenomena that influence agriculture and transportation.',
    'Responsible journalism requires accuracy, accountability, and the courage to publish information that powerful institutions would prefer to suppress.'
  ]
};

/* Fixed paragraphs for the Daily challenge (same for everyone on a given date) */
const DAILY = [
  'Yesterday, I finally finished the report my manager asked for; it took longer than expected, but the results were worth it.',
  'Despite the unpredictable weather, the committee approved an ambitious proposal to renovate the historic library, which had been neglected for nearly three decades.',
  "Good habits are built slowly: practise for ten minutes every day, review your mistakes, and don't rush the difficult words.",
  'Effective programmers write code that is readable, well-documented, and thoroughly tested; they refactor frequently, because maintainability matters more than cleverness.',
  "The cafe on Main Street sells fresh bread, strong coffee, and the best lemon cake in town, so it's always busy by eight.",
  'Although the quarterly figures were disappointing, the director remained optimistic, emphasising that sustainable growth requires patience, discipline, and consistent investment.',
  "If you leave at 7:30, you'll miss the traffic. Otherwise, bring a book, because the highway is usually slow on Fridays.",
  "Photosynthesis converts sunlight, water, and carbon dioxide into glucose and oxygen; consequently, forests influence both the climate and the atmosphere's chemical balance."
];

/* Extra modes: common words, code lines and proverbs (all timed, chained until the clock runs out) */
const WORDS = 'the of and to in is you that it he was for on are as with his they at be this from have or by one had not but what all were when we there can an your which their said if do will each about how up out them then she many some so these would other into has more her two like him see time could no make than first been its who now people my made over did down only way find use may water long little very after words called just where most know get through back much before go good new write our me man too any day same right look think also around another came come work three word must because does part even place well such here take why help put different away again off went old number great tell men say small every found still between name should home big give air line set own under read last never us left end along while might next sound below saw something thought both few those always looked show large often together asked house world going want school important until form food keep children feet land side without boy once animal life enough took sometimes four head above kind began almost live page got earth need far hand high year mother light country father let night picture being study second soon story since white ever paper hard near sentence better best across during today however sure knew try told young sun thing whole hear example heard several change answer room sea against top turned learn point city play toward five using himself usually'.split(' ');
const CODE = [
  'const sum = (a, b) => a + b;',
  'for (let i = 0; i < 10; i++) { console.log(i); }',
  'if (user && user.active) { return user.name; }',
  'const doubled = list.filter((x) => x > 0).map((x) => x * 2);',
  'function greet(name) { return "Hello, " + name + "!"; }',
  'let total = 0; for (const n of nums) total += n;',
  'const data = await fetch(url).then((r) => r.json());',
  'while (queue.length) { const job = queue.shift(); run(job); }',
  'document.querySelector(".btn").addEventListener("click", save);',
  'const user = { id: 1, name: "Sam", tags: ["a", "b"] };',
  'export default function App() { return <main>{title}</main>; }',
  'try { parse(text); } catch (err) { console.error(err.message); }'
];
const QUOTES = [
  'A journey of a thousand miles begins with a single step.',
  'The early bird catches the worm.',
  'Actions speak louder than words.',
  'Fortune favours the bold.',
  'Where there is a will, there is a way.',
  'Slow and steady wins the race.',
  'Do not count your chickens before they hatch.',
  'A rolling stone gathers no moss.',
  'Better late than never.',
  'Knowledge is power.',
  'Rome was not built in a day.',
  'Every cloud has a silver lining.',
  'Well begun is half done.',
  'The pen is mightier than the sword.',
  'All that glitters is not gold.',
  'Look before you leap.',
  'Many hands make light work.',
  'Practice makes perfect.'
];
const MODES = { timed: 'Timed', practice: 'Practice', daily: 'Daily challenge', words: 'Words', code: 'Code', quotes: 'Quotes', custom: 'Custom text', drill: 'Focus drill' };
const OWN = ['words', 'code', 'quotes', 'custom'];   // modes that ignore the difficulty setting

/* ---------- localStorage wrapper (stays safe if storage is blocked) ---------- */
const store = {
  get(k, d) { try { const v = localStorage.getItem('typerush.' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('typerush.' + k, JSON.stringify(v)); } catch (e) { /* ignore */ } },
  del(k) { try { localStorage.removeItem('typerush.' + k); } catch (e) { /* ignore */ } }
};

/* ---------- State ---------- */
const S = { mode: 'timed', diff: 'medium', dur: 60, text: '', custom: '', status: 'idle', start: 0, elapsed: 0, timer: 0, previous: '', chars: [], offsets: [], charWords: [], spanAt: [], expectedWords: [], mistakeWords: new Map(), wrongVersion: null, last: null, coach: null, drillKeys: [] };
const input = $('typingInput'), view = $('passage');
const typingPad = input.closest('.passage-wrap') || view;
const untimed = () => S.mode === 'practice' || S.mode === 'drill';
const scrollBehavior = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
let soundOn = false, audio = null;

const fmt = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- Random paragraph generator ---------- */
/* Draws sentences from a shuffled bag so nothing repeats until the bank is used up,
   and never repeats the sentence that ended the previous paragraph. */
const bags = { easy: [], medium: [], hard: [] };
function nextSentence(diff, avoid) {
  if (!bags[diff].length) {
    bags[diff] = shuffle([...SENTENCES[diff]]);
    if (bags[diff][bags[diff].length - 1] === avoid) bags[diff].unshift(bags[diff].pop());
  }
  return bags[diff].pop();
}
function makeParagraph(diff, count) {
  const out = []; let last = '';
  for (let i = 0; i < count; i++) { last = nextSentence(diff, last); out.push(last); }
  return out.join(' ');
}
// Harder levels use fewer, longer sentences per paragraph
const SENT_RANGE = { easy: [4, 6], medium: [3, 5], hard: [2, 4] };
function randomParagraph(diff) {
  const [lo, hi] = SENT_RANGE[diff];
  return makeParagraph(diff, lo + Math.floor(Math.random() * (hi - lo + 1)));
}
// Chains random items from a bank (never the same item twice in a row) until the text is long enough
function chain(bank, minLen) {
  const out = []; let len = 0, last = '';
  while (len < minLen) { let x; do { x = bank[Math.floor(Math.random() * bank.length)]; } while (x === last); last = x; out.push(x); len += x.length + 1; }
  return out.join(' ');
}

/* ---------- Coaching: per-run data only; never saved or sent ---------- */
const coachKey = (ch) => ch.toLowerCase();
const displayKey = (key) => key === ' ' ? 'Space' : /^[a-z]$/.test(key) ? key.toUpperCase() : key;
const drillBank = [...new Set([...Object.values(SENTENCES).flat(), ...DAILY, ...WORDS, ...CODE, ...QUOTES].join(' ').split(/\s+/))]
  .filter(word => word.length > 1);
const newCoach = () => ({ attempts: 0, misses: 0, corrected: 0, positions: new Set(), firstCorrect: 0, keys: new Map(), pending: new Map() });

function recordAttempts(oldText, text) {
  let start = 0;
  while (start < oldText.length && start < text.length && oldText[start] === text[start]) start++;
  // The typing control is append/delete-at-end. Do not count removed characters
  // as attempts; a retyped expected character can resolve multiple wrong tries.
  const c = S.coach;
  for (let i = start; i < text.length; i++) {
    const key = coachKey(S.text[i]);
    const tally = c.keys.get(key) || { attempts: 0, misses: 0 };
    tally.attempts++;
    c.attempts++;
    if (!c.positions.has(i)) {
      c.positions.add(i);
      if (text[i] === S.text[i]) c.firstCorrect++;
    }
    if (text[i] !== S.text[i]) {
      tally.misses++;
      c.misses++;
      c.pending.set(i, (c.pending.get(i) || 0) + 1);
    } else if (c.pending.has(i)) {
      c.corrected += c.pending.get(i);
      c.pending.delete(i);
    }
    c.keys.set(key, tally);
  }
  return start;
}
function weakKeys() {
  return [...S.coach.keys.entries()].filter(([key, tally]) => tally.misses > 0 && /^[\x20-\x7e]$/.test(key))
    .sort(([ak, a], [bk, b]) => b.misses - a.misses || b.misses / b.attempts - a.misses / a.attempts || ak.localeCompare(bk))
    .slice(0, 3).map(([key]) => key);
}
function drillParagraph() {
  const keys = S.drillKeys.length ? S.drillKeys : ['a', 'e', 't'];
  const pools = keys.map(key => key === ' ' ? drillBank.filter(w => /^[a-z]{2,5}$/i.test(w))
    : drillBank.filter(w => w.toLowerCase().includes(key)));
  const out = [];
  for (let i = 0; i < 24; i++) {
    const key = keys[i % keys.length], pool = pools[i % keys.length];
    const choices = pool.filter(word => word !== out[out.length - 1]);
    const candidates = choices.length ? choices : pool;
    out.push(candidates.length ? candidates[Math.floor(Math.random() * candidates.length)] : key);
  }
  return out.join(' ');
}

function renderCoaching(result) {
  const c = S.coach, ranked = weakKeys(), note = $('accuracyNote'), drill = $('weakDrillBtn');
  if (note) {
    note.hidden = c.attempts === 0;
    const first = c.positions.size ? Math.round(100 * c.firstCorrect / c.positions.size) : 0;
    const ending = result.typed ? 'Final accuracy: ' + result.acc + '%.' : 'No characters left in the passage at the end.';
    note.textContent = c.attempts ? 'First-try accuracy: ' + first + '%. ' + ending + ' '
      + c.corrected + ' corrected · ' + result.bad + ' left incorrect.' : '';
  }
  if (drill) {
    drill.hidden = !ranked.length;
    if (ranked.length) drill.setAttribute('aria-label', 'Practise the keys missed this run: ' + ranked.map(displayKey).join(', '));
    else drill.removeAttribute('aria-label');
  }
  return ranked;
}

function coachNext(result, ranked) {
  if (ranked.length) {
    const names = ranked.map(displayKey).join(' · ');
    return 'Try the focus drill for ' + names + ' and aim to hit ' + (ranked.length === 1 ? 'that key' : 'those keys') + ' correctly on the first try.';
  }
  if (!result.typed) return 'Try again and type a few words to see how your accuracy changes.';
  if (S.coach.misses) return 'Try again at an even pace and check each highlighted word before moving on.';
  return 'Try another passage a little faster and see if you can keep the same first-try accuracy.';
}

/* ---------- Passage selection ---------- */
function buildText() {
  if (S.mode === 'daily') {                       // same passage for everyone on a given local date
    const d = new Date();
    const day = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
    return DAILY[day % DAILY.length];
  }
  if (S.mode === 'drill') return drillParagraph();
  if (S.mode === 'practice') return randomParagraph(S.diff);
  if (S.mode === 'words') return chain(WORDS, S.dur * 14);
  if (S.mode === 'code') return chain(CODE, S.dur * 14);
  if (S.mode === 'quotes') return chain(QUOTES, S.dur * 14);
  if (S.mode === 'custom') return S.custom || 'Paste your own text in the box above, then press Use this text.';
  // Timed: chain random paragraphs so even very fast typists cannot run out of text
  const out = []; let len = 0;
  while (len < S.dur * 14) { const p = randomParagraph(S.diff); out.push(p); len += p.length + 1; }
  return out.join(' ');
}

/* ---------- Rendering ---------- */
function render() {
  view.textContent = ''; S.chars = []; S.offsets = []; S.charWords = []; S.spanAt = [];
  const words = S.expectedWords = S.text.split(' '); let offset = 0;
  function put(ch, parent, owner) {
    const span = document.createElement('span'), index = S.chars.length;
    span.textContent = ch;
    parent.append(span);
    S.chars.push(span); S.offsets.push(offset); S.charWords.push(owner);
    for (let j = 0; j < ch.length; j++) S.spanAt[offset++] = index;
  }
  words.forEach((w, i) => {
    const node = document.createElement('span'); node.className = 'word';
    const entry = { node, start: offset, end: 0 };
    for (const ch of w) put(ch, node, entry);
    view.append(node);
    // If a letter is typed where a space belongs, mark the word that ran long.
    if (i < words.length - 1) put(' ', view, entry);
    entry.end = offset;
  });
}

function stats() {
  const v = input.value, typed = v.length; let correct = 0;
  for (let i = 0; i < typed; i++) if (v[i] === S.text[i]) correct++;
  const bad = typed - correct, mins = Math.max(S.elapsed, 1) / 60;   // 1s floor avoids early WPM spikes
  const wpm = S.status === 'idle' ? 0 : Math.max(0, Math.round((typed / 5 - bad) / mins)); // net WPM
  return { typed, correct, bad, wpm, acc: typed ? Math.round(correct / typed * 100) : 100 };
}

function updateChars(start = 0, oldLength = 0) {
  const v = input.value, n = v.length, spanCount = S.chars.length;
  const first = S.spanAt[start] ?? spanCount;
  const stop = (S.spanAt[Math.max(n, oldLength)] ?? (spanCount - 1)) + 1;
  const touched = new Set();
  for (let i = first; i < stop; i++) {
    const node = S.chars[i], offset = S.offsets[i], expected = node.textContent;
    const actual = v.slice(offset, offset + expected.length);
    let state = offset >= n ? '' : (actual === expected ? 'ok' : 'bad');
    if (offset === n) state = 'cur';
    if (node.className !== state) node.className = state;
    // Keep only expected text in the passage. Typed/expected pairs are
    // rendered beside it in the Wrong words list, never as an overlay.
    touched.add(S.charWords[i]);
  }
  for (const word of touched) {
    let wrong = false;
    for (let i = word.start; i < Math.min(word.end, n); i++) {
      if (v[i] !== S.text[i]) { wrong = true; break; }
    }
    word.node.classList.toggle('word-miss', wrong);
  }
  queueCaret();
}

// Leave the passage still until the next character leaves the visible lines.
const afterLayout = fn => typeof requestAnimationFrame === 'function' ? requestAnimationFrame(fn) : fn();
let caretQueued = false;
function queueCaret() {
  if (caretQueued) return;
  caretQueued = true;
  afterLayout(() => {
    caretQueued = false;
    const n = input.value.length, cur = S.chars[S.spanAt[n] ?? (S.chars.length - 1)];
    if (!cur?.getBoundingClientRect || !view.getBoundingClientRect || !view.clientHeight) return;
    const frame = view.getBoundingClientRect(), glyph = cur.getBoundingClientRect();
    const top = glyph.top - frame.top, bottom = glyph.bottom - frame.top;
    if (top >= -1 && bottom <= view.clientHeight + 1) return;
    const line = parseFloat(getComputedStyle(view).lineHeight) || 44;
    if (top < -1) view.scrollTop = Math.max(0, view.scrollTop - Math.ceil(-top / line) * line);
    else if (bottom > view.clientHeight + 1) view.scrollTop += Math.ceil((bottom - view.clientHeight) / line) * line;
  });
}

let padQueued = false;
function queueKeyboardFit() {
  if (padQueued) return;
  padQueued = true;
  afterLayout(() => {
    padQueued = false;
    if (document.activeElement !== input || input.readOnly || !typingPad?.getBoundingClientRect) return;
    const vp = window.visualViewport;
    if (!vp || (vp.height === window.innerHeight && !window.matchMedia?.('(pointer: coarse)').matches)) return;
    const pad = typingPad.getBoundingClientRect(), top = vp.offsetTop + 12, bottom = vp.offsetTop + vp.height - 12;
    const delta = pad.top < top ? pad.top - top : pad.bottom > bottom ? Math.min(pad.bottom - bottom, pad.top - top) : 0;
    if (Math.abs(delta) > 2) window.scrollBy?.({ top: delta, behavior: 'instant' });
  });
}

function focusTyping(reveal = false) {
  if (input.readOnly) return;
  if (document.activeElement !== input) input.focus({ preventScroll: true });
  if (reveal) typingPad.scrollIntoView?.({ block: 'nearest', behavior: scrollBehavior() });
  queueCaret();
  queueKeyboardFit();
}

function installTypingFocus() {
  input.addEventListener('focus', () => { queueCaret(); queueKeyboardFit(); });
  if (typeof ResizeObserver === 'function') new ResizeObserver(queueCaret).observe(view);
  window.visualViewport?.addEventListener?.('resize', () => { queueCaret(); queueKeyboardFit(); });
  const panel = $('studioLiveResults'), summary = panel?.querySelector?.('summary');
  if (!summary) return;
  let resume = false;
  summary.addEventListener('pointerdown', event => {
    resume = event.button === 0 && document.activeElement === input && S.status === 'running';
    if (resume) event.preventDefault();     // keep the soft keyboard open during a quick glance
  });
  summary.addEventListener('pointercancel', () => { resume = false; });
  summary.addEventListener('click', event => {
    const restore = resume && event.detail > 0 && S.status === 'running';
    resume = false;
    if (restore) focusTyping();
  });
  panel.addEventListener('toggle', queueCaret);
}

/* Word review is separate from position-based scoring. Look ahead locally
   across a missing/extra space so a single separator doesn't cascade into
   incorrect pairs, and don't fault the unfinished prefix of a correct word. */
const WORD_REVIEW_LIMIT = 8, WORD_ATTEMPT_LIMIT = 24;
function wrongWordPairs(text, expected) {
  const actual = [...text.matchAll(/[^ ]+/g)].map(m => ({ word: m[0], start: m.index, end: m.index + m[0].length }));
  const pairs = [], matched = new Set(); let count = 0;
  const add = (typed, want, index = -1, span = 1) => {
    count++;
    if (pairs.length === WORD_REVIEW_LIMIT) pairs.shift();
    pairs.push({ typed, want, index, span });
  };
  const labelSpaces = n => n + (n === 1 ? ' space' : ' spaces');
  const leading = actual[0]?.start ?? text.length;
  if (leading > 0) add(labelSpaces(leading), 'No leading space');
  for (let a = 0, e = 0; a < actual.length;) {
    const { word, start, end } = actual[a], next = actual[a + 1];
    const want = expected[e], after = expected[e + 1], third = expected[e + 2];
    const open = end === text.length;
    let usedActual = 1, usedExpected = 1;
    if (want === undefined) {
      add(word, 'No word here');
      usedExpected = 0;
    } else if (word === want || (open && want.startsWith(word))) {
      if (word === want) matched.add(e);         // don't count an unfinished prefix as corrected
    } else if (next && next.start === end + 1 &&
      (word + next.word === want || (next.end === text.length && want.startsWith(word + next.word)))) {
      add(text.slice(start, next.end), want, e);
      usedActual = 2;
    } else if (after && word.startsWith(want)) {
      const extra = word.slice(want.length);
      const fits = tail => tail && (tail === after || (open && after.startsWith(tail)));
      if (fits(extra) || (extra.length > 1 && fits(extra.slice(1)))) {
        add(word, want + ' ' + after, e, 2);
        usedExpected = 2;                       // merged words, or a letter instead of their separator
      } else add(word, want, e);
    } else if (next?.word === want && (after === undefined || actual[a + 2]?.word === after)) {
      add(word, 'No word here');                 // one inserted word, clear realignment
      usedExpected = 0;
    } else if (next && third && word === after && next.word === third) {
      add('No word typed', want, e);            // one skipped word with a confirmed match after it
      matched.add(e + 1);
      usedExpected = 2;
    } else add(word, want, e);

    const prevEnd = actual[a + usedActual - 1].end;
    const gapTo = actual[a + usedActual]?.start ?? text.length;
    const gap = gapTo - prevEnd;
    const wantGap = expected[e + usedExpected] === undefined ? 0 : 1;
    if (gap > wantGap) add(labelSpaces(gap), wantGap ? '1 space' : 'No space here');
    a += usedActual; e += usedExpected;
  }
  return { pairs, count, matched };
}

function updateWrongWords() {
  const list = $('wrongWordsList'), empty = $('wrongWordsEmpty'), badge = $('wrongWordsCount'), overflow = $('wrongWordsOverflow');
  if (!list && !empty && !badge && !overflow) return;
  const text = input.value, { pairs, count, matched } = wrongWordPairs(text, S.expectedWords);
  for (const pair of pairs) {
    if (pair.index < 0) continue;
    const previous = S.mistakeWords.get(pair.index);
    if (previous?.typed === pair.typed && previous.want === pair.want) continue;
    S.mistakeWords.delete(pair.index);
    S.mistakeWords.set(pair.index, pair);
    if (S.mistakeWords.size > WORD_ATTEMPT_LIMIT) S.mistakeWords.delete(S.mistakeWords.keys().next().value);
  }
  const corrected = S.status === 'done' ? [...S.mistakeWords.values()]
    .filter(({ index, span }) => matched.has(index) && (span === 1 || matched.has(index + 1))) : [];
  const available = Math.max(0, WORD_REVIEW_LIMIT - pairs.length);
  const displayCorrected = available ? corrected.slice(-available).map(pair => ({ ...pair, corrected: true })) : [];
  const displayed = [...pairs, ...displayCorrected];
  const key = JSON.stringify([count, displayed, !!text]);
  if (S.wrongVersion === key) return;
  S.wrongVersion = key;
  if (list) {
    list.replaceChildren();
    list.hidden = !displayed.length;
    const cell = (style, label, value) => {
      const node = document.createElement('span'), readable = document.createElement('span');
      node.className = style; readable.className = 'sr-only'; readable.textContent = label;
      node.append(readable, value);
      return node;
    };
    for (const { typed, want, corrected: didCorrect } of displayed) {
      const row = document.createElement('li');
      const typedNode = cell('wrong-word-typed', 'You typed: ', typed);
      const expectedNode = cell('wrong-word-expected', 'Expected: ', want);
      if (didCorrect) {
        row.dataset.status = 'corrected';
        const tag = document.createElement('small'); tag.className = 'wrong-word-status'; tag.textContent = 'Corrected';
        typedNode.append(' ', tag);
      }
      row.append(typedNode, expectedNode); list.append(row);
    }
  }
  if (empty) {
    empty.hidden = displayed.length > 0;
    empty.textContent = text ? 'No words to correct.' : 'Missed words will appear here as you type.';
  }
  if (badge) {
    badge.textContent = count;
    badge.setAttribute('aria-label', count + (count === 1 ? ' typing issue' : ' typing issues'));
  }
  if (overflow) {
    overflow.hidden = count <= pairs.length;
    overflow.textContent = count > pairs.length ? 'Showing the latest ' + pairs.length + ' of ' + count + ' issues.' : '';
  }
}

function paintQuality() {
  const rating = $('typingQuality'), summary = $('typingQualitySummary'), c = S.coach;
  if ((!rating && !summary) || !c) return;
  const correct = c.attempts - c.misses, accuracy = c.attempts ? Math.round(100 * correct / c.attempts) : null;
  const grade = accuracy === null ? 'Ready' : accuracy >= 98 ? 'Excellent' : accuracy >= 90 ? 'Steady' : 'Slow down';
  const tally = accuracy === null ? 'Start typing to see your accuracy.'
    : accuracy + '% accuracy · ' + correct + ' of ' + c.attempts + ' attempts correct';
  if (rating && rating.textContent !== grade) {
    rating.textContent = grade;
    rating.dataset.level = accuracy === null ? 'ready' : accuracy >= 98 ? 'excellent' : accuracy >= 90 ? 'steady' : 'needs-work';
  }
  if (summary && summary.textContent !== tally) summary.textContent = tally;
}

function paint() {
  const s = stats(); let t, p;
  if (untimed()) { t = Math.floor(S.elapsed); p = s.typed / S.text.length; }
  else { t = S.status === 'idle' ? S.dur : Math.max(0, Math.ceil(S.dur - S.elapsed)); p = S.status === 'idle' ? 0 : Math.min(1, S.elapsed / S.dur); }
  $('wpm').textContent = s.wpm; $('acc').textContent = s.acc + '%'; $('err').textContent = s.bad; $('time').textContent = fmt(t);
  $('bar').style.width = (p * 100) + '%'; $('bar').parentElement.setAttribute('aria-valuenow', Math.round(p * 100));
  paintQuality();
}

function syncUI() {
  $$('[data-mode]').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === (S.mode === 'drill' ? 'practice' : S.mode)));
  $$('[data-dur]').forEach(b => { b.setAttribute('aria-pressed', +b.dataset.dur === S.dur); b.disabled = untimed(); });
  $$('[data-diff]').forEach(b => { b.setAttribute('aria-pressed', b.dataset.diff === S.diff); b.disabled = S.mode === 'daily' || S.mode === 'drill' || OWN.includes(S.mode); });
  $('newBtn').disabled = S.mode === 'daily' || S.mode === 'custom';
  $('endBtn').hidden = !untimed();
  $('timeLabel').textContent = untimed() ? 'Elapsed' : 'Time left';
  const status = $('drillStatus');
  if (status) {
    status.hidden = S.mode !== 'drill';
    status.textContent = S.mode === 'drill' ? 'Untimed focus drill · ' + S.drillKeys.map(displayKey).join(' · ') + ' · Does not set a personal best' : '';
  }
  const cb = $('customBox'); if (cb) cb.hidden = S.mode !== 'custom';
  const best = store.get('best', 0); $('best').textContent = best || '\u2013';
}

/* ---------- Test lifecycle ---------- */
function reset(newText, focus = true, reveal = false) {
  clearInterval(S.timer);
  S.status = 'idle'; S.elapsed = 0; S.previous = ''; S.last = null; S.coach = newCoach(); S.mistakeWords.clear(); S.wrongVersion = null;
  if (newText || !S.text) S.text = buildText();
  input.value = ''; input.readOnly = false; input.maxLength = S.text.length;
  $('results').hidden = true;
  view.scrollTop = 0;
  render(); updateChars(); updateWrongWords(); paint();
  if (focus) focusTyping(reveal);
}

function begin() {
  S.status = 'running'; S.start = performance.now();
  S.timer = setInterval(tick, 100);
}

function tick() {
  S.elapsed = (performance.now() - S.start) / 1000;
  if (!untimed() && S.elapsed >= S.dur) return finish(true);
  paint();
}

function finish(timeUp) {
  if (S.status !== 'running') return;
  clearInterval(S.timer);
  S.elapsed = timeUp ? S.dur : (performance.now() - S.start) / 1000;
  S.status = 'done'; input.readOnly = true;
  updateChars(input.value.length); updateWrongWords(); paint(); showResults();
}

function handleInput(event) {
  if (S.status === 'done' || event?.isComposing) return;
  if (S.status === 'running') {
    S.elapsed = (performance.now() - S.start) / 1000;
    if (!untimed() && S.elapsed >= S.dur) {
      input.value = S.previous;
      return finish(true);
    }
  }
  if (input.value.length > S.text.length) input.value = input.value.slice(0, S.text.length);
  const text = input.value, old = S.previous, n = text.length;
  if (S.status === 'idle' && n > 0) begin();
  const start = recordAttempts(old, text);
  if (start < n) beep(text[n - 1] === S.text[n - 1]);
  S.previous = text;
  updateChars(start, old.length); updateWrongWords(); paint();
  if (n >= S.text.length) finish(false);
}
input.addEventListener('input', handleInput);
input.addEventListener('compositionend', () => handleInput());

/* Fair play and caret control: no paste/drop, no moving the caret, no Enter */
['paste', 'drop', 'cut'].forEach(ev => input.addEventListener(ev, e => e.preventDefault()));
input.addEventListener('beforeinput', e => { if (/Paste|Drop/.test(e.inputType || '')) e.preventDefault(); });
input.addEventListener('keydown', e => { if (['Enter', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) e.preventDefault(); });
input.addEventListener('mouseup', () => input.setSelectionRange(input.value.length, input.value.length));

/* ---------- Results ---------- */
function showResults() {
  const s = stats(), prevBest = store.get('best', 0);
  const isBest = !untimed() && S.mode !== 'custom' && s.wpm > prevBest;   // custom text is not comparable, so it never sets a record
  if (isBest) store.set('best', s.wpm);
  const best = Math.max(prevBest, isBest ? s.wpm : 0);
  if (s.typed > 0) {
    const h = store.get('history', []);
    h.unshift({ t: Date.now(), mode: S.mode, wpm: s.wpm, acc: s.acc, sec: Math.round(S.elapsed) });
    store.set('history', h.slice(0, 10));
  }
  S.last = s;
  $('rWpm').textContent = s.wpm; $('rAcc').textContent = s.acc + '%'; $('rOk').textContent = s.correct;
  $('rBad').textContent = s.bad; $('rTotal').textContent = s.typed; $('rTime').textContent = fmt(Math.round(S.elapsed));
  $('newBest').hidden = !isBest;
  const ranked = renderCoaching(s);
  $('rMsg').textContent = coachNext(s, ranked);
  const okPct = s.typed ? s.correct / s.typed * 100 : 0;
  $('vizOk').style.width = okPct + '%'; $('vizBad').style.width = (s.typed ? 100 - okPct : 0) + '%';
  $('vizOkTxt').textContent = s.correct + ' correct, ' + s.bad + ' incorrect';
  $('vizBest').style.width = (best ? Math.min(100, s.wpm / best * 100) : 0) + '%';
  $('vizBestTxt').textContent = best ? 'This run: ' + s.wpm + ' WPM. Personal best: ' + best + ' WPM.' : 'No personal best yet (practice, drills and custom text do not count).';
  $('shareMsg').textContent = '';
  $('results').hidden = false; $('results').focus({ preventScroll: true });
  $('results').scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
  syncUI(); renderHistory();
}

function renderHistory() {
  const h = store.get('history', []), ol = $('historyList');
  ol.textContent = '';
  $('historyEmpty').hidden = h.length > 0;
  $('clearBtn').disabled = !h.length && !store.get('best', 0);
  h.forEach(r => {
    const li = document.createElement('li'), b = document.createElement('strong');
    b.textContent = r.wpm + ' WPM';
    li.append(b, ` at ${r.acc}% accuracy, ${MODES[r.mode] || r.mode}, ${fmt(r.sec)}, ${new Date(r.t).toLocaleDateString()}`);
    ol.append(li);
  });
}

async function copyText(t) {
  try { if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(t); return true; } } catch (e) { /* fall through */ }
  try {
    const ta = document.createElement('textarea'); ta.value = t; ta.style.cssText = 'position:fixed;opacity:0';
    document.body.append(ta); ta.select(); const ok = document.execCommand('copy'); ta.remove(); return ok;
  } catch (e) { return false; }
}

$('shareBtn').addEventListener('click', async () => {
  const s = S.last; if (!s) return;
  const text = `I typed ${s.wpm} WPM with ${s.acc}% accuracy in ${fmt(Math.round(S.elapsed))} (${MODES[S.mode]}) on TypeRush.`;
  const data = { title: 'My TypeRush result', text };
  if (/^https?:/.test(location.protocol)) data.url = location.href;
  if (navigator.share) {
    try { await navigator.share(data); $('shareMsg').textContent = 'Result shared.'; return; }
    catch (e) { if (e.name === 'AbortError') return; }   // user cancelled; otherwise fall back to copy
  }
  $('shareMsg').textContent = (await copyText(text)) ? 'Result copied to clipboard.' : 'Could not copy automatically: ' + text;
});

/* ---------- Controls ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.mode) S.mode = b.dataset.mode;
  else if (b.dataset.dur) S.dur = +b.dataset.dur;
  else if (b.dataset.diff) S.diff = b.dataset.diff;
  else return;
  syncUI(); reset(true, !b.closest('#studioOptions'));
});
$('restartBtn').addEventListener('click', () => reset(false));
$('againBtn').addEventListener('click', () => reset(true, true, true));   // fresh random text each new attempt
$('newBtn').addEventListener('click', () => reset(true));
$('endBtn').addEventListener('click', () => { if (S.status === 'running') finish(false); });
$('weakDrillBtn')?.addEventListener('click', () => {
  if (S.status !== 'done') return;
  const keys = weakKeys();
  if (!keys.length) return;
  S.mode = 'drill';
  S.drillKeys = keys;
  syncUI(); reset(true, true, true);
});
$('startPractice').addEventListener('click', () => { S.mode = 'practice'; syncUI(); reset(true, true, true); });
$('clearBtn').addEventListener('click', () => {
  if (!confirm('Erase all saved results and your personal best?')) return;
  store.del('history'); store.del('best'); syncUI(); renderHistory();
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape' || e.defaultPrevented || e.target?.closest?.('summary, #studioOptions, textarea, select, [contenteditable]')) return;
  e.preventDefault(); reset(false);
});   // Escape still restarts during typing, not while using a panel

/* ---------- Theme and sound ---------- */
function setTheme(t) {
  document.documentElement.dataset.theme = t; store.set('theme', t);
  $('themeBtn').setAttribute('aria-pressed', t === 'dark');
}
$('themeBtn').addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));

function setSound(on) {
  soundOn = on; store.set('sound', on);
  $('soundBtn').setAttribute('aria-pressed', on); $('soundBtn').textContent = 'Sound: ' + (on ? 'on' : 'off');
}
$('soundBtn').addEventListener('click', () => { setSound(!soundOn); input.focus({ preventScroll: true }); });

function beep(ok) {                                     // subtle tick for correct keys, lower tone for mistakes
  if (!soundOn) return;
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime;
    o.frequency.value = ok ? 660 : 180; g.gain.setValueAtTime(0.04, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
    o.connect(g); g.connect(audio.destination); o.start(t); o.stop(t + 0.06);
  } catch (e) { /* audio unavailable */ }
}

/* ---------- Init ---------- */
// Add the extra mode buttons next to Timed / Practice / Daily, plus the custom text box, and keep the hero stat in step
const modeGroup = document.querySelector('[aria-label="Test mode"]');
if (modeGroup) {
  modeGroup.style.flexWrap = 'wrap';
  [['words', 'Words'], ['code', 'Code'], ['quotes', 'Quotes'], ['custom', 'Custom']].forEach(([m, l]) => {
    const b = document.createElement('button'); b.dataset.mode = m; b.textContent = l; modeGroup.append(b);
  });
}
const pw = document.querySelector('.passage-wrap');
if (pw) {
  const cb = document.createElement('div'); cb.id = 'customBox'; cb.hidden = true; cb.style.marginBottom = '.9rem';
  cb.innerHTML = '<label for="customText" class="hint" style="display:block;margin-bottom:.3rem">Paste or type the text you want to practise (20 to 800 characters)</label><textarea id="customText" class="f" rows="3" maxlength="2000"></textarea><div class="actions"><button id="customGo" class="primary" type="button">Use this text</button><p id="customMsg" class="hint" role="status"></p></div>';
  pw.before(cb);
  S.custom = store.get('custom', ''); $('customText').value = S.custom;
  $('customGo').addEventListener('click', () => {
    const t = $('customText').value.replace(/\s+/g, ' ').trim().slice(0, 800);
    if (t.length < 20) { $('customMsg').textContent = 'Please enter at least 20 characters.'; return; }
    $('customMsg').textContent = ''; S.custom = t; store.set('custom', t); reset(true);
  });
}
const modeStat = document.querySelectorAll('.strip b')[2];
if (modeStat) modeStat.dataset.count = '7';
setTheme(store.get('theme', 'light'));
setSound(store.get('sound', false) === true);
installTypingFocus();
syncUI(); renderHistory(); reset(true, false);
})();
