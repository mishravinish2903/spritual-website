const $ = id => document.getElementById(id);

// Menu and footer year (every page)
const menu = $('menu'), menuBtn = $('menuBtn');
if (menuBtn) menuBtn.addEventListener('click', () => {
  menuBtn.setAttribute('aria-expanded', menu.classList.toggle('open'));
});
if ($('year')) $('year').textContent = new Date().getFullYear();

// Breathing guide (home): in 4s, hold 2s, out 6s
if ($('breathBtn')) {
  const orb = $('orb'), txt = $('orbText'), btn = $('breathBtn');
  let on = false, timers = [];
  const cycle = () => {
    if (!on) return;
    orb.className = 'orb inhale'; txt.textContent = 'Breathe in';
    timers.push(setTimeout(() => { orb.className = 'orb hold'; txt.textContent = 'Hold'; }, 4000));
    timers.push(setTimeout(() => { orb.className = 'orb exhale'; txt.textContent = 'Breathe out'; }, 6000));
    timers.push(setTimeout(cycle, 12000));
  };
  btn.addEventListener('click', () => {
    on = !on;
    btn.textContent = on ? 'Stop' : 'Start breathing';
    if (on) cycle();
    else { timers.forEach(clearTimeout); timers = []; orb.className = 'orb'; txt.textContent = 'Press start'; }
  });
}

// Reflection quotes (home)
if ($('quoteText')) {
  const quotes = [
    ['The quieter you become, the more you can hear.', 'Ram Dass'],
    ['What you seek is seeking you.', 'Rumi'],
    ['Smile, breathe and go slowly.', 'Thich Nhat Hanh'],
    ['Wherever you are, be there totally.', 'Eckhart Tolle'],
    ['Let go of what was, and welcome what is.', 'Traditional teaching']
  ];
  let i = new Date().getDate() % quotes.length;
  const show = () => { $('quoteText').textContent = `“${quotes[i][0]}”`; $('quoteAuthor').textContent = quotes[i][1]; };
  $('newQuote').addEventListener('click', () => { i = (i + 1) % quotes.length; show(); });
  show();
}

// Meditation timer (practices)
if ($('clock')) {
  let minutes = 5, left = 300, tick = null;
  const start = $('timerStart');
  const draw = () => { $('clock').textContent = String(Math.floor(left / 60)).padStart(2, '0') + ':' + String(left % 60).padStart(2, '0'); };
  const bell = () => {
    try {
      const c = new (window.AudioContext || window.webkitAudioContext)();
      const o = c.createOscillator(), g = c.createGain();
      o.frequency.value = 528; o.connect(g); g.connect(c.destination);
      g.gain.setValueAtTime(0.3, c.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 4);
      o.start(); o.stop(c.currentTime + 4);
    } catch (e) {}
  };
  const reset = () => { clearInterval(tick); tick = null; left = minutes * 60; start.textContent = 'Begin'; draw(); };
  $('durations').addEventListener('click', e => {
    const chip = e.target.closest('.chip'); if (!chip) return;
    document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active'); minutes = +chip.dataset.min; reset();
  });
  start.addEventListener('click', () => {
    if (tick) { clearInterval(tick); tick = null; start.textContent = 'Resume'; return; }
    start.textContent = 'Pause';
    tick = setInterval(() => {
      left--; draw();
      if (left <= 0) { reset(); bell(); $('clock').textContent = 'Namaste'; }
    }, 1000);
  });
  $('timerReset').addEventListener('click', reset);
}

// Contact form (front-end only; connect to your email service to send)
if ($('contactForm')) {
  $('contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const msg = $('formMsg');
    if (!$('name').value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($('email').value.trim())) {
      msg.textContent = 'Enter your name and a valid email address.'; msg.className = 'msg error'; return;
    }
    msg.textContent = 'Thank you. Your message is ready to send.'; msg.className = 'msg ok';
    e.target.reset();
  });
}