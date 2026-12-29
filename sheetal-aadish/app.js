(() => {
  const C = window.INVITE;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait = ms => new Promise(r => setTimeout(r, calm ? 0 : ms));
  const PETALS = ['#f2a38b', '#f8c9b8', '#ffe3a8', '#ffffff', '#f4b6c2'];
  const pick = a => a[Math.floor(Math.random() * a.length)];

  /* ---------- guest name: add #name-here to the link ---------- */
  let raw = '';
  try { raw = decodeURIComponent(location.hash.slice(1)); } catch { /* badly encoded link */ }
  const guest = raw.split(/[-+_\s]+/).filter(Boolean).map(w => /^(and|&)$/i.test(w) ? '&' : w[0].toUpperCase() + w.slice(1)).join(' ').slice(0, 40);
  if (guest) {
    $('#guest').textContent = guest;
    if (guest.length > 15) $('#guest').style.fontSize = `calc(min(3.8rem, 13vw, 7svh) * ${Math.max(.5, 15 / guest.length).toFixed(2)})`;
    $('#dear').textContent = 'Dear ' + guest + ',';
    $('#dear').hidden = false;
  }

  /* ---------- petals ---------- */
  if (!calm) for (let i = 0; i < 8; i++) {
    const p = document.createElement('i'), s = 7 + Math.random() * 8;
    p.className = 'petal';
    p.style.cssText = `left:${Math.random() * 100}%;width:${s}px;height:${s}px;background:${pick(PETALS)};--dx:${Math.random() * 160 - 80}px;animation-duration:${13 + Math.random() * 12}s;animation-delay:${-Math.random() * 22}s`;
    $('#petals').append(p);
  }
  function puff(x, y, n = 8, spread = 90) {
    if (calm) return;
    for (let i = 0; i < n; i++) {
      const p = document.createElement('i'), a = Math.random() * 6.283, d = spread * (.4 + Math.random() * .7), s = 7 + Math.random() * 8;
      p.className = 'puff';
      p.style.cssText = `left:${x}px;top:${y}px;width:${s}px;height:${s}px;background:${pick(PETALS)};--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d + 30}px;--r:${Math.random() * 500}deg`;
      document.body.append(p);
      setTimeout(() => p.remove(), 1400);
    }
  }

  /* ---------- hills between sections ---------- */
  const secs = $$('main section');
  const nextFill = { 'bg-paper': '#fdf7ee', 'bg-sage': '#fdeede', 'bg-blush': '#fde3d3', 'bg-sky': '#e3f2f6', 'bg-dusk': '#fbd5c3' };
  secs.forEach((s, i) => {
    if (s.id === 'close') {
      s.insertAdjacentHTML('beforeend', '<svg class="hill" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 60 Q160 6 330 52 T660 44 T960 56 T1200 28 V120 H0Z" fill="#a9dcd8" opacity=".8"/><path d="M0 92 Q200 40 420 82 T820 74 T1200 84 V120 H0Z" fill="#6fbfbd"/></svg>');
      return;
    }
    const n = secs[i + 1], f = nextFill[[...n.classList].find(c => c in nextFill)];
    s.insertAdjacentHTML('beforeend', `<svg class="hill" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 66 Q150 8 320 56 T640 46 T940 58 T1200 26 V120 H0Z" fill="${f}" opacity=".5"/><path d="M0 96 Q210 44 430 86 T830 76 T1200 88 V120 H0Z" fill="${f}"/></svg>`);
  });

  /* ---------- music ---------- */
  const song = $('#song'), music = $('#music');
  song.volume = .7;
  song.onplay = () => music.setAttribute('aria-pressed', 'true');
  song.onpause = () => music.setAttribute('aria-pressed', 'false');
  music.onclick = () => song.paused ? song.play().catch(() => {}) : song.pause();

  /* ---------- open the envelope ---------- */
  const scene = $('#scene'), app = $('#app');
  let opened = false;
  $('#seal').onclick = async () => {
    if (opened) return;
    opened = true;
    song.play().catch(() => {});
    const r = $('#seal').getBoundingClientRect();
    puff(r.left + r.width / 2, r.top + r.height / 2, 22, 150);
    scene.classList.add('opening');
    await wait(620); scene.classList.add('flat');
    await wait(380); scene.classList.add('rise');
    await wait(1050);
    const l = $('#letter').getBoundingClientRect(), sheet = document.createElement('div');
    sheet.id = 'sheet';
    sheet.style.cssText = `left:${l.left}px;top:${l.top}px;width:${l.width}px;height:${l.height}px`;
    document.body.append(sheet);
    if (!calm) await sheet.animate([
      { left: l.left + 'px', top: l.top + 'px', width: l.width + 'px', height: l.height + 'px' },
      { left: 0, top: 0, width: innerWidth + 'px', height: innerHeight + 'px' }
    ], { duration: 850, easing: 'cubic-bezier(.6,0,.2,1)', fill: 'forwards' }).finished;
    scene.style.display = 'none';
    app.inert = false;
    document.body.classList.remove('sealed');
    scrollTo(0, 0);
    if (!calm) await sheet.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 700, fill: 'forwards' }).finished;
    sheet.remove();
    scene.remove();
    $('#hero').classList.add('open');
    watch();
  };
  document.addEventListener('pointerdown', e => {
    if (opened && !e.target.closest('button,a,canvas,.dial,.reel')) puff(e.clientX, e.clientY, 6, 60);
  });

  function watch() {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: .15 });
    $$('.rv').forEach(e => io.observe(e));
  }

  /* ---------- scratch card ---------- */
  const card = $('#scratch');
  if (card) {
    const cv = $('canvas', card), g = cv.getContext('2d', { willReadFrequently: true }), art = new Image();
    let last = null, moves = 0;
    const paint = () => {
      const w = card.clientWidth, h = card.clientHeight, d = Math.min(2, devicePixelRatio || 1);
      if (!w || card.classList.contains('done')) return;
      cv.width = w * d; cv.height = h * d;
      g.setTransform(d, 0, 0, d, 0, 0);
      g.globalCompositeOperation = 'source-over';
      g.fillStyle = '#dcb765'; g.fillRect(0, 0, w, h);
      if (art.naturalWidth) {
        const k = Math.max(w / art.naturalWidth, h / art.naturalHeight), iw = art.naturalWidth * k, ih = art.naturalHeight * k;
        g.drawImage(art, (w - iw) / 2, (h - ih) * .5, iw, ih);
      }
      moves = 0;
    };
    art.onload = paint; art.src = 'assets/boat.webp';
    document.fonts.load('40px Alex Brush').then(paint, paint);
    let width = card.clientWidth;
    addEventListener('resize', () => { if (card.clientWidth !== width) { width = card.clientWidth; paint(); } });
    const reveal = () => {
      if (card.classList.contains('done')) return;
      card.classList.add('done');
      $('#reveal').hidden = true;
      $('#date .after').hidden = false;
      const r = card.getBoundingClientRect();
      for (let i = 0; i < 4; i++) setTimeout(() => puff(r.left + r.width * (.2 + i * .2), r.top + r.height * .5, 14, 170), i * 130);
    };
    const rub = e => {
      const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      g.globalCompositeOperation = 'destination-out';
      g.lineWidth = Math.max(42, r.width * .12); g.lineCap = 'round';
      g.beginPath(); g.moveTo(...(last || [x - .1, y])); g.lineTo(x, y); g.stroke();
      last = [x, y];
      if (++moves % 8 === 0) {
        const px = g.getImageData(0, 0, cv.width, cv.height).data;
        let clear = 0, all = 0;
        for (let i = 3; i < px.length; i += 160) { all++; if (px[i] < 40) clear++; }
        if (clear / all > .42) reveal();
      }
    };
    cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); last = null; rub(e); };
    cv.onpointermove = e => { if (last) rub(e); };
    cv.onpointerup = cv.onpointercancel = () => { last = null; };
    $('#reveal').onclick = reveal;
  }

  /* ---------- countdown ---------- */
  const target = new Date(C.target).getTime(), cells = $$('#clock b');
  const tick = () => {
    const s = Math.floor((target - Date.now()) / 1000);
    if (s <= 0) { $('#clock').hidden = true; $('#clock-done').hidden = false; return clearInterval(timer); }
    [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60]
      .forEach((v, i) => { cells[i].textContent = i ? String(v).padStart(2, '0') : v; });
  };
  const timer = setInterval(tick, 1000);
  tick();

  /* ---------- photo reel ---------- */
  const reel = $('#reel'), figs = $$('figure', reel), dots = $('#dots');
  dots.innerHTML = figs.map(() => '<i></i>').join('');
  let at = 0;
  const mid = f => f.offsetLeft + f.offsetWidth / 2 - reel.clientWidth / 2;
  const mark = () => {
    at = figs.reduce((b, f, i) => Math.abs(mid(f) - reel.scrollLeft) < Math.abs(mid(figs[b]) - reel.scrollLeft) ? i : b, 0);
    [...dots.children].forEach((d, i) => d.classList.toggle('on', i === at));
  };
  const go = i => reel.scrollTo({ left: mid(figs[(i + figs.length) % figs.length]), behavior: calm ? 'auto' : 'smooth' });
  $('.prev').onclick = () => go(at - 1);
  $('.next').onclick = () => go(at + 1);
  reel.addEventListener('scroll', mark, { passive: true });
  if (innerWidth >= 900) reel.scrollLeft = mid(figs[1]);
  mark();

  /* ---------- celebrations ---------- */
  const E = C.events, days = [...new Set(E.map(e => e.day))], host = $('#card');
  let cur = -1, day = 0, hour = 9, raf = 0;

  function show(i) {
    const e = E[i];
    host.innerHTML = `<div class="swap"><div class="flip" id="flip"><div class="flip-in">
      <div class="face a"><img src="${e.img}" alt="${e.alt}"></div>
      <div class="face b" inert><dl><dt>When</dt><dd>${e.date}<br>${e.time}</dd>${e.dress ? `<dt>Dress code</dt><dd>${e.dress}</dd>` : ''}<dt>Where</dt><dd>${e.venue}</dd></dl>
      <div class="links"><a class="btn" href="${e.map}" target="_blank" rel="noopener">Directions</a><a class="btn" href="${e.ics}">Add to calendar</a></div></div>
      </div></div><p class="pill">${e.tag}</p><h3>${e.name}</h3><p class="line">${e.line}</p><p>${e.time}</p><div class="links"><button class="btn g" type="button" data-v="details">Event details</button><button class="btn g" type="button" data-v="style">Style guide</button></div></div>`;
    const flip = $('#flip'), back = $('.face.b', host), details = back.innerHTML, btns = $$('.btn.g', host);
    const names = { details: 'Event details', style: 'Style guide' };
    let view = 'front';
    const turn = async to => {
      if (view !== 'front' && to !== 'front') { flip.classList.remove('back'); await wait(420); }
      if (to !== 'front') {
        back.classList.toggle('pic', to === 'style');
        back.innerHTML = to === 'style' ? `<img src="${e.style}" alt="Outfit ideas for the ${e.tag}">` : details;
      }
      view = to;
      flip.classList.toggle('back', to !== 'front');
      back.inert = to === 'front';
      btns.forEach(b => { b.textContent = b.dataset.v === view ? 'Back to the picture' : names[b.dataset.v]; });
    };
    btns.forEach(b => { b.onclick = () => turn(b.dataset.v === view ? 'front' : b.dataset.v); });
  }

  if (E.length === 1) {
    $('.fest-dial').remove();
    $('.fest-grid').classList.add('solo');
    show(0);
  } else {
    const H0 = 7, H1 = 23, X0 = 34, X1 = 366;
    const pos = h => { const t = (h - H0) / (H1 - H0); return [X0 + (X1 - X0) * t, 176 - Math.sin(Math.PI * t) * 116]; };
    const KEY = [[7, '#f8cdb4', '#fdebd3'], [8.6, '#d3e6ee', '#fde4c8'], [10.5, '#bfdfeb', '#f3f5e6'], [14, '#a9d5e8', '#e8f3ea'], [17, '#f1cfa6', '#fbe6c4'], [18.5, '#e89f86', '#f9d2a4'], [20, '#4c5788', '#c98f96'], [23, '#1f2c55', '#566195']];
    const rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
    const mix = (a, b, f) => `rgb(${rgb(a).map((v, i) => Math.round(v + (rgb(b)[i] - v) * f)).join()})`;
    const stars = Array.from({ length: 34 }, () => `<circle cx="${Math.random() * 400}" cy="${Math.random() * 120}" r="${.5 + Math.random() * 1.1}"/>`).join('');
    $('#dial').innerHTML = `<svg viewBox="0 0 400 230" role="img" aria-label="The sun moving across the day of celebrations">
      <defs><linearGradient id="dg" x1="0" y1="0" x2="0" y2="1"><stop offset="0"/><stop offset=".85"/></linearGradient>
      <radialGradient id="gl"><stop offset="0" stop-color="#fff4c4" stop-opacity=".95"/><stop offset="1" stop-color="#fff4c4" stop-opacity="0"/></radialGradient>
      <mask id="cres"><rect x="-30" y="-30" width="60" height="60" fill="#fff"/><circle cx="7" cy="-5" r="12" fill="#000"/></mask></defs>
      <rect width="400" height="230" fill="url(#dg)"/><g id="stars" fill="#fff8dc">${stars}</g>
      <path d="${Array.from({ length: 41 }, (_, i) => (i ? 'L' : 'M') + pos(H0 + (H1 - H0) * i / 40).map(v => v.toFixed(1)).join(' ')).join('')}" fill="none" stroke="#fffdf2" stroke-width="2" stroke-dasharray="1 7" stroke-linecap="round"/>
      <g id="hl1"></g>
      <path d="M0 180 Q25 168 50 180 T100 180 T150 180 T200 180 T250 180 T300 180 T350 180 T400 180 V230 H0Z" fill="#b5e2de"/><path d="M0 194 Q25 184 50 194 T100 194 T150 194 T200 194 T250 194 T300 194 T350 194 T400 194 V230 H0Z" fill="#84cbc8"/>
      <path d="M0 214 Q100 204 200 213 T400 211 V230 H0Z" fill="#f6e3c0"/>
      
      <rect id="shade" width="400" height="230" fill="#17224a" opacity="0"/>
      <g id="marks"></g>
      <g id="orb"><circle r="40" fill="url(#gl)"/><g id="sunny"><g stroke="#eeaf45" stroke-width="2.6" stroke-linecap="round">${Array.from({ length: 12 }, (_, i) => `<path d="M0-21V-27" transform="rotate(${i * 30})"/>`).join('')}</g><circle r="15" fill="#fbd36f" stroke="#eeaf45" stroke-width="1.5"/></g>
      <circle id="moony" r="15" fill="#fff6d6" mask="url(#cres)"/></g>
      <text id="clocktext" x="200" y="30" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-weight="700" font-size="20"></text></svg>`;
    const dial = $('#dial'), svg = $('svg', dial), stops = $$('#dg stop'), marks = $('#marks');
    const clamp = v => Math.min(1, Math.max(0, v));
    const tell = h => { const q = Math.round(h * 2) / 2, H = Math.floor(q); return `${(H + 11) % 12 + 1}:${q % 1 ? '30' : '00'} ${H >= 12 ? 'PM' : 'AM'}`; };
    function setHour(h, label) {
      hour = h;
      const [x, y] = pos(h);
      $('#orb').setAttribute('transform', `translate(${x} ${y})`);
      let k = 0; while (k < KEY.length - 2 && h > KEY[k + 1][0]) k++;
      const f = clamp((h - KEY[k][0]) / (KEY[k + 1][0] - KEY[k][0])), night = clamp((h - 18.3) / 1.2);
      stops[0].setAttribute('stop-color', mix(KEY[k][1], KEY[k + 1][1], f));
      stops[1].setAttribute('stop-color', mix(KEY[k][2], KEY[k + 1][2], f));
      $('#stars').style.opacity = night;
      $('#shade').setAttribute('opacity', night * .42);
      $('#sunny').style.opacity = 1 - night;
      $('#moony').style.opacity = night;
      const t = $('#clocktext');
      t.textContent = label || tell(h);
      t.setAttribute('fill', night > .5 ? '#fff8e4' : '#22404d');
    }
    const label = e => e.tba ? 'After dark' : null;
    function glide(e) {
      cancelAnimationFrame(raf);
      const from = hour, t0 = performance.now();
      if (calm) return setHour(e.h, label(e));
      const step = n => {
        const p = clamp((n - t0) / 800), q = p < .5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2;
        setHour(from + (e.h - from) * q, p === 1 ? label(e) : null);
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }
    const today = () => E.map((e, i) => i).filter(i => E[i].day === days[day]);
    function select(i) {
      if (i !== cur) { cur = i; show(i); }
      $$('#chips button').forEach(b => { const on = +b.dataset.i === i; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
      glide(E[i]);
    }
    function setDay(d) {
      day = d;
      $$('#days button').forEach((b, i) => { b.classList.toggle('on', i === d); b.setAttribute('aria-pressed', i === d); });
      marks.innerHTML = today().map(i => { const [x, y] = pos(E[i].h); return `<g class="mk" data-i="${i}" transform="translate(${x} ${y})"><circle r="16" fill="#0000"/><circle r="8" fill="#fffdf2" stroke="#e08a3a" stroke-width="2.5"/><circle r="3" fill="#e08a3a"/></g>`; }).join('');
      $('#chips').innerHTML = today().map(i => `<button type="button" data-i="${i}">${E[i].tag}<small>${E[i].short}</small></button>`).join('');
      $$('#chips button').forEach(b => { b.onclick = () => select(+b.dataset.i); });
      select(today()[0]);
    }
    $('#days').innerHTML = days.map(d => { const [n, w] = d.split('|'); return `<button type="button"><b>${n}</b><small>${w}</small></button>`; }).join('');
    $$('#days button').forEach((b, i) => { b.onclick = () => { if (i !== day) setDay(i); }; });
    $('#dial-hint').textContent = today().length > 1 || days.length < 2 ? 'Drag the sun, or tap a celebration' : 'Tap a day to see the celebration';

    let drag = false;
    const hAt = e => { const r = svg.getBoundingClientRect(); return H0 + (H1 - H0) * clamp(((e.clientX - r.left) / r.width * 400 - X0) / (X1 - X0)); };
    dial.onpointerdown = e => { drag = true; dial.setPointerCapture(e.pointerId); cancelAnimationFrame(raf); setHour(hAt(e)); };
    dial.onpointermove = e => { if (drag) setHour(hAt(e)); };
    dial.onpointerup = dial.onpointercancel = () => {
      if (!drag) return;
      drag = false;
      select(today().reduce((b, i) => Math.abs(E[i].h - hour) < Math.abs(E[b].h - hour) ? i : b));
    };
    setHour(7);
    setDay(0);
    E.forEach(e => { new Image().src = e.img; new Image().src = e.style; });
  }
})();
