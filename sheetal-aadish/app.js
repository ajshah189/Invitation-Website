(() => {
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const later = (ms, fn) => setTimeout(fn, ms), rand = (a, b) => a + Math.random() * (b - a);
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const ease = p => p < .5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2;

  /* ---------- details ---------- */
  const WEDDING = new Date('2027-02-02T18:00:00+05:30');
  const MAP = 'https://maps.app.goo.gl/WGLLj5BmtXbxDgRr5', VENUE = 'ITC Grand, Goa';
  const DAYS = [{ date: '1st February', weekday: 'Monday' }, { date: '2nd February', weekday: 'Tuesday' }];
  const EVENTS = [
    { key: 'haldi', day: 0, hour: 15, tag: 'Haldi', name: 'Sooraj Ki Baaho Main', time: '3 PM onwards', about: 'Dipped in Haldi, wrapped in love', alt: 'A haldi mandap of marigolds on the beach' },
    { key: 'sangeet', day: 0, hour: 20, tag: 'Sangeet', name: 'Starlit Symphony', time: '8 PM onwards', about: 'A night of songs, steps, and a lot of love', alt: 'Chandeliers under a moonlit sky by the sea' },
    { key: 'carnival', day: 1, hour: 10, tag: 'Carnival', name: 'The Brunch Edit', time: '10:00 AM onwards', about: 'Cotton candy skies and a pastel carnival waiting for you', alt: 'A pastel pink garden carnival with a fountain' },
    { key: 'wedding', day: 1, hour: 16, tag: 'Wedding by the beach', name: 'Sundowner Wedding', time: '4 PM onwards', about: 'Chasing sunsets and building a lifetime', alt: 'A floral mandap on the beach at sunset' },
  ];
  const PHOTOS = [['Forever and always', 'Resting on a hillside in the sun'], ['Love you', 'Hand in hand in front of an old stone arch'], ['My happy place', 'Laughing over a sketchbook'],
    ['Endlessly falling', 'A quiet moment under a tree'], ['My favorite', 'Together in the falling snow']];

  /* ---------- guest name: add #name-here to the link ---------- */
  let raw = '';
  try { raw = decodeURIComponent(location.hash.slice(1)); } catch { /* badly encoded link */ }
  const guest = raw.split(/[-+_\s]+/).filter(Boolean).map(w => /^(and|&)$/i.test(w) ? '&' : w[0].toUpperCase() + w.slice(1)).join(' ').slice(0, 40);
  if (guest) { $('#guest').textContent = guest; $('#dear').textContent = 'Dear ' + guest; $('#dear').hidden = false; }
  const letters = $('#guest').textContent.length;
  if (letters > 13) $('#guest').style.fontSize = `calc(min(2.6rem, 10vw) * ${(13 / letters).toFixed(2)})`;

  /* ---------- drawings ---------- */
  $$('.gull').forEach(g => { g.innerHTML = '<svg viewBox="0 0 44 20"><path d="M2 14Q12 0 22 12Q32 0 42 14" fill="none" stroke="#8a5a52" stroke-width="1.6" stroke-linecap="round"/></svg>'; });

  const palm = (x, y, lean, foot) => `<path d="M${x - lean} ${foot}Q${x - lean * .8} ${y + 24} ${x} ${y}M${x} ${y}q-16-2-25 12M${x} ${y}q-9-11-22-8M${x} ${y}q9-12 23-8M${x} ${y}q15-1 22 13"/>`;
  const shore = (id, sky, sun, sea, foam) => `<svg viewBox="0 0 340 132" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="${id}s" x2="0" y2="1"><stop stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient>
    <radialGradient id="${id}g"><stop stop-color="#fff0b8" stop-opacity=".95"/><stop offset="1" stop-color="#fff0b8" stop-opacity="0"/></radialGradient></defs>
    <rect width="340" height="132" fill="url(#${id}s)"/><circle cx="${sun[0]}" cy="${sun[1]}" r="${sun[2] * 3.4}" fill="url(#${id}g)"/><circle cx="${sun[0]}" cy="${sun[1]}" r="${sun[2]}" fill="#ffd98a"/>
    <g fill="#fff" opacity=".6"><ellipse cx="50" cy="26" rx="30" ry="5"/><ellipse cx="290" cy="20" rx="26" ry="4"/></g>
    <rect y="82" width="340" height="50" fill="${sea}"/>
    <path d="M${sun[0] - 18} 87h36M${sun[0] - 12} 94h24M${sun[0] - 16} 101h32" stroke="#fff3c9" stroke-width="1.6" stroke-linecap="round" opacity=".85"/>
    <path d="M0 104Q85 96 170 102T340 98V132H0Z" fill="${foam}" opacity=".8"/><path d="M0 108Q85 100 170 108T340 104V132H0Z" fill="#f6e2c4"/><path d="M0 120Q120 112 340 118V132H0Z" fill="#f0d5ad" opacity=".8"/>
    <g fill="none" stroke="#a56e5c" stroke-width="2" stroke-linecap="round">${palm(28, 46, 10, 108)}${palm(313, 58, -9, 110)}</g></svg>`;
  $('.scene.before').innerHTML = shore('a', ['#f9c9b8', '#fde6cc'], [250, 56, 13], '#f3c3a5', '#e9a98f');
  $('.scene.after').innerHTML = shore('b', ['#f2d5e4', '#fdd2b8'], [170, 82, 19], '#f0a98f', '#e58f86');

  const spot = (deg, r) => `${(100 + r * Math.cos(deg * Math.PI / 180)).toFixed(1)} ${(100 + r * Math.sin(deg * Math.PI / 180)).toFixed(1)}`;
  const edge = Array.from({ length: 26 }, (_, i) => `A18 18 0 0 1 ${spot((i + 1) * 360 / 26, 92)}`).join('');
  const pearls = Array.from({ length: 40 }, (_, i) => { const [x, y] = spot(i * 9, 80).split(' '); return `<circle cx="${x}" cy="${y}" r="2.3"/>`; }).join('');
  $('#medal').innerHTML = `<svg viewBox="-24 -16 248 248" aria-hidden="true"><defs><radialGradient id="plate" cy=".38" r=".7"><stop stop-color="#fffdf8"/><stop offset="1" stop-color="#fdeee4"/></radialGradient></defs>
    <path d="M${spot(0, 92)}${edge}Z" fill="url(#plate)" stroke="#f2a38b" stroke-width="2" style="filter:drop-shadow(0 8px 10px #2b4b5a2a)"/>
    <circle cx="100" cy="100" r="73" fill="none" stroke="#d9b27c"/><g fill="#fff" stroke="#e9d5bd" stroke-width=".7">${pearls}</g>
    <image href="assets/logo.webp" x="46" y="56" width="108" height="92"/></svg>`;

  /* ---------- fade in on scroll ---------- */
  const seen = new IntersectionObserver(list => list.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); seen.unobserve(x.target); } }), { threshold: .2 });
  $$('.rv').forEach(el => seen.observe(el));

  /* ---------- glowing bubbles and tap ripples ---------- */
  for (let i = 0; i < 14; i++) {
    const b = document.createElement('i'), s = rand(6, 20);
    b.style.cssText = `left:${rand(0, 100)}%;width:${s}px;height:${s}px;--dx:${rand(-30, 30)}px;animation-duration:${rand(12, 24)}s;animation-delay:${rand(-20, 0)}s`;
    $('#bubbles').append(b);
  }
  const drop = (cls, css, ms) => { const el = document.createElement('i'); el.className = cls; el.style.cssText = css; document.body.append(el); later(ms, () => el.remove()); };
  document.addEventListener('pointerdown', e => {
    if (calm || e.target.closest('button,a,canvas,.dial,.track')) return;
    drop('ripple', `left:${e.clientX}px;top:${e.clientY}px`, 950);
    for (let k = 0; k < 6; k++) {
      const s = rand(5, 14);
      drop('spark', `left:${e.clientX - s / 2}px;top:${e.clientY - s / 2}px;width:${s}px;height:${s}px;--dx:${rand(-40, 40)}px;animation-delay:${k * 60}ms`, 2000);
    }
  });

  /* ---------- gold dust: a streak circles the envelope, curls, sweeps off and scatters ---------- */
  function goldDust() {
    if (calm) return;
    const cv = $('#dust'), g = cv.getContext('2d'), R = Math.min(devicePixelRatio || 1, 2);
    const w = cv.offsetWidth, h = cv.offsetHeight, bits = [], END = 4.6;
    cv.width = w * R; cv.height = h * R;
    const lerp = (a, b, p) => a + (b - a) * p;
    const head = t => {
      if (t < .95) { const a = lerp(48, -308, ((t - .2) / .75) ** .9) * Math.PI / 180; return [.51 + .3 * Math.cos(a), .47 + .37 * Math.sin(a)]; }
      if (t < 1.2) { const a = lerp(60, -300, (t - .95) / .25) * Math.PI / 180; return [.66 + .05 * Math.cos(a), .71 + .07 * Math.sin(a)]; }
      const p = (t - 1.2) / .22; return [lerp(.64, .84, p), .75 - .04 * Math.sin(p * Math.PI) + .02 * p];
    };
    const scale = ([x, y]) => [x * w, y * h];
    const add = (x, y, gold, spread, life, size, t) => bits.push({ x: x * w + rand(-1, 1) * spread, y: y * h + rand(-1, 1) * spread, vx: rand(-9, 9), vy: rand(-6, 11), gold, life, size, t });
    const t0 = performance.now();
    let last = .2;
    (function frame(now) {
      const t = (now - t0) / 1000;
      for (; last < Math.min(t, 1.42); last += .0012) {
        const [x, y] = head(last), sweep = last > 1.2;
        add(x, y, true, sweep ? 5 : 1.3, sweep ? rand(.3, .95) : rand(.15, .5), rand(.5, 1.5), last);
        if (Math.random() < .28) add(x, y, false, sweep ? 26 : 9, rand(.8, 3), rand(.5, Math.random() < .12 ? 3 : 1.5), last);
      }
      g.setTransform(R, 0, 0, R, 0, 0);
      g.clearRect(0, 0, w, h);
      g.lineCap = 'round';
      for (let s = Math.max(.2, t - .3); s < Math.min(t, 1.42) - .006; s += .006) {
        const p = 1 - (t - s) / .3;
        g.globalAlpha = p * .9; g.strokeStyle = '#f0cf5a'; g.lineWidth = .4 + p * 1.4;
        g.beginPath(); g.moveTo(...scale(head(s))); g.lineTo(...scale(head(s + .007))); g.stroke();
      }
      for (const b of bits) {
        const age = t - b.t, p = age / b.life;
        if (p >= 1) continue;
        g.globalAlpha = (1 - p) * (b.gold ? 1 : .6);
        g.fillStyle = b.gold ? (b.size > 1.1 ? '#fff0a0' : '#e3b93c') : '#84796a';
        g.beginPath(); g.arc(b.x + b.vx * age, b.y + b.vy * age, b.size * (b.gold ? 1 - p * .4 : 1), 0, 7); g.fill();
      }
      if (t < END && cv.isConnected) requestAnimationFrame(frame);
    })(t0);
    later(3000, () => { cv.style.opacity = 0; });
  }

  /* ---------- opening: flap, letter rises, letter becomes the page ---------- */
  const env = $('#env'), song = $('#song'), music = $('#music'), down = $('#down');
  $('#seal').onclick = () => {
    if (env.classList.contains('go')) return;
    env.classList.add('go');
    song.volume = 0;
    song.play().then(() => {
      const up = setInterval(() => { song.volume = Math.min(.7, song.volume + .035); if (song.volume >= .7) clearInterval(up); }, 120);
    }).catch(() => music.classList.add('off'));
    $$('#rest img').forEach(i => { i.loading = 'eager'; });
    later(1000, goldDust);
    later(1200, () => env.classList.add('rise'));
    later(2900, () => env.classList.add('open'));
    later(3900, () => { document.body.classList.replace('sealed', 'go'); $('#hero').classList.add('in'); });
    later(4100, () => { env.style.opacity = 0; });
    later(5200, () => env.remove());
  };
  music.onclick = () => { const off = !song.paused; off ? song.pause() : song.play().catch(() => {}); music.classList.toggle('off', off); };
  down.onclick = () => scrollBy({ top: innerHeight * .85, behavior: 'smooth' });
  const foot = () => down.classList.toggle('hide', innerHeight + scrollY > document.body.scrollHeight - 80);
  addEventListener('scroll', foot, { passive: true });

  /* ---------- scratch card ---------- */
  const card = $('#scratch'), foil = $('canvas', card), ink = foil.getContext('2d', { willReadFrequently: true }), boat = new Image();
  const D = Math.min(devicePixelRatio || 1, 2);
  let rubbing = false, moves = 0, spotAt = null;
  const paint = () => {
    foil.width = foil.offsetWidth * D; foil.height = foil.offsetHeight * D;
    ink.drawImage(boat, 0, 0, foil.width, foil.height);
  };
  boat.onload = paint;
  boat.src = 'assets/boat.webp';
  let foilWidth = foil.offsetWidth;
  addEventListener('resize', () => { if (foil.offsetWidth !== foilWidth && !card.classList.contains('done')) { foilWidth = foil.offsetWidth; paint(); } });
  const rub = e => {
    if (!rubbing || card.classList.contains('done')) return;
    ink.globalCompositeOperation = 'destination-out';
    const box = card.getBoundingClientRect(), here = [(e.clientX - box.left) * D, (e.clientY - box.top) * D];
    ink.lineWidth = 30 * D; ink.lineCap = 'round';
    ink.beginPath(); ink.moveTo(...(spotAt || here)); ink.lineTo(...here); ink.stroke();
    spotAt = here;
    ink.globalCompositeOperation = 'source-over';
    if (++moves % 6) return;
    const px = ink.getImageData(0, 0, foil.width, foil.height).data;
    let clear = 0, all = 0;
    for (let i = 3; i < px.length; i += 64) { all++; if (!px[i]) clear++; }
    if (clear / all > .42) reveal();
  };
  foil.onpointerdown = e => { rubbing = true; spotAt = null; card.classList.add('touch'); foil.setPointerCapture(e.pointerId); rub(e); };
  foil.onpointermove = rub;
  foil.onpointerup = foil.onpointercancel = () => { rubbing = false; if (!card.classList.contains('done')) card.classList.remove('touch'); };
  $('#reveal').onclick = () => reveal();

  function reveal() {
    if (card.classList.contains('done')) return;
    card.classList.add('done', 'touch');
    $('#reveal').hidden = true;
    $('#rest').hidden = false;
    startReel();
    later(60, foot);
    if (calm) return;
    const box = card.getBoundingClientRect(), colours = ['#d9b657', '#e8a7b3', '#7f9bd4', '#fff'];
    for (let i = 0; i < 44; i++) {
      const p = document.createElement('i'), a = rand(0, 6.28), far = rand(80, 240);
      p.style.cssText = `position:fixed;z-index:40;pointer-events:none;width:7px;height:7px;border-radius:${i % 2 ? '50%' : '1px'};background:${colours[i % 4]};left:${box.left + box.width / 2}px;top:${box.top + box.height / 2}px`;
      document.body.append(p);
      p.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${Math.cos(a) * far}px,${Math.sin(a) * far + 90}px) rotate(400deg)`, opacity: 0 }],
        { duration: rand(1400, 2000), easing: 'cubic-bezier(.2,.7,.3,1)' }).onfinish = () => p.remove();
    }
  }

  /* ---------- countdown ---------- */
  const tick = () => {
    const s = Math.floor((WEDDING - Date.now()) / 1000);
    $('#count').innerHTML = s <= 0 ? '<b style="font-size:1.6rem">Today is the day!</b>'
      : [[s / 86400, 'Days'], [s / 3600 % 24, 'Hours'], [s / 60 % 60, 'Mins'], [s % 60, 'Secs']].map(([n, l]) => `<div><b>${String(Math.floor(n)).padStart(2, '0')}</b><span>${l}</span></div>`).join('');
  };
  tick(); setInterval(tick, 1000);

  /* ---------- photos: three copies side by side so the reel never ends ---------- */
  const track = $('.track'), N = PHOTOS.length;
  track.innerHTML = [0, 1, 2].map(copy => PHOTOS.map(([cap, alt], i) => `<figure class="${i % 2 ? 'r' : ''}"${copy === 1 ? '' : ' aria-hidden="true"'}><img src="assets/photo-${i + 1}.webp" alt="${alt}" loading="lazy"><figcaption>${cap}</figcaption></figure>`).join('')).join('');
  $('.dots').innerHTML = '<i></i>'.repeat(N);
  const slides = [...track.children], dots = $$('.dots i');
  const centre = i => slides[i].offsetLeft - (track.clientWidth - slides[i].offsetWidth) / 2;
  const step = () => slides[1].offsetLeft - slides[0].offsetLeft;
  const at = () => Math.max(0, Math.min(3 * N - 1, Math.round((track.scrollLeft - centre(0)) / step())));
  const showDot = () => dots.forEach((d, i) => d.classList.toggle('on', i === at() % N));
  const jump = i => { track.style.scrollSnapType = 'none'; track.scrollLeft = centre(i); requestAnimationFrame(() => { track.style.scrollSnapType = ''; }); };
  let settle;
  function startReel() { jump(N); showDot(); }
  track.onscroll = () => { showDot(); clearTimeout(settle); settle = later(140, () => { const i = at(); if (i < N || i >= 2 * N) jump(i % N + N); }); };
  $('.prev').onclick = () => track.scrollBy({ left: -step(), behavior: 'smooth' });
  $('.next').onclick = () => track.scrollBy({ left: step(), behavior: 'smooth' });

  /* ---------- event cards: picture, details, style guide ---------- */
  $('#events').innerHTML = EVENTS.map(e => `<article class="event"><div class="stage">
    <div class="pane on"><img src="assets/${e.key}.webp" alt="${e.alt}" loading="lazy"></div>
    <div class="pane info"><p class="cap">Event details</p><p class="what${e.tag.length > 14 ? ' long' : ''}">${e.tag}</p><p class="on-date">${DAYS[e.day].date} 2027</p><p class="cap weekday">${DAYS[e.day].weekday}</p><p class="time">${e.time}</p><p class="where">${VENUE}</p><a href="${MAP}" target="_blank" rel="noopener">Location</a></div>
    <div class="pane"><img src="assets/${e.key}-style.webp" alt="Outfit ideas for the ${e.tag}" loading="lazy"><span class="guide">STYLE GUIDE</span></div></div>
    <p class="tag">${e.tag}</p><h3>${e.name}</h3><p class="about">${e.about}</p><div class="views"></div></article>`).join('');
  const cards = $$('.event');
  cards.forEach(c => {
    const panes = $$('.pane', c), bar = $('.views', c), names = ['The celebration', 'Event details', 'Style guide'];
    let view = 0, busy = false;
    const buttons = () => bar.replaceChildren(...[0, 1, 2].filter(i => i !== view).map(i => {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = names[i]; b.className = ['', 'fill wave', 'fill'][i]; b.onclick = () => turn(i);
      return b;
    }));
    function turn(to) {
      if (busy) return;
      busy = true;
      const from = panes[view];
      view = to; buttons();
      const out = from.animate([{ transform: 'rotateY(0)' }, { transform: 'rotateY(90deg)' }], { duration: calm ? 1 : 340, easing: 'ease-in', fill: 'forwards' });
      out.onfinish = () => {
        from.classList.remove('on'); out.cancel(); panes[to].classList.add('on');
        panes[to].animate([{ transform: 'rotateY(-90deg)' }, { transform: 'rotateY(0)' }], { duration: calm ? 1 : 380, easing: 'ease-out' }).onfinish = () => { busy = false; };
      };
    }
    buttons();
  });

  /* ---------- sun dial: 6 AM to 10 PM along an arc ---------- */
  const sky = $('.dial svg'), times = $('.times'), tabs = $('.tabs'), DAWN = 6, NIGHT = 22;
  const TONES = [[6, 'ffd7c4', 'fff0e2'], [10, 'bfe4f3', 'eef8fb'], [13, 'a8d9f0', 'e6f5fa'], [16, 'cfe5f3', 'fde9c9'], [18, 'f9c6b2', 'fde6c8'], [20, 'cbc1e8', 'f7d2d6'], [22, 'a9b2da', 'd9ccea']];
  const swell = y => `M-40 ${y}q30-12 60 0${'t60 0'.repeat(7)}V210H-40Z`;
  sky.innerHTML = `<defs><linearGradient id="air" x2="0" y2="1"><stop/><stop offset="1"/></linearGradient><radialGradient id="glow"><stop stop-color="#fff6c9" stop-opacity=".9"/><stop offset="1" stop-color="#fff6c9" stop-opacity="0"/></radialGradient></defs>
    <rect width="360" height="200" fill="url(#air)"/><path d="M20 150Q180-30 340 150" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="2 7" stroke-linecap="round" opacity=".9"/>
    <g class="marks"></g><g class="sun"><circle r="34" fill="url(#glow)"/><g class="rays" stroke="#f4c56b" stroke-width="2.4" stroke-linecap="round">${Array.from({ length: 10 }, (_, i) => `<path d="M0-20V-27" transform="rotate(${i * 36})"/>`).join('')}</g><circle r="14" fill="#ffe08a" stroke="#f4c56b" stroke-width="1.5"/></g>
    <path class="sea1" d="${swell(160)}" fill="#bfe5e0" opacity=".85"/><path class="sea2" d="${swell(172)}" fill="#8fd0cc" opacity=".9"/><path d="M0 188H360V200H0Z" fill="#f6e7cf"/>
    <text x="180" y="30" text-anchor="middle" font-family="Cormorant Garamond,Georgia,serif" font-weight="700" font-size="17" letter-spacing="3" fill="#2b4b5a"></text>`;
  const sun = $('.sun', sky), marks = $('.marks', sky), clock = $('text', sky), stops = $$('#air stop', sky);
  const place = h => { const t = Math.min(1, Math.max(0, (h - DAWN) / (NIGHT - DAWN))); return [20 + 320 * t, 150 - 360 * t * (1 - t)]; };
  const blend = (a, b, p) => 'rgb(' + [0, 2, 4].map(i => { const x = parseInt(a.substr(i, 2), 16), y = parseInt(b.substr(i, 2), 16); return Math.round(x + (y - x) * p); }) + ')';
  let day = 0, chosen = -1, hour = 15, gliding = 0;
  function setHour(h) {
    hour = h;
    sun.setAttribute('transform', `translate(${place(h)})`);
    const i = Math.max(0, Math.min(TONES.length - 2, TONES.findIndex(t => t[0] > h) - 1 + (h >= NIGHT ? TONES.length : 0)));
    const a = TONES[i], b = TONES[i + 1], p = (h - a[0]) / (b[0] - a[0]);
    stops.forEach((s, k) => s.setAttribute('stop-color', blend(a[k + 1], b[k + 1], p)));
    const m = Math.round(h * 60), H = Math.floor(m / 60);
    clock.textContent = `${(H + 11) % 12 + 1}:${String(m % 60).padStart(2, '0')} ${H >= 12 ? 'PM' : 'AM'}`;
  }
  function glideTo(to) {
    cancelAnimationFrame(gliding);
    const from = hour, t0 = performance.now();
    (function go(now) { const p = calm ? 1 : Math.max(0, Math.min(1, (now - t0) / 700)); setHour(from + (to - from) * ease(p)); if (p < 1) gliding = requestAnimationFrame(go); })(t0);
  }
  const todays = () => EVENTS.map((e, i) => i).filter(i => EVENTS[i].day === day);
  function choose(i) {
    if (i !== chosen) cards.forEach((c, k) => c.classList.toggle('on', k === i));
    chosen = i;
    [...times.children].forEach((b, k) => b.classList.toggle('on', todays()[k] === i));
    glideTo(EVENTS[i].hour);
  }
  function showDay(d) {
    day = d;
    tabs.classList.toggle('two', d === 1);
    $$('button', tabs).forEach((b, i) => b.classList.toggle('on', i === d));
    $('.daydate').textContent = DAYS[d].date;
    marks.innerHTML = todays().map(i => { const [x, y] = place(EVENTS[i].hour); return `<g class="mark" data-i="${i}"><circle cx="${x}" cy="${y}" r="9" fill="#fff" stroke="#f2a38b" stroke-width="2.5"/><circle cx="${x}" cy="${y}" r="3.500" fill="#f2a38b"/></g>`; }).join('');
    times.replaceChildren(...todays().map(i => {
      const b = document.createElement('button');
      b.type = 'button'; b.innerHTML = `${EVENTS[i].tag}<small>${EVENTS[i].time}</small>`; b.onclick = () => choose(i);
      return b;
    }));
    choose(todays()[0]);
  }
  $$('button', tabs).forEach((b, i) => { b.onclick = () => { if (i !== day) showDay(i); }; });
  let dragging = false;
  const hourAt = e => { const r = sky.getBoundingClientRect(); return DAWN + (NIGHT - DAWN) * Math.min(1, Math.max(0, ((e.clientX - r.left) / r.width * 360 - 20) / 320)); };
  sky.onpointerdown = e => { dragging = true; sky.setPointerCapture(e.pointerId); cancelAnimationFrame(gliding); setHour(hourAt(e)); };
  sky.onpointermove = e => { if (dragging) setHour(hourAt(e)); };
  sky.onpointerup = sky.onpointercancel = () => {
    if (!dragging) return;
    dragging = false;
    choose(todays().reduce((a, b) => Math.abs(EVENTS[b].hour - hour) < Math.abs(EVENTS[a].hour - hour) ? b : a));
  };
  showDay(0);
})();
