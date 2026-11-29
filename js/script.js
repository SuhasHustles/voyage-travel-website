/* ============ Voyage — shared behaviour ============ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  del(k) { try { localStorage.removeItem(k); } catch {} }
};

/* ---------- Data ---------- */
const DESTINATIONS = [
  { id: 'alps', name: 'Swiss Alps', loc: 'Switzerland', cat: 'mountain', price: 157000, days: 7, rating: 4.9, desc: 'Cog railways, glacier trails and cosy chalets beneath snow-capped peaks.' },
  { id: 'bali', name: 'Bali', loc: 'Indonesia', cat: 'beach', price: 103000, days: 8, rating: 4.8, desc: 'Rice terraces, temple sunsets and surf-ready beaches on the Island of Gods.' },
  { id: 'amazon', name: 'Amazon Rainforest', loc: 'Brazil', cat: 'nature', price: 137000, days: 6, rating: 4.7, desc: 'Canopy walks, river cruises and wildlife encounters deep in the jungle.' },
  { id: 'sahara', name: 'Sahara Desert', loc: 'Morocco', cat: 'adventure', price: 93000, days: 5, rating: 4.8, desc: 'Camel treks across golden dunes and nights under a sky full of stars.' },
  { id: 'tokyo', name: 'Tokyo', loc: 'Japan', cat: 'city', price: 174000, days: 9, rating: 4.9, desc: 'Neon nights, world-class food and quiet shrines in the world’s busiest metropolis.' },
  { id: 'iceland', name: 'Northern Lights', loc: 'Iceland', cat: 'nature', price: 164000, days: 6, rating: 4.9, desc: 'Chase the aurora, soak in geothermal lagoons and drive past glaciers.' },
  { id: 'maldives', name: 'Maldives', loc: 'Indian Ocean', cat: 'beach', price: 203000, days: 5, rating: 4.9, desc: 'Overwater villas, turquoise lagoons and some of the best snorkelling on earth.' },
  { id: 'kyoto', name: 'Kyoto', loc: 'Japan', cat: 'city', price: 146000, days: 7, rating: 4.8, desc: 'Ancient temples, tea ceremonies and lantern-lit streets at golden hour.' },
  { id: 'patagonia', name: 'Patagonia', loc: 'Chile & Argentina', cat: 'mountain', price: 190000, days: 10, rating: 4.8, desc: 'Granite spires, wind-swept steppe and some of the planet’s finest trekking.' },
  { id: 'santorini', name: 'Santorini', loc: 'Greece', cat: 'city', price: 126000, days: 6, rating: 4.7, desc: 'Whitewashed villages, blue domes and caldera sunsets over the Aegean.' },
  { id: 'serengeti', name: 'Serengeti', loc: 'Tanzania', cat: 'adventure', price: 228000, days: 8, rating: 4.9, desc: 'Witness the great migration on an unforgettable safari across endless plains.' },
  { id: 'norway', name: 'Norwegian Fjords', loc: 'Norway', cat: 'nature', price: 152000, days: 7, rating: 4.8, desc: 'Cruise between sheer cliffs and waterfalls in the land of the midnight sun.' }
];
DESTINATIONS.forEach(d => { d.img = d.img || `img/${d.id}.jpg`; });
const GALLERY = DESTINATIONS.map(d => ({ src: d.img, title: d.name, place: d.loc, cat: d.cat }));

/* ---------- Photo fallback: if img/xxx.jpg is missing, use the built-in img/xxx.svg ---------- */
document.addEventListener('error', e => {
  const t = e.target;
  if (t && t.tagName === 'IMG' && /\.jpg$/i.test(t.src) && !/logo/.test(t.src)) t.src = t.src.replace(/\.jpg$/i, '.svg');
}, true);

/* ---------- Helpers ---------- */
function toast(msg, type = '') {
  let wrap = $('.toast-wrap');
  if (!wrap) { wrap = document.createElement('div'); wrap.className = 'toast-wrap'; document.body.appendChild(wrap); }
  const t = document.createElement('div');
  t.className = 'toast ' + type; t.textContent = msg; wrap.appendChild(t);
  setTimeout(() => { t.style.transition = 'opacity .4s'; t.style.opacity = 0; setTimeout(() => t.remove(), 400); }, 3600);
}
const Favs = {
  list() { return store.get('voyage-favs', []); },
  has(id) { return this.list().includes(id); },
  toggle(id) { const l = this.list(), i = l.indexOf(id); if (i > -1) l.splice(i, 1); else l.push(id); store.set('voyage-favs', l); return i === -1; }
};
const Cmp = { ids: [] };
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = n => '₹' + Math.round(n).toLocaleString('en-IN');

/* ---------- Theme ---------- */
function applyTheme(t) {
  document.documentElement.dataset.theme = t;
  $$('.theme-toggle').forEach(b => b.textContent = t === 'dark' ? '☀️' : '🌙');
}
applyTheme(store.get('voyage-theme', 'light'));
$$('.theme-toggle').forEach(b => b.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  store.set('voyage-theme', next); applyTheme(next);
}));

/* ---------- Navbar ---------- */
const nav = $('.navbar');
const onScroll = () => {
  nav && nav.classList.toggle('scrolled', window.scrollY > 40);
  const tt = $('.to-top'); tt && tt.classList.toggle('show', window.scrollY > 600);
};
window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
const links = $('.nav-links');
$('.menu-toggle')?.addEventListener('click', e => {
  links.classList.toggle('open'); e.currentTarget.textContent = links.classList.contains('open') ? '✕' : '☰';
});
$$('.nav-links a').forEach(a => a.addEventListener('click', () => { links.classList.remove('open'); const m = $('.menu-toggle'); if (m) m.textContent = '☰'; }));
const page = location.pathname.split('/').pop() || 'index.html';
$$('.nav-links a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === page));
$('.to-top')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ---------- Auth state ---------- */
const Auth = {
  users() { return store.get('voyage-users', [{ name: 'Demo Traveller', email: 'demo@voyage.com', password: 'Demo@1234' }]); },
  session() { return store.get('voyage-session', null); },
  login(u) { store.set('voyage-session', { name: u.name, email: u.email }); },
  logout() { store.del('voyage-session'); }
};
function renderUserChip() {
  const chip = $('.user-chip'); if (!chip) return;
  const s = Auth.session();
  chip.classList.toggle('show', !!s);
  $('.login-link')?.classList.toggle('hide', !!s);
  if ($('.login-link')) $('.login-link').style.display = s ? 'none' : '';
  if (s) {
    $('.avatar', chip).textContent = s.name.charAt(0).toUpperCase();
    $('.name', chip).textContent = s.name.split(' ')[0];
  }
}
$('.user-chip button')?.addEventListener('click', () => {
  Auth.logout(); renderUserChip(); toast('You have been logged out.');
  if (typeof showAuthState === 'function') showAuthState();
});
renderUserChip();

/* ---------- Scroll reveal & counters ---------- */
const io = new IntersectionObserver(entries => entries.forEach(en => {
  if (!en.isIntersecting) return;
  en.target.classList.add('in'); io.unobserve(en.target);
  $$('[data-count]', en.target).forEach(countUp);
  if (en.target.dataset.count) countUp(en.target);
}), { threshold: .15 });
$$('.reveal').forEach((el, i) => { el.style.transitionDelay = (el.dataset.delay || 0) + 'ms'; io.observe(el); });
function countUp(el) {
  if (el.dataset.done) return; el.dataset.done = 1;
  const end = +el.dataset.count, suffix = el.dataset.suffix || '', dur = 1600, t0 = performance.now();
  const step = t => { const p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3); el.textContent = Math.round(end * e).toLocaleString() + suffix; if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}

/* ---------- Typing effect ---------- */
const typed = $('.typed');
if (typed) {
  const words = JSON.parse(typed.dataset.words); let w = 0, c = 0, del = false;
  (function tick() {
    const word = words[w];
    typed.textContent = word.slice(0, c);
    if (!del && c === word.length) { del = true; return setTimeout(tick, 1600); }
    if (del && c === 0) { del = false; w = (w + 1) % words.length; }
    c += del ? -1 : 1; setTimeout(tick, del ? 45 : 95);
  })();
}

/* ---------- Cards ---------- */
function destCard(d, badge = '') {
  const fav = Favs.has(d.id), inCmp = Cmp.ids.includes(d.id);
  return `<article class="dest-card" data-id="${d.id}">
    <div class="dest-img"><img src="${d.img}" alt="${esc(d.name)}, ${esc(d.loc)}" loading="lazy"><span class="tag">${d.cat}</span><span class="rating">★ ${d.rating}</span>${badge ? `<span class="match-badge">${badge}</span>` : ''}<button type="button" class="fav${fav ? ' on' : ''}" data-fav="${d.id}" aria-pressed="${fav}" aria-label="Save ${esc(d.name)} to favourites" title="Save to favourites">♥</button></div>
    <div class="dest-body"><h3>${esc(d.name)}</h3><div class="loc">📍 ${esc(d.loc)} · ${d.days} days</div><p>${esc(d.desc)}</p>
    <div class="dest-foot"><div class="price">${money(d.price)} <small>/ person</small></div><div class="acts"><button type="button" class="btn btn-outline btn-sm cmp-btn${inCmp ? ' on' : ''}" data-cmp="${d.id}">${inCmp ? '✓ Added' : '⇄ Compare'}</button><button type="button" class="btn btn-primary btn-sm" data-open="${d.id}">Details</button></div></div></div></article>`;
}
document.addEventListener('click', e => {
  const t = e.target;
  const o = t.closest('[data-open]'); if (o) return openModal(o.dataset.open);
  const f = t.closest('[data-fav]'); if (f) return toggleFav(f.dataset.fav);
  const c = t.closest('[data-cmp]'); if (c) return toggleCmp(c.dataset.cmp);
  const r = t.closest('[data-cmprm]'); if (r) return toggleCmp(r.dataset.cmprm);
  if (t.closest('#cmpGo')) return openCompare();
  if (t.closest('#cmpClear')) { Cmp.ids = []; return syncCmp(); }
  const x = t.closest('[data-cancel]');
  if (x) { store.set('voyage-trips', store.get('voyage-trips', []).filter(k => String(k.id) !== x.dataset.cancel)); toast('Trip request cancelled.'); return renderDash(); }
  if (t.closest('[data-policy]')) { e.preventDefault(); openPolicy(); }
});

/* ---------- Favourites ---------- */
function toggleFav(id) {
  const on = Favs.toggle(id), d = DESTINATIONS.find(x => x.id === id);
  $$(`[data-fav="${id}"]`).forEach(b => { b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  toast(on ? `♥ ${d.name} saved to favourites` : `${d.name} removed from favourites`);
  document.dispatchEvent(new Event('favschange'));
}
document.addEventListener('favschange', () => renderDash());

/* ---------- Compare ---------- */
function toggleCmp(id) {
  const i = Cmp.ids.indexOf(id);
  if (i > -1) Cmp.ids.splice(i, 1);
  else { if (Cmp.ids.length >= 3) { Cmp.ids.shift(); toast('You can compare up to 3 destinations — the first was replaced.'); } Cmp.ids.push(id); }
  syncCmp();
}
function syncCmp() {
  $$('[data-cmp]').forEach(b => { const on = Cmp.ids.includes(b.dataset.cmp); b.classList.toggle('on', on); b.textContent = on ? '✓ Added' : '⇄ Compare'; });
  let bar = $('#cmpBar');
  if (!bar) {
    bar = document.createElement('div'); bar.id = 'cmpBar'; bar.className = 'cmp-bar';
    bar.innerHTML = '<strong>Compare</strong><div class="cmp-items"></div><button type="button" class="btn btn-primary btn-sm" id="cmpGo">Compare now</button><button type="button" class="icon-btn" id="cmpClear" aria-label="Clear comparison" title="Clear">✕</button>';
    document.body.appendChild(bar);
  }
  bar.classList.toggle('show', Cmp.ids.length > 0);
  $('.cmp-items', bar).innerHTML = Cmp.ids.map(id => { const d = DESTINATIONS.find(x => x.id === id); return `<span class="cmp-chip"><img src="${d.img}" alt="">${esc(d.name)}<button type="button" data-cmprm="${id}" aria-label="Remove ${esc(d.name)}">✕</button></span>`; }).join('');
  const go = $('#cmpGo'); go.disabled = Cmp.ids.length < 2; go.textContent = Cmp.ids.length < 2 ? 'Pick 1 more' : 'Compare now';
}
function openCompare() {
  const items = Cmp.ids.map(id => DESTINATIONS.find(d => d.id === id));
  if (items.length < 2) return;
  let m = $('#cmpModal');
  if (!m) {
    m = document.createElement('div'); m.id = 'cmpModal'; m.className = 'modal';
    m.innerHTML = '<div class="cmp-card" role="dialog" aria-modal="true" aria-label="Compare destinations"><button type="button" class="icon-btn modal-close" data-closecmp aria-label="Close">✕</button><h3 style="margin-bottom:18px">Side-by-side comparison</h3><div class="cmp-scroll"></div></div>';
    document.body.appendChild(m);
    m.addEventListener('click', e => { if (e.target === m || e.target.closest('[data-closecmp]')) m.classList.remove('open'); });
  }
  const rows = [
    ['Category', d => cap(d.cat)], ['Location', d => d.loc], ['Duration', d => d.days + ' days'],
    ['Rating', d => '★ ' + d.rating, d => d.rating, 'max'],
    ['Price / person', d => money(d.price), d => d.price, 'min'],
    ['Price per day', d => money(Math.round(d.price / d.days)), d => d.price / d.days, 'min']
  ];
  let html = `<table class="cmp-table"><thead><tr><th></th>${items.map(d => `<th><img src="${d.img}" alt="${esc(d.name)}"><h4>${esc(d.name)}</h4></th>`).join('')}</tr></thead><tbody>`;
  rows.forEach(([label, show, raw, best]) => {
    let win = null;
    if (raw) { const v = items.map(raw); win = best === 'max' ? Math.max(...v) : Math.min(...v); }
    html += `<tr><td>${label}</td>${items.map(d => { const w = raw && raw(d) === win; return `<td class="${w ? 'best' : ''}">${show(d)}${w ? ' <span class="best-tag">Best</span>' : ''}</td>`; }).join('')}</tr>`;
  });
  html += `<tr><td></td>${items.map(d => `<td><button type="button" class="btn btn-primary btn-sm" data-open="${d.id}" data-closecmp>Plan trip</button></td>`).join('')}</tr></tbody></table>`;
  $('.cmp-scroll', m).innerHTML = html; m.classList.add('open');
}

/* ---------- Privacy policy modal ---------- */
function openPolicy() {
  let m = $('#policyModal');
  if (!m) {
    m = document.createElement('div'); m.id = 'policyModal'; m.className = 'modal';
    m.innerHTML = `<div class="cmp-card policy" role="dialog" aria-modal="true" aria-label="Privacy policy"><button type="button" class="icon-btn modal-close" data-closepol aria-label="Close">✕</button>
      <h3>Privacy Policy</h3><p class="muted">Last updated: November 2026</p>
      <h4>1. What we store</h4><p>When you register, subscribe, send a message or request a trip, your details (name, email, trip choices) are saved <b>only in your own browser</b> using local storage. This demo website has no server and nothing is sent to anyone.</p>
      <h4>2. Passwords</h4><p>Passwords you create are kept in your browser for demonstration purposes only. A real production site would hash passwords on a secure server.</p>
      <h4>3. Cookies &amp; tracking</h4><p>We do not use advertising cookies or analytics. Your theme (light/dark), favourites and login session are remembered locally for convenience.</p>
      <h4>4. Your control</h4><p>You can log out, cancel trip requests, remove favourites, or clear all data at any time by clearing your browser’s site data.</p>
      <h4>5. Contact</h4><p>Questions? Use the contact form on the Login &amp; Contact page.</p>
      <button type="button" class="btn btn-primary" data-closepol style="margin-top:10px">I understand</button></div>`;
    document.body.appendChild(m);
    m.addEventListener('click', e => { if (e.target === m || e.target.closest('[data-closepol]')) m.classList.remove('open'); });
  }
  m.classList.add('open');
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') $$('#cmpModal.open,#policyModal.open').forEach(m => m.classList.remove('open')); });

/* ---------- Slider (works on existing .slide children) ---------- */
function initSlider(root, { auto = 5000 } = {}) {
  const track = $('.slider-track', root), slides = $$('.slide', track), dotsEl = $('.dots', root);
  let i = 0, timer;
  dotsEl.innerHTML = slides.map((_, n) => `<button aria-label="Go to slide ${n + 1}"></button>`).join('');
  const dots = $$('button', dotsEl);
  const go = n => {
    i = (n + slides.length) % slides.length;
    track.style.transform = `translateX(-${i * 100}%)`;
    dots.forEach((d, k) => d.classList.toggle('active', k === i));
  };
  const play = () => { if (!auto) return; stop(); timer = setInterval(() => go(i + 1), auto); };
  const stop = () => clearInterval(timer);
  $('.prev', root)?.addEventListener('click', () => { go(i - 1); play(); });
  $('.next', root)?.addEventListener('click', () => { go(i + 1); play(); });
  dots.forEach((d, k) => d.addEventListener('click', () => { go(k); play(); }));
  root.addEventListener('mouseenter', stop); root.addEventListener('mouseleave', play);
  let sx = 0;
  root.addEventListener('touchstart', e => { sx = e.touches[0].clientX; stop(); }, { passive: true });
  root.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1)); play(); });
  go(0); play();
}
const perView = () => innerWidth < 600 ? 1 : innerWidth < 980 ? 2 : 3;
function buildDestSlider() {
  const root = $('#destSlider'); if (!root) return;
  const n = perView(), items = DESTINATIONS.slice(0, 9);
  const track = $('.slider-track', root); track.innerHTML = '';
  for (let k = 0; k < items.length; k += n)
    track.insertAdjacentHTML('beforeend', `<div class="slide"><div class="slide-grid" style="--per:${n}">${items.slice(k, k + n).map(d => destCard(d)).join('')}</div></div>`);
  root._per = n; initSlider(root, { auto: 6000 });
}
buildDestSlider();
let lastPer = perView();
addEventListener('resize', () => { const p = perView(); if (p !== lastPer && $('#destSlider')) { lastPer = p; buildDestSlider(); } });
$$('.slider:not(#destSlider)').forEach(s => initSlider(s, { auto: 7000 }));

/* ---------- Hero search → destinations ---------- */
$('#heroSearch')?.addEventListener('submit', e => {
  e.preventDefault();
  const q = $('input', e.currentTarget).value.trim();
  location.href = 'destinations.html' + (q ? '?q=' + encodeURIComponent(q) : '');
});

/* ---------- Form validation toolkit ---------- */
const rules = {
  required: (v, l) => v.trim() ? '' : `${l} is required.`,
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Enter a valid email address (e.g. name@example.com).',
  min: n => (v, l) => v.trim().length >= n ? '' : `${l} must be at least ${n} characters.`,
  name: v => /^[A-Za-z][A-Za-z .'-]{1,}$/.test(v.trim()) ? '' : 'Use letters only (at least 2 characters).',
  password: v => v.length < 8 ? 'Password must be at least 8 characters.'
    : !/[A-Z]/.test(v) ? 'Add at least one uppercase letter.'
    : !/[a-z]/.test(v) ? 'Add at least one lowercase letter.'
    : !/\d/.test(v) ? 'Add at least one number.'
    : !/[^A-Za-z0-9]/.test(v) ? 'Add at least one special character.' : '',
  futureDate: v => { if (!v) return 'Please choose a travel date.'; return new Date(v) > new Date() ? '' : 'Travel date must be in the future.'; },
  travelers: v => { const n = +v; return Number.isInteger(n) && n >= 1 && n <= 12 ? '' : 'Choose between 1 and 12 travellers.'; }
};
function check(input, list, label) {
  const field = input.closest('.field'); let err = '';
  for (const r of list) { err = r(input.value, label); if (err) break; }
  field.classList.toggle('error', !!err); field.classList.toggle('valid', !err && input.value !== '');
  let m = $('.msg', field); if (!m) { m = document.createElement('div'); m.className = 'msg'; field.appendChild(m); }
  m.textContent = err; return !err;
}
function attach(form, map) {
  // map: { inputId: [rules, label] }
  const run = id => check($('#' + id, form) || $('#' + id), map[id][0], map[id][1]);
  Object.keys(map).forEach(id => {
    const el = $('#' + id); if (!el) return;
    el.addEventListener('blur', () => run(id));
    el.addEventListener('input', () => { if (el.closest('.field').classList.contains('error') || el.closest('.field').classList.contains('valid')) run(id); });
  });
  return () => Object.keys(map).map(run).every(Boolean);
}
const alertBox = (el, type, msg) => { el.className = 'alert show ' + type; el.textContent = msg; };

/* ---------- Newsletter (every page) ---------- */
$$('.news-form').forEach(f => {
  f.addEventListener('submit', e => {
    e.preventDefault();
    const inp = $('input', f), msg = $('.news-msg', f.parentElement), err = rules.email(inp.value);
    if (err) { msg.style.color = '#f87171'; msg.textContent = err; inp.focus(); return; }
    msg.style.color = '#5eead4'; msg.textContent = '🎉 Subscribed! Check your inbox soon.';
    toast('Thanks for subscribing to Voyage!'); f.reset();
  });
});

/* ---------- Destinations page ---------- */
const grid = $('#destGrid');
if (grid) {
  let cat = 'all', q = new URLSearchParams(location.search).get('q') || '';
  const input = $('#destSearch'), sort = $('#destSort'); input.value = q;
  const chips = $$('.chip[data-cat]');
  const render = () => {
    let list = DESTINATIONS.filter(d => (cat === 'all' || (cat === 'fav' ? Favs.has(d.id) : d.cat === cat)) && (`${d.name} ${d.loc} ${d.cat} ${d.desc}`).toLowerCase().includes(q.toLowerCase()));
    const s = sort.value;
    if (s === 'low') list.sort((a, b) => a.price - b.price); else if (s === 'high') list.sort((a, b) => b.price - a.price); else if (s === 'rating') list.sort((a, b) => b.rating - a.rating);
    grid.innerHTML = list.map(d => destCard(d)).join('');
    $$('.dest-card', grid).forEach((c, i) => { c.style.animation = `pop .45s ${i * 50}ms both`; });
    $('#destEmpty').style.display = list.length ? 'none' : 'block';
    const fc = $('.chip[data-cat=fav]'); if (fc) fc.textContent = `♥ Favourites (${Favs.list().length})`;
    if (cat === 'fav' && !list.length) $('#destEmpty').querySelector('h3').textContent = 'No favourites yet — tap the ♥ on any destination';
    $('#destCount').textContent = `${list.length} destination${list.length === 1 ? '' : 's'}`;
  };
  chips.forEach(c => c.addEventListener('click', () => { cat = c.dataset.cat; chips.forEach(x => x.classList.toggle('active', x === c)); render(); }));
  input.addEventListener('input', () => { q = input.value; render(); });
  sort.addEventListener('change', render);
  document.addEventListener('favschange', () => { if (cat === 'fav') render(); else { const fc = $('.chip[data-cat=fav]'); if (fc) fc.textContent = `♥ Favourites (${Favs.list().length})`; } });
  render();
}

/* ---------- Destination modal + trip form ---------- */
const modal = $('#tripModal');
function openModal(id) {
  if (!modal) { location.href = 'destinations.html?open=' + encodeURIComponent(id); return; }
  const d = DESTINATIONS.find(x => x.id === id); if (!d) return;
  $('.modal-img img', modal).src = d.img; $('.modal-img img', modal).alt = d.name;
  $('#mTitle').textContent = d.name;
  $('#mMeta').innerHTML = `<span>📍 ${esc(d.loc)}</span><span>🕒 ${d.days} days</span><span>⭐ ${d.rating}</span><span>💰 from ${money(d.price)}</span>`;
  $('#mDesc').textContent = d.desc;
  modal.dataset.id = d.id; modal.classList.add('open'); document.body.style.overflow = 'hidden';
  const s = Auth.session(); if (s) { $('#tName').value = s.name; $('#tEmail').value = s.email; }
  const dt = $('#tDate'); const tmr = new Date(Date.now() + 864e5); dt.min = tmr.toISOString().split('T')[0];
  updateTotal();
}
function closeModal() { modal?.classList.remove('open'); document.body.style.overflow = ''; $('#tripAlert')?.classList.remove('show'); }
function updateTotal() {
  const d = DESTINATIONS.find(x => x.id === modal.dataset.id); if (!d) return;
  const n = Math.max(1, Math.min(12, +$('#tPeople').value || 1));
  $('#tTotal').textContent = money(d.price * n);
}
if (modal) {
  $$('[data-close]', modal).forEach(b => b.addEventListener('click', closeModal));
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  $('#tPeople').addEventListener('input', updateTotal);
  const _open = new URLSearchParams(location.search).get('open'); if (_open) setTimeout(() => openModal(_open), 300);
  const validate = attach($('#tripForm'), {
    tName: [[rules.required, rules.name], 'Name'], tEmail: [[rules.required, rules.email], 'Email'],
    tDate: [[rules.futureDate], 'Date'], tPeople: [[rules.travelers], 'Travellers']
  });
  $('#tripForm').addEventListener('submit', e => {
    e.preventDefault();
    if (!validate()) return alertBox($('#tripAlert'), 'err', 'Please fix the highlighted fields.');
    const d = DESTINATIONS.find(x => x.id === modal.dataset.id);
    const trips = store.get('voyage-trips', []);
    const sess = Auth.session(), ppl = +$('#tPeople').value;
    trips.push({ id: Date.now(), destId: d.id, dest: d.name, name: $('#tName').value, email: $('#tEmail').value, date: $('#tDate').value, people: ppl, total: d.price * ppl, user: sess ? sess.email : null, at: Date.now() });
    store.set('voyage-trips', trips);
    alertBox($('#tripAlert'), 'ok', `✅ Request received! We’ll email ${$('#tEmail').value} within 24 hours.`);
    $('#tripAlert').insertAdjacentHTML('beforeend', ' <a href="login.html#mytrips" style="text-decoration:underline;font-weight:700">View My Trips →</a>');
    toast(`Trip request for ${d.name} sent!`); e.target.reset();
    setTimeout(closeModal, 3800);
  });
}

/* ---------- Gallery + lightbox ---------- */
const gal = $('#gallery');
if (gal) {
  let cat = 'all', shown = [], idx = 0;
  const lb = $('#lightbox');
  const render = () => {
    shown = GALLERY.filter(g => cat === 'all' || g.cat === cat);
    gal.innerHTML = shown.map((g, i) => `<figure class="g-item" tabindex="0" data-i="${i}" style="animation-delay:${i * 60}ms"><img src="${g.src}" alt="${esc(g.title)}, ${esc(g.place)}" loading="lazy"><figcaption class="g-cap">${esc(g.title)}<small>${esc(g.place)}</small></figcaption></figure>`).join('');
  };
  $$('.chip[data-cat]').forEach(c => c.addEventListener('click', () => { cat = c.dataset.cat; $$('.chip[data-cat]').forEach(x => x.classList.toggle('active', x === c)); render(); }));
  const show = n => {
    idx = (n + shown.length) % shown.length; const g = shown[idx];
    const img = $('img', lb); img.style.animation = 'none'; void img.offsetWidth; img.style.animation = '';
    img.src = g.src; img.alt = g.title;
    $('.lb-cap', lb).innerHTML = `${esc(g.title)}<small>${esc(g.place)}</small>`;
    $('.lb-count', lb).textContent = `${idx + 1} / ${shown.length}`;
  };
  const open = n => { show(n); lb.classList.add('open'); document.body.style.overflow = 'hidden'; };
  const close = () => { lb.classList.remove('open'); document.body.style.overflow = ''; };
  gal.addEventListener('click', e => { const f = e.target.closest('.g-item'); if (f) open(+f.dataset.i); });
  gal.addEventListener('keydown', e => { if (e.key === 'Enter') { const f = e.target.closest('.g-item'); f && open(+f.dataset.i); } });
  $('.lb-close', lb).addEventListener('click', close);
  $('.lb-prev', lb).addEventListener('click', () => show(idx - 1));
  $('.lb-next', lb).addEventListener('click', () => show(idx + 1));
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(idx - 1); if (e.key === 'ArrowRight') show(idx + 1);
  });
  let sx = 0;
  lb.addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true });
  lb.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1)); });
  render();
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* ---------- FAQ ---------- */
$$('.faq-item').forEach(item => $('.faq-q', item).addEventListener('click', () => {
  const open = item.classList.toggle('open'); const a = $('.faq-a', item);
  a.style.maxHeight = open ? a.scrollHeight + 24 + 'px' : 0;
}));

/* ---------- Login / Register ---------- */
const loginForm = $('#loginForm');
function showAuthState() {
  const s = Auth.session(), panel = $('#welcomePanel'), card = $('#authForms');
  if (!panel) return;
  panel.classList.toggle('show', !!s); card.style.display = s ? 'none' : 'block';
  if (s) $('#wName').textContent = s.name;
  renderDash();
}
if (loginForm) {
  const tabs = $('.tabs'), tabBtns = $$('.tabs button');
  const switchTab = which => {
    tabs.classList.toggle('reg', which === 'register');
    tabBtns.forEach(b => b.classList.toggle('active', b.dataset.tab === which));
    $$('.form-pane').forEach(p => p.classList.toggle('active', p.id === which + 'Pane'));
    tabs.style.display = which === 'forgot' ? 'none' : '';
    const T = { login: ['Welcome back 👋', 'Log in to manage your trips and saved destinations.'], register: ['Create your account ✨', 'Join Voyage and start planning your next adventure.'], forgot: ['Reset your password 🔑', 'Enter your registered email and we’ll help you set a new password.'] };
    $('#authTitle').textContent = T[which][0]; $('#authSub').textContent = T[which][1];
  };
  tabBtns.forEach(b => b.addEventListener('click', () => switchTab(b.dataset.tab)));
  $$('[data-switch]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); switchTab(a.dataset.switch); }));
  if (location.hash === '#register') switchTab('register');
  if (location.hash === '#forgot') switchTab('forgot');

  $$('.toggle-pw').forEach(b => b.addEventListener('click', () => {
    const i = b.previousElementSibling; const show = i.type === 'password'; i.type = show ? 'text' : 'password'; b.textContent = show ? '🙈' : '👁️';
  }));

  const vLogin = attach(loginForm, { lEmail: [[rules.required, rules.email], 'Email'], lPass: [[rules.required], 'Password'] });
  loginForm.addEventListener('submit', e => {
    e.preventDefault(); const al = $('#loginAlert');
    if (!vLogin()) return alertBox(al, 'err', 'Please fix the highlighted fields.');
    const email = $('#lEmail').value.trim().toLowerCase(), pw = $('#lPass').value;
    const user = Auth.users().find(u => u.email.toLowerCase() === email && u.password === pw);
    if (!user) return alertBox(al, 'err', 'Incorrect email or password. Please try again.');
    Auth.login(user); alertBox(al, 'ok', `Login successful! Welcome back, ${user.name.split(' ')[0]}. Redirecting…`);
    renderUserChip(); toast(`Welcome back, ${user.name.split(' ')[0]}! 🌍`);
    setTimeout(() => { location.href = 'index.html'; }, 1400);
  });
  $('#demoFill')?.addEventListener('click', () => { $('#lEmail').value = 'demo@voyage.com'; $('#lPass').value = 'Demo@1234'; vLogin(); });

  const pw = $('#rPass'), bar = $('.strength i'), lbl = $('.strength-label');
  pw.addEventListener('input', () => {
    const v = pw.value; let sc = 0;
    if (v.length >= 8) sc++; if (/[A-Z]/.test(v) && /[a-z]/.test(v)) sc++; if (/\d/.test(v)) sc++; if (/[^A-Za-z0-9]/.test(v)) sc++;
    const L = [['Too weak', '#dc2626'], ['Weak', '#f97316'], ['Fair', '#f59e0b'], ['Good', '#84cc16'], ['Strong', '#16a34a']][v ? sc : 0];
    bar.style.width = (v ? Math.max(sc, 1) * 25 : 0) + '%'; bar.style.background = L[1]; lbl.textContent = v ? 'Strength: ' + L[0] : '';
  });
  const regForm = $('#registerForm');
  const vReg = attach(regForm, {
    rName: [[rules.required, rules.name], 'Name'], rEmail: [[rules.required, rules.email], 'Email'],
    rPass: [[rules.required, rules.password], 'Password'],
    rConf: [[(v) => v === $('#rPass').value ? (v ? '' : 'Please confirm your password.') : 'Passwords do not match.'], 'Confirm']
  });
  $('#rPass').addEventListener('input', () => { if ($('#rConf').value) check($('#rConf'), [v => v === $('#rPass').value ? '' : 'Passwords do not match.'], 'Confirm'); });
  regForm.addEventListener('submit', e => {
    e.preventDefault(); const al = $('#regAlert'); let ok = vReg();
    const terms = $('#rTerms'); if (!terms.checked) { ok = false; alertBox(al, 'err', 'You must accept the terms to continue.'); }
    if (!ok) { if (terms.checked) alertBox(al, 'err', 'Please fix the highlighted fields.'); return; }
    const users = Auth.users(), email = $('#rEmail').value.trim().toLowerCase();
    if (users.some(u => u.email.toLowerCase() === email)) return alertBox(al, 'err', 'An account with this email already exists. Try logging in.');
    const u = { name: $('#rName').value.trim(), email, password: $('#rPass').value };
    users.push(u); store.set('voyage-users', users); Auth.login(u); renderUserChip();
    alertBox(al, 'ok', '🎉 Account created! Redirecting you to the homepage…'); toast('Account created successfully!');
    setTimeout(() => { location.href = 'index.html'; }, 1500);
  });
  $('#logoutBtn')?.addEventListener('click', () => { Auth.logout(); renderUserChip(); showAuthState(); toast('Logged out.'); });
  /* Forgot password (demo flow: find account -> set new password) */
  const fForm = $('#forgotForm'); let resetEmail = '';
  const vF1 = attach(fForm, { fEmail: [[rules.required, rules.email], 'Email'] });
  const vF2 = attach(fForm, {
    fPass: [[rules.required, rules.password], 'Password'],
    fConf: [[v => v === $('#fPass').value ? (v ? '' : 'Please confirm your password.') : 'Passwords do not match.'], 'Confirm']
  });
  fForm.addEventListener('submit', e => {
    e.preventDefault(); const al = $('#forgotAlert');
    if (!resetEmail) {
      if (!vF1()) return alertBox(al, 'err', 'Please enter a valid email address.');
      const email = $('#fEmail').value.trim().toLowerCase();
      if (!Auth.users().some(u => u.email.toLowerCase() === email)) return alertBox(al, 'err', 'No account found with this email. Please check it or register.');
      resetEmail = email; $('#fStep1').style.display = 'none'; $('#fStep2').style.display = 'block';
      alertBox(al, 'ok', `Account found. Choose a new password for ${email}. (Demo: a real site would email you a reset link.)`);
    } else {
      if (!vF2()) return alertBox(al, 'err', 'Please fix the highlighted fields.');
      const users = Auth.users(), u = users.find(x => x.email.toLowerCase() === resetEmail);
      u.password = $('#fPass').value; store.set('voyage-users', users);
      fForm.reset(); $$('.field', fForm).forEach(f => f.classList.remove('valid', 'error'));
      $('#fStep1').style.display = 'block'; $('#fStep2').style.display = 'none'; al.className = 'alert'; resetEmail = '';
      switchTab('login'); $('#lEmail').value = u.email; toast('Password reset successfully! Please log in.');
      alertBox($('#loginAlert'), 'ok', 'Password updated. You can now log in with your new password.');
    }
  });
  showAuthState();
}

/* ---------- My Trips & Favourites dashboard ---------- */
function renderDash() {
  const area = $('#tripsArea'); if (!area) return;
  const s = Auth.session();
  $('#tripsLocked').style.display = s ? 'none' : 'block'; area.style.display = s ? 'grid' : 'none';
  const favs = Favs.list().map(id => DESTINATIONS.find(d => d.id === id)).filter(Boolean);
  if (!s) return;
  const me = s.email.toLowerCase();
  const trips = store.get('voyage-trips', []).filter(t => (t.user || '').toLowerCase() === me || (t.email || '').toLowerCase() === me).sort((a, b) => b.at - a.at);
  const fmt = v => new Date(v).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  $('#tripCount').textContent = trips.length; $('#favCount').textContent = favs.length;
  $('#tripList').innerHTML = trips.length ? trips.map(t => { const d = DESTINATIONS.find(x => x.id === t.destId); return `<div class="trip-item"><img src="${d ? d.img : 'img/logo.png'}" alt=""><div class="ti-main"><h4>${esc(t.dest)}</h4><p>📅 ${fmt(t.date)} · 👥 ${t.people} traveller${t.people > 1 ? 's' : ''}</p><p><b class="price">${money(t.total || 0)}</b> <span class="badge">Quote requested</span></p></div><button type="button" class="icon-btn" data-cancel="${t.id}" title="Cancel request" aria-label="Cancel request">🗑</button></div>`; }).join('')
    : '<div class="empty-note">No trip requests yet. <a href="destinations.html">Plan your first trip →</a></div>';
  $('#favList').innerHTML = favs.length ? favs.map(d => `<div class="trip-item"><img src="${d.img}" alt=""><div class="ti-main"><h4>${esc(d.name)}</h4><p>📍 ${esc(d.loc)} · from ${money(d.price)}</p><a class="link-btn" href="destinations.html?open=${d.id}">Plan this trip →</a></div><button type="button" class="icon-btn fav on" data-fav="${d.id}" title="Remove from favourites" aria-label="Remove from favourites">♥</button></div>`).join('')
    : '<div class="empty-note">No favourites yet. Tap the ♥ on any destination.</div>';
}
renderDash();

/* ---------- Contact form ---------- */
const contact = $('#contactForm');
if (contact) {
  const v = attach(contact, {
    cName: [[rules.required, rules.name], 'Name'], cEmail: [[rules.required, rules.email], 'Email'],
    cSubject: [[rules.required], 'Subject'], cMsg: [[rules.required, rules.min(10)], 'Message']
  });
  const counter = $('#cCount'); $('#cMsg').addEventListener('input', e => counter.textContent = `${e.target.value.length} / 500`);
  contact.addEventListener('submit', e => {
    e.preventDefault(); const al = $('#contactAlert');
    if (!v()) return alertBox(al, 'err', 'Please correct the errors above and try again.');
    const msgs = store.get('voyage-messages', []); msgs.push({ name: $('#cName').value, email: $('#cEmail').value, subject: $('#cSubject').value, msg: $('#cMsg').value, at: Date.now() });
    store.set('voyage-messages', msgs);
    alertBox(al, 'ok', `✅ Thanks ${$('#cName').value.split(' ')[0]}! Your message has been sent — we’ll reply within one business day.`);
    toast('Message sent successfully!'); contact.reset(); $$('.field', contact).forEach(f => f.classList.remove('valid')); counter.textContent = '0 / 500';
  });
}


/* ---------- Voyage Smart Match (home page quiz) ---------- */
(function initMatch() {
  const root = $('#matchCard'); if (!root) return;
  const steps = [
    { q: 'What’s your travel vibe?', key: 'cat', opts: [['🏔️', 'Mountains', 'mountain'], ['🏖️', 'Beaches', 'beach'], ['🌿', 'Nature', 'nature'], ['🏙️', 'Cities', 'city'], ['🧗', 'Adventure', 'adventure']] },
    { q: 'What’s your budget per person?', key: 'budget', opts: [['💵', 'Under ₹1,25,000', 125000], ['💳', 'Up to ₹1,65,000', 165000], ['💎', '₹1,65,000 and above', 99999999]] },
    { q: 'How many days can you travel?', key: 'days', opts: [['⚡', '5–6 days', [5, 6]], ['🗓️', '7–8 days', [7, 8]], ['🧳', '9+ days', [9, 14]]] }
  ];
  let i = 0, ans = {};
  const bar = $('.match-progress i', root), box = $('#matchStep');
  const animate = () => { box.classList.remove('anim'); void box.offsetWidth; box.classList.add('anim'); };
  function render() {
    if (i >= steps.length) return result();
    const st = steps[i]; bar.style.width = (i / steps.length * 100) + '%';
    box.innerHTML = `<p class="match-q"><small>Question ${i + 1} of ${steps.length}</small>${st.q}</p><div class="match-opts">${st.opts.map((o, k) => `<button type="button" class="match-opt" data-k="${k}"><span>${o[0]}</span>${o[1]}</button>`).join('')}</div>${i ? '<button type="button" class="link-btn" id="matchBack">← Back</button>' : ''}`;
    animate();
  }
  function score(d) {
    let sc = d.cat === ans.cat ? 50 : 0;
    sc += d.price <= ans.budget ? 30 : Math.max(0, 30 - (d.price - ans.budget) / 3300);
    const [a, b] = ans.days, dist = d.days < a ? a - d.days : d.days > b ? d.days - b : 0;
    return Math.round(sc + Math.max(0, 20 - dist * 5));
  }
  function result() {
    bar.style.width = '100%';
    const top = DESTINATIONS.map(d => ({ d, s: score(d) })).sort((x, y) => y.s - x.s || y.d.rating - x.d.rating).slice(0, 3);
    box.innerHTML = `<p class="match-q"><small>Your results</small>Your top matches 🎯</p><div class="grid grid-3">${top.map(({ d, s }) => destCard(d, s + '% match')).join('')}</div><div style="text-align:center;margin-top:26px"><button type="button" class="btn btn-outline" id="matchAgain">↺ Start over</button></div>`;
    animate();
  }
  box.addEventListener('click', e => {
    const o = e.target.closest('.match-opt');
    if (o) { ans[steps[i].key] = steps[i].opts[+o.dataset.k][2]; i++; render(); }
    else if (e.target.id === 'matchBack') { i--; render(); }
    else if (e.target.id === 'matchAgain') { i = 0; ans = {}; render(); }
  });
  render();
})();

/* ---------- Loading screen (home page, once per session) ---------- */
(function loader() {
  const el = $('#loader'); if (!el) return;
  const hide = () => { el.classList.add('hide'); document.body.classList.remove('loading'); try { sessionStorage.setItem('voyage-loaded', '1'); } catch {} setTimeout(() => el.remove(), 800); };
  document.body.classList.add('loading');
  let done = false; const go = () => { if (!done) { done = true; setTimeout(hide, 1500); } };
  if (document.readyState === 'complete') go(); else addEventListener('load', go);
  setTimeout(() => { if (!done) { done = true; hide(); } }, 4000);
})();
