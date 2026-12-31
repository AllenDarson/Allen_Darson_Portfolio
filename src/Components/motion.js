// Design-only effects. No app state is read or changed.
export default function initMotion() {
  if (!document.getElementById('inter-font')) {
    const l = document.createElement('link');
    l.id = 'inter-font'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap';
    document.head.appendChild(l);
  }
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const REVEAL = '#about h4,#about p,.ad-stage,.ad-net,#projects .mySwiper,.ad-about-section h2,.ad-projects-section-title,.ad-contact-title,.ad-timeline-card,.ad-stage,.ad-project-card,.ad-glass-card,.ad-footer-content';
  const TILT = '.ad-project-card,.ad-mile-card,.ad-glass-card,#about .col-md-8';
  const seen = new WeakSet();

  const io = new IntersectionObserver(entries => {
    let n = 0;
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      io.unobserve(target);
      target.animate(
        [{ opacity: 0, transform: 'perspective(900px) translate3d(0,50px,-80px) rotateX(16deg)' },
         { opacity: 1, transform: 'perspective(900px) translate3d(0,0,0) rotateX(0)' }],
        { duration: 800, delay: n++ * 80, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' });
    });
  }, { rootMargin: '0px 0px -8% 0px' });

  const scan = () => document.querySelectorAll(REVEAL).forEach(el => {
    if (!seen.has(el)) { seen.add(el); io.observe(el); }
  });
  const miles = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) en.target.classList.add('ad-active');
    const all = [...document.querySelectorAll('.ad-mile')];
    const out = document.querySelector('.ad-journey-count');
    if (en.isIntersecting && out) out.textContent = `0${all.indexOf(en.target) + 1} / 0${all.length}`;
  }), { rootMargin: '-40% 0px -45% 0px' });
  document.querySelectorAll('.ad-mile').forEach(el => miles.observe(el));
  let queued = 0;
  const mo = new MutationObserver(() => {
    if (!queued) queued = requestAnimationFrame(() => { queued = 0; scan(); });
  });
  if (!calm) { scan(); mo.observe(document.body, { childList: true, subtree: true }); }

  let card = null, frame = 0, x = 0, y = 0;
  const reset = () => { if (card) card.classList.remove('ad-tilting'); card = null; };
  const paint = () => {
    frame = 0;
    if (!card) return;
    const r = card.getBoundingClientRect();
    const px = (x - r.left) / r.width, py = (y - r.top) / r.height;
    const max = r.width > 500 ? 3 : 8;   // gentler on wide cards
    card.style.setProperty('--rx', `${(0.5 - py) * max}deg`);
    card.style.setProperty('--ry', `${(px - 0.5) * max}deg`);
    card.style.setProperty('--mx', `${px * 100}%`);
    card.style.setProperty('--my', `${py * 100}%`);
  };
  const move = e => {
    const next = e.target.closest ? e.target.closest(TILT) : null;
    if (next !== card) { reset(); card = next; if (card) card.classList.add('ad-tilting'); }
    x = e.clientX; y = e.clientY;
    if (card && !frame) frame = requestAnimationFrame(paint);
  };
  if (fine && !calm) {
    document.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', reset);
  }

  // ripple from the day/night button
  const ripple = e => {
    const b = e.target.closest('.ad-theme-toggle-icon');
    if (!b || calm) return;
    const r = b.getBoundingClientRect();
    const dot = document.createElement('span');
    dot.className = 'ad-theme-ripple';
    dot.style.left = `${r.left + r.width / 2}px`;
    dot.style.top = `${r.top + r.height / 2}px`;
    document.body.appendChild(dot);
    setTimeout(() => dot.remove(), 750);
  };
  document.addEventListener('click', ripple);

  // "book" transition for in-page links
  let timers = [];
  // one study note per section
  const NOTES = {
    home: ['Switch vs Router', ['Switch: Layer 2', 'Forwards frames by MAC', 'Router: Layer 3', 'Forwards packets by IP', 'VLANs split broadcasts'], 'Switches connect, routers direct.'],
    about: ['Private IPv4', ['10.0.0.0/8', '172.16.0.0/12', '192.168.0.0/16', 'Loopback 127.0.0.0/8', 'APIPA 169.254.0.0/16'], 'A 169.254 address means no DHCP reply.'],
    skills: ['OSI Model', ['7  Application', '6  Presentation', '5  Session', '4  Transport', '3  Network', '2  Data Link', '1  Physical'], 'Troubleshoot from Layer 1 up.'],
    projects: ['Common Ports', ['22  SSH', '53  DNS', '67/68  DHCP', '80  HTTP', '443  HTTPS'], 'Ports tell services apart.'],
    'contact-section': ['TCP Handshake', ['1  SYN  →', '2  ←  SYN-ACK', '3  ACK  →', 'Connection established'], 'Say hello, I will reply with an ACK.'],
  };
  const notePage = hash => {
    const [title, rows, tip] = NOTES[hash.slice(1)] || NOTES.home;
    return `<small>FIELD NOTE</small><h6>${title}</h6><ul>`
      + rows.map((r, i) => `<li style="--i:${i}">${r}</li>`).join('') + `</ul><p>${tip}</p>`;
  };
  const openBook = e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || calm || e.button || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const hash = a.getAttribute('href');
    const target = document.getElementById(hash.slice(1));
    if (!target) return;
    e.preventDefault();
    if (document.querySelector('.ad-cover')) return;
    const cover = document.createElement('div');
    cover.className = 'ad-cover';
    // rings, a tome with fanning pages, then a dive into the section
    // hardback with spine, page block, bending pages and a two-sided cover
    const strip = n => (n ? `<i class="ad-seg">${strip(n - 1)}</i>` : '');
    cover.innerHTML = '<i class="ad-halo"></i><i class="ad-halo"></i><div class="ad-bk">'
      + '<div class="ad-bk-back"></div><div class="ad-bk-block">' + notePage(hash) + '</div>'
      + [0, 1, 2].map(n => `<div class="ad-page3d" style="--n:${n}">${strip(5)}</div>`).join('')
      + '<div class="ad-bk-cover"><div class="ad-face"><small>NETWORK FIELD GUIDE</small><b></b><em>Allen Darson C</em></div><div class="ad-face ad-inside"></div></div>'
      + '<div class="ad-bk-spine"></div></div>';
    cover.querySelectorAll('.ad-face b').forEach(el => { el.textContent = hash.slice(1).replace('-section', ''); });
    // tap to skip
    cover.addEventListener('click', () => {
      timers.forEach(clearTimeout); cover.remove();
      target.scrollIntoView({ behavior: 'instant' }); window.history.pushState(null, '', hash);
    });
    document.body.appendChild(cover);
    timers = [
      setTimeout(() => { target.scrollIntoView({ behavior: 'instant' }); window.history.pushState(null, '', hash); }, 1300),
      setTimeout(() => cover.remove(), 3000),
    ];
  };
  document.addEventListener('click', openBook);

  // liquid pill that flows between navbar links
  const home = () => document.querySelector('.navbar-nav .nav-link');
  const flow = link => {
    const list = link && link.closest('.navbar-nav');
    if (!list || !link.offsetWidth) return;
    let pill = list.querySelector('.ad-liquid');
    if (!pill) { pill = document.createElement('li'); pill.className = 'ad-liquid'; pill.setAttribute('aria-hidden', 'true'); pill.appendChild(document.createElement('span')); list.appendChild(pill); }
    pill.style.width = `${link.offsetWidth}px`;
    pill.style.height = `${link.offsetHeight}px`;
    pill.style.transform = `translate3d(${link.offsetLeft}px,${link.offsetTop}px,0)`;
    if (!calm && pill.last !== link) pill.firstChild.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.3,.78)' }, { transform: 'scale(.94,1.08)' }, { transform: 'scale(1)' }], { duration: 550, easing: 'ease-out' });
    pill.last = link;
  };
  let chosen = null;
  const over = e => {
    const l = e.target.closest('.navbar-nav .nav-link'); if (l) flow(l);
    // jelly wobble on social icons (uses `scale`, so it never interrupts their other motion)
    const icon = e.target.closest('.ad-icon-balloon,.ad-footer-icon-btn,.ad-theme-toggle-icon,.scroll-to-top');
    if (icon && !calm && !icon.contains(e.relatedTarget)) icon.animate(
      { scale: ['1', '1.3 0.78', '0.86 1.18', '1.12 0.92', '0.97 1.04', '1'] },
      { duration: 750, easing: 'ease-out' });
  };
  const out = e => { const list = e.target.closest('.navbar-nav'); if (list && !list.contains(e.relatedTarget)) flow(chosen || home()); };
  const pick = e => { const l = e.target.closest('.navbar-nav .nav-link'); if (l) { chosen = l; flow(l); } };
  const resize = () => flow(chosen || home());
  const first = setTimeout(resize, 3600);
  document.addEventListener('pointerover', over);
  document.addEventListener('pointerout', out);
  document.addEventListener('click', pick);
  window.addEventListener('resize', resize);

  // rest the looping animations of sections that are off screen
  const rest = new IntersectionObserver(es => es.forEach(en => en.target.classList.toggle('ad-off', !en.isIntersecting)), { rootMargin: '120px 0px' });
  document.querySelectorAll('#home,#about,#skills,#projects,#contact-section,footer').forEach(el => rest.observe(el));

  // scroll ruler: tick marks, section stops and a 3D flip label
  const STOPS = [['home', 'Home'], ['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'], ['contact-section', 'Contact']];
  const ruler = document.createElement('div');
  ruler.className = 'ad-ruler';
  ruler.innerHTML = '<div class="ad-ticks"></div>'
    + STOPS.map(([id, name]) => `<a class="ad-stop" href="#${id}" aria-label="${name}"><span>${name}</span></a>`).join('')
    + '<div class="ad-now" aria-hidden="true"><div class="ad-tag"><small></small><b></b></div></div>';
  document.body.appendChild(ruler);
  document.documentElement.classList.add('ad-has-ruler');
  const stops = ruler.querySelectorAll('.ad-stop'), now = ruler.querySelector('.ad-now'), tag = now.firstChild;
  let current = -1, tick = 0;
  const maxScroll = () => Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const draw = () => {
    tick = 0;
    const max = maxScroll(), h = ruler.clientHeight, y = window.scrollY;
    const tops = STOPS.map(([id]) => { const el = document.getElementById(id); return el ? el.getBoundingClientRect().top + y : 0; });
    let i = 0;
    tops.forEach((t, n) => { if (t <= y + window.innerHeight * 0.45) i = n; });
    if (y >= max - 4) i = STOPS.length - 1;
    stops.forEach((el, n) => { el.style.top = `${Math.min(1, tops[n] / max) * 100}%`; el.classList.toggle('ad-on', n === i); });
    now.style.transform = `translate3d(0,${Math.min(1, y / max) * h}px,0)`;
    if (i !== current) {
      tag.firstChild.textContent = `0${i + 1}`;
      tag.lastChild.textContent = STOPS[i][1];
      if (!calm) tag.animate(
        [{ transform: `perspective(400px) rotateX(${i > current ? -100 : 100}deg) translateZ(-40px)`, opacity: 0 },
         { transform: 'perspective(400px) rotateX(0) translateZ(0)', opacity: 1 }],
        { duration: 600, easing: 'cubic-bezier(.34,1.45,.64,1)' });
      current = i;
    }
  };
  const queue = () => { if (!tick) tick = requestAnimationFrame(draw); };
  const sizes = new ResizeObserver(queue);
  sizes.observe(document.body);
  window.addEventListener('scroll', queue, { passive: true });
  const drag = e => {
    if (e.target.closest('.ad-stop') || (e.type === 'pointermove' && !ruler.hasPointerCapture(e.pointerId))) return;
    if (e.type === 'pointerdown') { e.preventDefault(); ruler.setPointerCapture(e.pointerId); }
    const r = ruler.getBoundingClientRect();
    window.scrollTo({ top: ((e.clientY - r.top) / r.height) * maxScroll(), behavior: 'instant' });
  };
  ruler.addEventListener('pointerdown', drag);
  ruler.addEventListener('pointermove', drag);

  // stacked cards on phones and tablets: a tall card scrolls fully before it sticks
  const CARDS = '.ad-mile, #skills .row > div, .ad-deck-about';
  const stack = () => document.querySelectorAll(CARDS).forEach(el => {
    const n = Array.prototype.indexOf.call(el.parentNode.children, el);
    el.style.setProperty('--stick', `${Math.min(84 + n * 10, window.innerHeight - el.offsetHeight - 12)}px`);
  });
  const fit = new ResizeObserver(stack);
  document.querySelectorAll(CARDS).forEach(el => fit.observe(el));
  window.addEventListener('resize', stack);

  return () => {
    fit.disconnect(); window.removeEventListener('resize', stack);
    ruler.remove(); sizes.disconnect(); cancelAnimationFrame(tick);
    window.removeEventListener('scroll', queue);
    document.documentElement.classList.remove('ad-has-ruler');
    rest.disconnect(); clearTimeout(first);
    document.removeEventListener('pointerover', over);
    document.removeEventListener('pointerout', out);
    document.removeEventListener('click', pick);
    window.removeEventListener('resize', resize);
    
    
    
    timers.forEach(clearTimeout);
    document.removeEventListener('click', openBook);
    io.disconnect(); miles.disconnect(); mo.disconnect();
    cancelAnimationFrame(queued); cancelAnimationFrame(frame);
    document.removeEventListener('pointermove', move);
    document.documentElement.removeEventListener('pointerleave', reset);
    document.removeEventListener('click', ripple);
  };
}
