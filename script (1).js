/* =========================================================
   ✏️ EDIT HERE: photos, captions, card notes, WhatsApp number
   ========================================================= */
const PHOTOS = [
  { src: 'images/photo1.jpg', caption: 'Oreo being Oreo 🍪' },
  { src: 'images/photo2.jpg', caption: 'Laughing for no reason 😂' },
  { src: 'images/photo3.jpg', caption: 'Professional yappers 💬' },
  { src: 'images/photo4.jpg', caption: 'That smile though ✨' },
  { src: 'images/photo5.jpg', caption: 'Partners in nonsense 🫶' },
  { src: 'images/photo6.jpg', caption: 'Many more to come 🎀' },
];
const WISHES = [
  ['🌸', 'Happiness', 'I hope this year gives you reasons to laugh every single day.'],
  ['🌟', 'Success', 'May everything you are working for find its way to you.'],
  ['🕊️', 'Peace', 'Soft days, calm nights and zero unnecessary drama.'],
];
const REASONS = [
  ['😊', 'Her beautiful smile', 'One smile from you and a boring day gets better.'],
  ['😂', 'Her crazy personality', 'Zero chill, full entertainment. Please never change.'],
  ['❤️', 'Her caring nature', 'You care in a way people remember.'],
  ['💬', 'Her random conversations', 'Start with one topic, end up somewhere in space.'],
  ['🫶', 'Her unforgettable friendship', 'Friend like you? Limited edition.'],
  ['🎀', "Simply because she's OREEHA!", 'No explanation needed. You are just you.'],
];
// Your WhatsApp number with country code, digits only (e.g. 923001234567).
// Leave empty and she chooses the chat herself.
const MY_WHATSAPP = '';

/* ========= Helpers ========= */
const $ = s => document.querySelector(s);
const rand = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const COLORS = ['#ff8fbd', '#c3a6ff', '#ffd166', '#ffffff', '#8ed8f8', '#e85d94'];

/* ========= Floating decorations ========= */
for (let i = 0; i < (innerWidth < 600 ? 16 : 30); i++) {
  const el = document.createElement('span');
  const icon = pick(['💗', '💜', '🤍', '✨', '⭐', '🦋', '✨', '💕']);
  el.className = 'float' + (icon === '🦋' ? ' fly' : '');
  el.innerHTML = `<b>${icon}</b>`;
  el.style.cssText = `left:${rand(0, 96)}%;font-size:${rand(12, 28)}px;animation-duration:${rand(12, 26)}s;animation-delay:-${rand(0, 26)}s`;
  $('#sky').append(el);
}
for (let i = 0; i < 9; i++) {
  const b = document.createElement('i');
  b.className = 'balloon';
  b.style.cssText = `left:${i * 11 + rand(0, 5)}%;background:${pick(['#ff9fc4', '#c3a6ff', '#ffd9a8', '#f7a8d8'])};animation-duration:${rand(10, 18)}s;animation-delay:-${rand(0, 16)}s`;
  $('.balloons').append(b);
}

/* ========= Cakes ========= */
document.querySelectorAll('.cake-slot').forEach(slot => {
  slot.innerHTML = `<div class="cake" role="img" aria-label="Birthday cake with candles and an Oreo">
    <div class="plate"></div><div class="tier t1"></div><div class="tier t2"></div><div class="cookie"></div>
    <span class="candle"><i></i></span><span class="candle"><i></i></span><span class="candle"><i></i></span><span class="candle"><i></i></span></div>`;
});

/* ========= Welcome title, letter by letter ========= */
const title = $('[data-bounce]');
const splitter = window.Intl && Intl.Segmenter ? new Intl.Segmenter() : null;
const chars = t => splitter ? [...splitter.segment(t)].map(s => s.segment) : Array.from(t);
const titleText = title.textContent;
title.setAttribute('aria-label', titleText);
title.innerHTML = chars(titleText).map((c, i) =>
  `<span aria-hidden="true" style="animation-delay:${i * .07}s,${1.5 + i * .09}s">${c}</span>`).join('');

/* ========= Confetti, hearts and fireworks (canvas) ========= */
const canvas = $('#fx'), ctx = canvas.getContext('2d');
let parts = [], running = false;
function resize() {
  const d = Math.min(devicePixelRatio || 1, 2);
  canvas.width = innerWidth * d; canvas.height = innerHeight * d;
  ctx.setTransform(d, 0, 0, d, 0, 0);
}
addEventListener('resize', resize); resize();

function burst(x, y, count, type = 'confetti') {
  if (calm) count = Math.ceil(count / 4);
  const color = pick(COLORS);
  for (let i = 0; i < count; i++) {
    const a = rand(0, Math.PI * 2), s = type === 'spark' ? rand(1, 5.5) : rand(3, 11);
    parts.push({
      x, y, type, vx: Math.cos(a) * s, vy: Math.sin(a) * s - (type === 'spark' ? 0 : 4),
      size: type === 'emoji' ? rand(18, 32) : rand(4, 9), life: 1, fade: rand(.007, .015),
      spin: rand(0, 6), color: type === 'spark' ? color : pick(COLORS),
      char: pick(['💗', '💜', '🦋', '💕', '🦋']),
    });
  }
  if (!running) { running = true; requestAnimationFrame(draw); }
}
function draw() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  parts = parts.filter(p => p.life > 0 && p.y < innerHeight + 40);
  for (const p of parts) {
    p.vx *= .97; p.vy = p.vy * .97 + (p.type === 'spark' ? .04 : p.type === 'emoji' ? .08 : .22);
    p.x += p.vx; p.y += p.vy; p.life -= p.fade; p.spin += .15;
    ctx.globalAlpha = Math.max(p.life, 0);
    ctx.fillStyle = p.color;
    if (p.type === 'emoji') { ctx.font = `${p.size}px serif`; ctx.fillText(p.char, p.x, p.y); }
    else if (p.type === 'spark') { ctx.beginPath(); ctx.arc(p.x, p.y, p.size / 3, 0, 7); ctx.fill(); }
    else { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.spin); ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2); ctx.restore(); }
  }
  ctx.globalAlpha = 1;
  if (parts.length) requestAnimationFrame(draw); else running = false;
}
const firework = () => burst(rand(innerWidth * .1, innerWidth * .9), rand(innerHeight * .1, innerHeight * .5), 70, 'spark');

// Fireworks repeat only while a celebration screen is in view
const zones = new Map();
const zoneWatcher = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting && !zones.has(e.target)) {
    firework();
    zones.set(e.target, setInterval(() => { if (!document.hidden) firework(); }, 1400));
  } else if (!e.isIntersecting && zones.has(e.target)) {
    clearInterval(zones.get(e.target)); zones.delete(e.target);
  }
}), { threshold: .4 });

/* ========= Photo gallery ========= */
// Shown until you add a real picture with the same file name
const placeholder = n => 'data:image/svg+xml,' + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600"><rect width="600" height="600" fill="${['#ffc8dd', '#d9c8ff', '#ffe8cc'][n % 3]}"/><text x="300" y="290" font-size="110" text-anchor="middle">📸</text><text x="300" y="380" font-size="34" font-family="sans-serif" fill="#4a2f5e" text-anchor="middle">Add photo${n + 1}.jpg</text></svg>`);

PHOTOS.forEach((photo, i) => {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'polaroid reveal';
  b.style.setProperty('--tilt', (i % 2 ? 3 : -3) + 'deg');
  const img = new Image();
  img.alt = photo.caption;
  img.onerror = () => { img.onerror = null; img.src = placeholder(i); };
  img.src = photo.src;
  const cap = document.createElement('span');
  cap.textContent = photo.caption;
  b.append(img, cap);
  b.onclick = () => showPhoto(i, b);
  $('#gallery').append(b);
});

const lightbox = $('#lightbox');
let current = 0, opener = null;
function showPhoto(i, from) {
  current = (i + PHOTOS.length) % PHOTOS.length;
  if (from) opener = from;
  const img = $('#gallery').children[current].querySelector('img');
  lightbox.querySelector('img').src = img.src;
  lightbox.querySelector('img').alt = img.alt;
  lightbox.querySelector('figcaption').textContent = PHOTOS[current].caption;
  if (lightbox.hidden) { lightbox.hidden = false; document.body.classList.add('locked'); $('.lb-close').focus(); }
}
function closePhoto() { lightbox.hidden = true; document.body.classList.remove('locked'); opener?.focus(); }
$('.lb-close').onclick = closePhoto;
$('.lb-prev').onclick = () => showPhoto(current - 1);
$('.lb-next').onclick = () => showPhoto(current + 1);
lightbox.onclick = e => { if (e.target === lightbox) closePhoto(); };
addEventListener('keydown', e => {
  if (lightbox.hidden) return;
  if (e.key === 'Escape') closePhoto();
  if (e.key === 'ArrowLeft') showPhoto(current - 1);
  if (e.key === 'ArrowRight') showPhoto(current + 1);
});

/* ========= Reason cards ========= */
function addCards(list, box) {
  list.forEach(([icon, name, note], i) => {
    const c = document.createElement('button');
    c.type = 'button'; c.className = 'card reveal'; c.setAttribute('aria-pressed', 'false');
    c.style.transitionDelay = (i % 3) * .2 + 's';
    c.innerHTML = `<span class="inner"><span class="face front"><em>${icon}</em><strong>${name}</strong></span><span class="face back">${note}</span></span>`;
    c.onclick = () => c.setAttribute('aria-pressed', c.classList.toggle('flipped'));
    $(box).append(c);
  });
}
addCards(WISHES, '#wishCards');
addCards(REASONS, '#cards');

/* ========= Scroll reveal + typing ========= */
const revealer = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); revealer.unobserve(e.target); }
}), { threshold: .2 });

const typed = $('#typed');
const message = typed.dataset.text;
typed.setAttribute('aria-label', message);
typed.innerHTML = '<span class="ghost" aria-hidden="true"></span><span class="live" aria-hidden="true"></span>';
typed.firstChild.textContent = message;
let typeTimer;
function typeMessage() {
  const letters = chars(message), live = typed.querySelector('.live');
  let i = 0;
  clearInterval(typeTimer);
  live.textContent = ''; typed.classList.add('typing');
  typeTimer = setInterval(() => {
    live.textContent += letters[i++];
    if (i >= letters.length) { clearInterval(typeTimer); typed.classList.remove('typing'); }
  }, 40);
}

/* ========= Opening the surprise ========= */
$('#openBtn').onclick = function () {
  this.disabled = true;
  $('#welcomeGift').classList.add('open');
  burst(innerWidth / 2, innerHeight * .55, 160);
  burst(innerWidth / 2, innerHeight * .55, 30, 'emoji');
  setTimeout(() => $('#welcome').classList.add('leaving'), 1100);
  setTimeout(() => {
    $('#welcome').hidden = true;
    $('#main').hidden = false;
    document.body.classList.remove('locked');
    scrollTo(0, 0);
    document.querySelectorAll('.reveal').forEach(el => revealer.observe(el));
    zoneWatcher.observe($('#finale'));
  }, 2000);
  if (musicChoice() !== 'none') startMusic();   // must happen inside the tap
};
$('#welcomeGift').onclick = () => $('#openBtn').click();

/* ========= Pictures you can add (an emoji shows until the file exists) ========= */
document.querySelectorAll('[data-img]').forEach(box => {
  box.textContent = box.dataset.emoji;
  const img = new Image();
  img.alt = '';
  img.onload = () => box.replaceChildren(img);
  img.src = box.dataset.img;
});

/* ========= Celebration steps ========= */
for (let i = 0; i < 18; i++) {
  const bulb = document.createElement('i');
  bulb.style.cssText = `background:${COLORS[i % 3]};animation-delay:${(i % 3) * .3}s`;
  $('.lights').append(bulb);
  const flag = document.createElement('b');
  flag.style.background = pick(['#ff9fc4', '#c3a6ff', '#ffd9a8']);
  $('.bunting').append(flag);
}
const STEPS = [
  ['Turn on the lights', () => { $('#party').classList.remove('dark'); typeMessage(); }],
  ['Set the mood', () => { $('#party').classList.add('mood'); if (musicChoice() !== 'none') startMusic(); }],
  ['Decorate the room', () => { $('#party').classList.add('decorated'); burst(innerWidth / 2, innerHeight * .3, 100); }],
  ['Release the balloons', () => { $('#party').classList.add('flying'); zoneWatcher.observe($('#party')); }],
  ['Cut the cake', () => $('#cakeTime').scrollIntoView()],
];
let step = 0;
$('#stepBtn').onclick = function () {
  STEPS[step][1]();
  if (step < STEPS.length - 1) this.textContent = STEPS[++step][0];
};

/* ========= Cut the cake ========= */
const cutCake = $('#cutCake');
let cut = 0, startY = null, moved = false;
function setCut(value) {
  if (cut >= 100) return;
  cut = Math.min(100, Math.max(cut, value));
  $('#cutBar').value = cut;
  cutCake.style.setProperty('--cut', cut + '%');
  $('#cheer').textContent = cut >= 60 && cut < 100 ? 'Almost there' : '';
  if (cut === 100) {
    cutCake.classList.add('done');
    $('#afterCut').hidden = false;
    $('#tapHint').hidden = true;
    const r = cutCake.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, 150);
  }
}
function autoCut() {
  const timer = setInterval(() => { setCut(cut + 4); if (cut >= 100) clearInterval(timer); }, 30);
}
cutCake.onpointerdown = e => { startY = e.clientY; moved = false; cutCake.setPointerCapture(e.pointerId); };
cutCake.onpointermove = e => {
  if (startY === null) return;
  const dy = e.clientY - startY;
  if (Math.abs(dy) > 8) { moved = true; setCut(dy / 170 * 100); }
};
cutCake.onpointerup = () => { if (startY !== null && !moved) autoCut(); startY = null; };
cutCake.onpointercancel = () => { startY = null; };
cutCake.onclick = e => { if (e.detail === 0) autoCut(); };   // keyboard

/* ========= Wish ========= */
$('#wishBtn').onclick = function () {
  this.disabled = true;
  cutCake.classList.add('blown');
  $('#scene1').hidden = true; $('#scene2').hidden = false;
  burst(innerWidth / 2, innerHeight / 2, 40, 'emoji');
  setTimeout(() => $('#wishes').scrollIntoView(), 1600);
};

/* ========= Letter pop-up ========= */
function closeLetter() { $('#letter').hidden = true; document.body.classList.remove('locked'); }
$('#letterBtn').onclick = () => {
  $('#letter').hidden = false; document.body.classList.add('locked');
  $('#letter').scrollTop = 0; $('#closeLetter').focus();
};
$('#closeLetter').onclick = () => { closeLetter(); $('#letterBtn').focus(); };
$('#nextBtn').onclick = () => { closeLetter(); $('#memories').scrollIntoView(); };
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#letter').hidden) $('#closeLetter').click(); });

/* ========= Surprise gift (tap again for more confetti) ========= */
$('#surpriseGift').onclick = function () {
  this.classList.add('open');
  const r = this.getBoundingClientRect();
  const x = r.left + r.width / 2, y = r.top + r.height / 2;
  burst(x, y, 180); burst(x, y, 40, 'emoji');
  $('#secret').hidden = false;
  $('#giftHint').textContent = 'Tap again for more confetti 🎉';
};

/* ========= Final buttons ========= */
$('#smileBtn').onclick = () => {
  burst(innerWidth / 2, innerHeight * .7, 40, 'emoji');
  const text = encodeURIComponent('Sending you my biggest smile 😊 I loved my surprise! - Oreo 🍪');
  $('#smileNote').textContent = 'Smile ready! Press send in WhatsApp 💕';
  window.open(`https://wa.me/${MY_WHATSAPP}?text=${text}`, '_blank', 'noopener');
};
$('#replayBtn').onclick = () => { scrollTo({ top: 0, behavior: 'instant' }); location.reload(); };

/* ========= Music: music.mp3, or a built-in music box if it is missing ========= */
const song = $('#song'), musicBtn = $('#musicBtn');
let playing = false, audioCtx, boxTimer;
// Happy Birthday melody as [frequency in Hz, beats]
const G = 392, A = 440, B = 494, C = 523, D = 587, E = 659, F = 698, G2 = 784;
const TUNE = [[G,.75],[G,.25],[A,1],[G,1],[C,1],[B,2],[G,.75],[G,.25],[A,1],[G,1],[D,1],[C,2],
  [G,.75],[G,.25],[G2,1],[E,1],[C,1],[B,1],[A,2],[F,.75],[F,.25],[E,1],[C,1],[D,1],[C,3]];
function musicBox() {
  let t = audioCtx.currentTime + .1;
  for (const [f, beats] of TUNE) {
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = 'triangle'; o.frequency.value = f;
    g.gain.setValueAtTime(.18, t);
    g.gain.exponentialRampToValueAtTime(.001, t + beats * .5);
    o.connect(g).connect(audioCtx.destination);
    o.start(t); o.stop(t + beats * .5);
    t += beats * .5;
  }
  boxTimer = setTimeout(musicBox, (t - audioCtx.currentTime + 1) * 1000);
}
function setPlayer(on) {
  playing = on;
  $('.player').classList.toggle('playing', on);
  musicBtn.textContent = on ? '❚❚' : '▶';
  musicBtn.setAttribute('aria-label', on ? 'Pause music' : 'Play music');
  musicBtn.setAttribute('aria-pressed', on);
}
async function startMusic() {
  if (playing) return;
  setPlayer(true);
  const AC = window.AudioContext || window.webkitAudioContext;
  const ctxNow = AC ? new AC() : null;   // created inside the tap so phones allow it
  audioCtx = ctxNow;
  try { await song.play(); }
  catch { if (playing && audioCtx === ctxNow && ctxNow) { await ctxNow.resume(); musicBox(); } }
}
function stopMusic() {
  setPlayer(false);
  song.pause(); clearTimeout(boxTimer);
  audioCtx?.close(); audioCtx = null;
}
musicBtn.onclick = () => playing ? stopMusic() : startMusic();

/* ========= Music choice on the first screen ========= */
function musicChoice() { return document.querySelector('[name=music]:checked').value; }
document.querySelectorAll('[name=music]').forEach(radio => radio.onchange = () => {
  stopMusic();
  $('#songFile').hidden = radio.value !== 'upload';
  $('#songError').textContent = '';
  $('.player').hidden = radio.value === 'none';
  if (radio.value === 'default') song.src = 'music.mp3';
});
$('#songFile').onchange = e => {
  const file = e.target.files[0];
  if (!file) return;
  const fail = () => { $('#songError').textContent = 'This song could not play here. Try another file.'; song.src = 'music.mp3'; };
  $('#songError').textContent = '';
  if (file.size > 10 * 1024 * 1024) return fail();
  const url = URL.createObjectURL(file), test = new Audio();
  test.onloadedmetadata = () => { song.src = url; };
  test.onerror = fail;
  test.src = url;
};
