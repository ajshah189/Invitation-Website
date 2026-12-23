const celebrations = [
  {
    "name": "Wedding Olympics",
    "date": "Friday, 22 January 2027",
    "time": "1:00 PM",
    "tagline": "Denim, Dares &amp; Dhamaka",
    "dress": "Denim",
    "image": "assets/event-1.webp",
    "ics": "assets/event-1.ics"
  },
  {
    "name": "Garba Night",
    "date": "Friday, 22 January 2027",
    "time": "7:30 PM",
    "tagline": "Mirror, Masti &amp; Garba",
    "dress": "Abla Work (Mirror-work)",
    "image": "assets/event-2.webp",
    "ics": "assets/event-2.ics"
  },
  {
    "name": "Mameru &amp; Mehendi",
    "date": "Saturday, 23 January 2027",
    "time": "9:30 AM",
    "tagline": "Mehendi, Mameru &amp; Mithaas",
    "dress": "Bandhani &amp; Patola",
    "image": "assets/event-3.webp",
    "ics": "assets/event-3.ics"
  },
  {
    "name": "Carnival Haldi",
    "date": "Saturday, 23 January 2027",
    "time": "1:30 PM",
    "tagline": "Carnival, Haldi &amp; Hungama",
    "dress": "Pink, Yellow &amp; Orange",
    "image": "assets/event-4.webp",
    "ics": "assets/event-4.ics"
  },
  {
    "name": "Masquerade Sangeet",
    "date": "Saturday, 23 January 2027",
    "time": "7:30 PM",
    "tagline": "Masquerade, Glamour &amp; Groove",
    "dress": "Black, Silver, Gold &amp; White",
    "image": "assets/event-5.webp",
    "ics": "assets/event-5.ics"
  },
  {
    "name": "The Wedding",
    "date": "Sunday, 24 January 2027",
    "time": "9:00 AM onwards",
    "tagline": "Pheras, Promises &amp; Forever",
    "dress": "Traditional Indian Elegance",
    "image": "assets/event-6.webp",
    "ics": "assets/event-6.ics"
  },
  {
    "name": "After Hours",
    "date": "Sunday, 24 January 2027",
    "time": "Time to be announced",
    "tagline": "Lights, Camera &amp; Celebration",
    "dress": "Casuals",
    "image": "assets/event-7.webp",
    "ics": "assets/event-7.ics"
  }
];

function celebrateDate() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const fireworks = document.createElement('div');
  fireworks.className = 'fireworks';
  fireworks.setAttribute('aria-hidden', 'true');
  for (let burst = 0; burst < 5; burst++) {
    const originX = 15 + Math.random() * 70;
    const originY = 16 + Math.random() * 55;
    for (let index = 0; index < 28; index++) {
      const spark = document.createElement('i');
      const angle = index / 28 * Math.PI * 2;
      const distance = 65 + Math.random() * 105;
      spark.style.cssText = `left:${originX}%;top:${originY}%;--x:${Math.cos(angle) * distance}px;--y:${Math.sin(angle) * distance}px;--delay:${burst * .32}s;--spark:${['#ffe3a0','#ffafcb','#acf0ff'][burst % 3]}`;
      fireworks.append(spark);
    }
  }
  document.body.append(fireworks);
  setTimeout(() => fireworks.remove(), 3500);
}

const countdown = ['days', 'hours', 'minutes', 'seconds'].map(id => document.getElementById(id));
const reception = Date.parse('2027-01-24T09:00:00+05:30');
function updateCountdown() {
  const seconds = Math.max(0, Math.floor((reception - Date.now()) / 1000));
  const values = [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60];
  countdown.forEach((element, index) => { element.textContent = String(values[index]).padStart(2, '0'); });
}
updateCountdown();
setInterval(updateCountdown, 1000);


document.querySelector('#events').innerHTML = celebrations.map(event => `
  <article class="event reveal">
    <img class="event-image" src="${event.image}" alt="Abhishek and Riya, ${event.name}" loading="lazy" width="360" height="420">
    <div class="event-copy">
      <span class="event-day">${event.date}</span>
      <time>${event.time}</time>
      <h3>${event.name}</h3>
      <p class="event-tagline">${event.tagline}</p>
      ${event.dress ? `<p class="event-dress">Dress Code : ${event.dress}</p>` : ''}
      <a href="${event.ics}" download>Add to calendar</a>
    </div>
  </article>`).join('');

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
  revealItems.forEach(item => revealObserver.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('in'));
}

const topbar = document.querySelector('#topbar');
const introSection = document.querySelector('.temple-intro');
if ('IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => topbar.classList.toggle('show', !entry.isIntersecting), { threshold: .05 }).observe(introSection);
  const navLinks = [...topbar.querySelectorAll('.topbar-links a')];
  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => link.classList.toggle('active', link.hash === '#' + entry.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  navLinks.forEach(link => navObserver.observe(document.querySelector(link.hash)));
} else {
  topbar.classList.add('show');
}

let revealedCards = 0;
document.querySelectorAll('.scratch-card').forEach(card => {
  const canvas = card.querySelector('canvas');
  const button = card.querySelector('button');
  const value = card.querySelector('.date-value');
  const cover = canvas.getContext('2d', {willReadFrequently: true});
  canvas.width = 180;
  canvas.height = 230;
  const gold = cover.createLinearGradient(0, 0, 180, 230);
  gold.addColorStop(0, '#a77e3b');
  gold.addColorStop(.4, '#fae6a8');
  gold.addColorStop(.75, '#c9a355');
  gold.addColorStop(1, '#edd499');
  cover.fillStyle = gold;
  cover.fillRect(0, 0, 180, 230);
  cover.strokeStyle = '#fff1c7aa';
  cover.strokeRect(7, 7, 166, 216);
  cover.globalCompositeOperation = 'destination-out';
  cover.lineWidth = 32;
  cover.lineCap = 'round';
  let revealed = false;
  let pointer;
  let lastPoint;
  function reveal() {
    if (revealed) return;
    revealed = true;
    canvas.hidden = true;
    button.hidden = true;
    value.removeAttribute('aria-hidden');
    revealedCards++;
    document.querySelector('#reveal-status').textContent = `${value.textContent} revealed.`;
    if (revealedCards === 3) {
      document.querySelector('.date-details').hidden = false;
      document.querySelector('#reveal-status').textContent = 'Sunday, 24 January 2027. It is official!';
      celebrateDate();
    }
  }
  function scratch(event) {
    if (revealed) return;
    const bounds = canvas.getBoundingClientRect();
    const point = [
      (event.clientX - bounds.left) * canvas.width / bounds.width,
      (event.clientY - bounds.top) * canvas.height / bounds.height
    ];
    cover.beginPath();
    if (lastPoint) {
      cover.moveTo(...lastPoint);
      cover.lineTo(...point);
      cover.stroke();
    } else {
      cover.arc(...point, 16, 0, Math.PI * 2);
      cover.fill();
    }
    lastPoint = point;
    const pixels = cover.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    for (let index = 3; index < pixels.length; index += 4) {
      cleared += 1 - pixels[index] / 255;
    }
    if (cleared / (canvas.width * canvas.height) >= .3) reveal();
  }
  canvas.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0 || revealed) return;
    pointer = event.pointerId;
    canvas.setPointerCapture(pointer);
    scratch(event);
  });
  canvas.addEventListener('pointermove', event => {
    if (event.pointerId === pointer) scratch(event);
  });
  canvas.addEventListener('lostpointercapture', () => {
    pointer = undefined;
    lastPoint = undefined;
  });
  button.addEventListener('click', reveal);
});

const music = document.querySelector('#music');
const musicLabel = document.querySelector('#music-label');
const audio = document.querySelector('#background-music');
audio.volume = .45;
function updateMusicControl() {
  musicLabel.textContent = audio.paused ? 'Play music' : 'Pause music';
  music.setAttribute('aria-pressed', String(!audio.paused));
}
async function startMusic() {
  try {
    await audio.play();
  } catch {
    // Browsers may require a visitor interaction before audible playback.
  }
  updateMusicControl();
}
function startMusicOnInteraction(event) {
  if (music.contains(event.target) || event.target.closest('.song-player')) return;
  startMusic();
}
function removeMusicFallback() {
  document.removeEventListener('pointerdown', startMusicOnInteraction);
  document.removeEventListener('keydown', startMusicOnInteraction);
}
audio.addEventListener('play', () => {
  updateMusicControl();
  removeMusicFallback();
});
audio.addEventListener('pause', updateMusicControl);
document.addEventListener('pointerdown', startMusicOnInteraction);
document.addEventListener('keydown', startMusicOnInteraction);
music.addEventListener('click', () => {
  if (audio.paused) {
    startMusic();
  } else {
    audio.pause();
  }
});
startMusic();

const templeIntro = document.querySelector('.temple-intro');
const lightDiyas = document.querySelector('#light-diyas');
const lightingStatus = document.querySelector('#lighting-status');
const diyaVideo = document.querySelector('#diya-video');
let templeStarted = false;
let templeFinished = false;
function showVideoRetry() {
  if (templeFinished) return;
  templeStarted = false;
  templeIntro.dataset.state = 'unlit';
  templeIntro.classList.remove('is-lighting');
  lightDiyas.disabled = false;
  lightDiyas.classList.remove('dismissed');
  lightDiyas.querySelector('span').textContent = 'Tap to play the diya lighting';
  lightingStatus.textContent = 'The video could not play. Tap to try again.';
}
async function lightTemple() {
  if (templeStarted || templeFinished) return;
  templeStarted = true;
  lightDiyas.disabled = true;
  diyaVideo.muted = true;
  // Start playback within the tap event so mobile browsers accept it.
  const playback = diyaVideo.play();
  startMusic();
  try {
    await playback;
    templeIntro.dataset.state = 'lighting';
    templeIntro.classList.add('is-lighting');
    lightDiyas.classList.add('dismissed');
    lightingStatus.textContent = 'The diya lighting video is playing.';
  } catch {
    showVideoRetry();
  }
}
diyaVideo.addEventListener('ended', () => {
  if (templeFinished) return;
  templeFinished = true;
  templeIntro.dataset.state = 'lit';
  templeIntro.classList.add('is-lit');
  lightingStatus.textContent = 'The temple is illuminated. Welcome to the wedding of Abhishek and Riya.';
  celebrateDate();
});
diyaVideo.addEventListener('error', showVideoRetry);
lightDiyas.addEventListener('click', lightTemple);

const songToggle = document.querySelector('#song-toggle');
const songProgress = document.querySelector('#song-progress');
function formatSongTime(seconds) {
  if (!Number.isFinite(seconds)) return '0:00';
  return Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0');
}
function updateSongPlayer() {
  songToggle.textContent = audio.paused ? '▶' : 'Ⅱ';
  songToggle.setAttribute('aria-label', audio.paused ? 'Play Kudmayi' : 'Pause Kudmayi');
  songToggle.setAttribute('aria-pressed', String(!audio.paused));
  document.querySelector('#song-time').textContent = formatSongTime(audio.currentTime);
  document.querySelector('#song-duration').textContent = formatSongTime(audio.duration);
  songProgress.value = Number.isFinite(audio.duration) && audio.duration > 0
    ? audio.currentTime / audio.duration * 100
    : 0;
}
songToggle.addEventListener('click', () => {
  if (audio.paused) startMusic();
  else audio.pause();
});
songProgress.addEventListener('input', () => {
  if (Number.isFinite(audio.duration)) audio.currentTime = Number(songProgress.value) / 100 * audio.duration;
});
audio.addEventListener('loadedmetadata', updateSongPlayer);
audio.addEventListener('timeupdate', updateSongPlayer);
audio.addEventListener('play', updateSongPlayer);
audio.addEventListener('pause', updateSongPlayer);
updateSongPlayer();
