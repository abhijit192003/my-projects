/* =========================================================
   HOLI FESTIVAL WEBSITE — script.js
   Advanced Features: Particles, Cursor, Tilt, Counter,
   Lightbox, Greeting Generator, Confetti, Scroll FX
   Developed by Codix IT
   ========================================================= */

"use strict";

/* ════════════════════════════════════
   1. PAGE LOADER
════════════════════════════════════ */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    triggerConfetti();
  }, 2200);
});

/* ════════════════════════════════════
   2. CUSTOM CURSOR
════════════════════════════════════ */
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');
let mouseX = 0, mouseY = 0, followerX = 0, followerY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursor.style.left = mouseX + 'px'; cursor.style.top = mouseY + 'px';
});

function followCursor() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  follower.style.left = followerX + 'px'; follower.style.top = followerY + 'px';
  requestAnimationFrame(followCursor);
}
followCursor();

document.querySelectorAll('a,button,.color-card,.food-card,.wish-card,.gallery-item,.ball').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.width = '28px'; cursor.style.height = '28px';
    follower.style.width = '60px'; follower.style.height = '60px';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.width = '18px'; cursor.style.height = '18px';
    follower.style.width = '40px'; follower.style.height = '40px';
  });
});

/* ════════════════════════════════════
   3. NAVBAR SCROLL
════════════════════════════════════ */
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  document.getElementById('scrollTop').classList.toggle('visible', window.scrollY > 400);
});

document.getElementById('scrollTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ════════════════════════════════════
   4. CANVAS PARTICLES
════════════════════════════════════ */
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

let W, H;
const COLORS = ['#FF3E7F','#FFD600','#00C853','#00BCD4','#FF6D00','#AA00FF','#F44336','#ff80ab','#69f0ae'];
const SHAPES = ['circle','square','triangle','star'];

function resize() { W = canvas.width = innerWidth; H = canvas.height = innerHeight; }
resize();
window.addEventListener('resize', resize);

function rand(a, b) { return Math.random() * (b - a) + a; }
function randColor() { return COLORS[Math.floor(rand(0, COLORS.length))]; }

class Particle {
  constructor(x, y, burst = false) {
    this.x = x ?? rand(0, W);
    this.y = y ?? (burst ? H / 2 : H + 20);
    this.r = rand(burst ? 4 : 2, burst ? 10 : 7);
    this.vx = rand(-1.5, 1.5) * (burst ? 3 : 1);
    this.vy = rand(-3, -.5) * (burst ? 2.5 : 1);
    this.alpha = burst ? 1 : rand(.3, .9);
    this.color = randColor();
    this.shape = SHAPES[Math.floor(rand(0, SHAPES.length))];
    this.rot = rand(0, Math.PI * 2);
    this.rotv = rand(-.06, .06);
    this.gravity = burst ? .08 : 0;
    this.burst = burst;
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.vy += this.gravity;
    this.alpha -= this.burst ? .012 : .003;
    this.rot += this.rotv;
  }
  done() { return this.alpha <= 0 || this.y < -20; }
  draw() {
    ctx.save();
    ctx.globalAlpha = Math.max(0, this.alpha);
    ctx.fillStyle = this.color;
    ctx.strokeStyle = this.color;
    ctx.translate(this.x, this.y); ctx.rotate(this.rot);
    ctx.beginPath();
    if (this.shape === 'circle') {
      ctx.arc(0, 0, this.r, 0, Math.PI * 2);
      ctx.fill();
    } else if (this.shape === 'square') {
      ctx.fillRect(-this.r, -this.r, this.r * 2, this.r * 2);
    } else if (this.shape === 'triangle') {
      ctx.moveTo(0, -this.r); ctx.lineTo(this.r, this.r); ctx.lineTo(-this.r, this.r);
      ctx.closePath(); ctx.fill();
    } else if (this.shape === 'star') {
      for (let i = 0; i < 5; i++) {
        ctx.lineTo(Math.cos((18 + i * 72) * Math.PI / 180) * this.r, -Math.sin((18 + i * 72) * Math.PI / 180) * this.r);
        ctx.lineTo(Math.cos((54 + i * 72) * Math.PI / 180) * this.r * .4, -Math.sin((54 + i * 72) * Math.PI / 180) * this.r * .4);
      }
      ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }
}

let particles = [];
for (let i = 0; i < 180; i++) particles.push(new Particle());

function particleLoop() {
  ctx.clearRect(0, 0, W, H);
  particles = particles.filter(p => !p.done());
  while (particles.filter(p => !p.burst).length < 180) particles.push(new Particle());
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(particleLoop);
}
particleLoop();

// Click burst
document.addEventListener('click', e => {
  if (e.target.closest('#loader, .navbar, .music-bar, #scrollTop, .modal')) return;
  for (let i = 0; i < 18; i++) particles.push(new Particle(e.clientX, e.clientY, true));
});

/* ════════════════════════════════════
   5. SCROLL REVEAL
════════════════════════════════════ */
const reveals = document.querySelectorAll('.reveal');
const revealIO = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay * 100);
      revealIO.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
reveals.forEach(el => revealIO.observe(el));

/* ════════════════════════════════════
   6. 3D TILT ON CARDS
════════════════════════════════════ */
function initTilt(selector, maxTilt = 12) {
  document.querySelectorAll(selector).forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5;
      const y = (e.clientY - r.top) / r.height - .5;
      card.style.transform = `perspective(600px) rotateY(${x * maxTilt}deg) rotateX(${-y * maxTilt}deg) translateY(-8px)`;
      card.style.transition = 'transform .1s';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform .5s cubic-bezier(.175,.885,.32,1.275)';
    });
  });
}
initTilt('.color-card', 14);
initTilt('.step-card', 10);
initTilt('.wish-card', 8);
initTilt('.food-card', 10);

/* ════════════════════════════════════
   7. ANIMATED COUNTER
════════════════════════════════════ */
function animateCounter(el, target, duration = 2000) {
  let start = 0;
  const step = timestamp => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target).toLocaleString() + (el.dataset.suffix || '');
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const counterIO = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.counter-num[data-target]').forEach(el => {
        animateCounter(el, +el.dataset.target);
      });
      counterIO.unobserve(entry.target);
    }
  });
}, { threshold: .3 });
const counterSection = document.getElementById('counter-section');
if (counterSection) counterIO.observe(counterSection);

/* ════════════════════════════════════
   8. LIGHTBOX FOR GALLERY
════════════════════════════════════ */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');

document.querySelectorAll('.gallery-item[data-src]').forEach(item => {
  item.addEventListener('click', () => {
    lightboxImg.src = item.dataset.src;
    lightboxCaption.textContent = item.dataset.caption || '';
    lightbox.classList.add('show');
    document.body.style.overflow = 'hidden';
  });
});
document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
function closeLightbox() {
  lightbox.classList.remove('show');
  document.body.style.overflow = '';
}

/* ════════════════════════════════════
   9. GREETING CARD GENERATOR
════════════════════════════════════ */
const greetingPreview = document.getElementById('greeting-preview');
const greetingName = document.getElementById('greeting-name');
const greetingMsg = document.getElementById('greeting-msg');
const greetingBg = document.getElementById('greeting-bg');

const gradients = {
  'pink-orange': 'linear-gradient(135deg, #FF3E7F, #FF6D00)',
  'yellow-green': 'linear-gradient(135deg, #FFD600, #00C853)',
  'cyan-purple': 'linear-gradient(135deg, #00BCD4, #AA00FF)',
  'rainbow': 'linear-gradient(135deg, #FF3E7F, #FF6D00, #FFD600, #00C853)',
  'sunset': 'linear-gradient(135deg, #FF6D00, #FF3E7F, #AA00FF)',
};

function updateGreeting() {
  const name = greetingName?.value || 'आपको';
  const msg = greetingMsg?.value || 'होली मुबारक हो!';
  const bg = gradients[greetingBg?.value] || gradients['pink-orange'];
  if (greetingPreview) {
    greetingPreview.style.background = bg;
    greetingPreview.querySelector('.greeting-text-preview').textContent = msg;
    greetingPreview.querySelector('.greeting-sub-preview').textContent = '🎨 ' + name + ' को रंगों की बधाई! Happy Holi!';
  }
}
['input', 'change'].forEach(ev => {
  greetingName?.addEventListener(ev, updateGreeting);
  greetingMsg?.addEventListener(ev, updateGreeting);
  greetingBg?.addEventListener(ev, updateGreeting);
});

/* ════════════════════════════════════
   10. CONFETTI ON LOAD
════════════════════════════════════ */
function triggerConfetti() {
  const confettiColors = ['#FF3E7F','#FFD600','#00C853','#00BCD4','#FF6D00','#AA00FF'];
  for (let i = 0; i < 80; i++) {
    const el = document.createElement('div');
    el.style.cssText = `
      position:fixed; width:${rand(6,14)}px; height:${rand(6,14)}px;
      background:${confettiColors[Math.floor(rand(0,6))]};
      border-radius:${Math.random() > .5 ? '50%' : '2px'};
      top:-20px; left:${rand(0,100)}vw;
      z-index:99999; pointer-events:none;
      animation: confettiFall ${rand(2,4)}s ${rand(0,2)}s ease-in forwards;
      transform: rotate(${rand(0,360)}deg);
    `;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 6000);
  }
}

/* ════════════════════════════════════
   11. MUSIC PLAYER (AMBIENCE TOGGLE)
════════════════════════════════════ */
const musicToggle = document.getElementById('music-toggle');
const audioCtx = { ctx: null, osc: null, gain: null };
let musicPlaying = false;

musicToggle?.addEventListener('click', () => {
  musicPlaying = !musicPlaying;
  musicToggle.textContent = musicPlaying ? '⏸' : '▶';
  document.querySelector('.music-wave')?.classList.toggle('paused', !musicPlaying);

  if (musicPlaying) {
    if (!audioCtx.ctx) {
      audioCtx.ctx = new (window.AudioContext || window.webkitAudioContext)();
      audioCtx.gain = audioCtx.ctx.createGain();
      audioCtx.gain.gain.value = .04;
      audioCtx.gain.connect(audioCtx.ctx.destination);
    }
    // Create simple ambient tone
    audioCtx.osc = audioCtx.ctx.createOscillator();
    audioCtx.osc.type = 'sine';
    audioCtx.osc.frequency.value = 174; // Solfeggio frequency – calming
    audioCtx.osc.connect(audioCtx.gain);
    audioCtx.osc.start();
  } else {
    audioCtx.osc?.stop();
  }
});

/* ════════════════════════════════════
   12. COLOR CARD RIPPLE
════════════════════════════════════ */
document.querySelectorAll('.color-card').forEach(card => {
  card.addEventListener('click', function (e) {
    const ripple = document.createElement('span');
    const r = card.getBoundingClientRect();
    ripple.style.cssText = `
      position:absolute; border-radius:50%; transform:scale(0);
      background:rgba(0,0,0,.1); pointer-events:none;
      width:200px; height:200px;
      left:${e.clientX - r.left - 100}px; top:${e.clientY - r.top - 100}px;
      animation: rippleOut .6s ease-out forwards;
    `;
    card.appendChild(ripple);
    setTimeout(() => ripple.remove(), 700);
  });
});

// Add ripple keyframe
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `@keyframes rippleOut{to{transform:scale(2.5);opacity:0}}`;
document.head.appendChild(rippleStyle);

/* ════════════════════════════════════
   13. SMOOTH SCROLL FOR NAV LINKS
════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // Close mobile menu if open
      const navCollapse = document.querySelector('.navbar-collapse');
      if (navCollapse?.classList.contains('show')) {
        navCollapse.classList.remove('show');
      }
    }
  });
});

/* ════════════════════════════════════
   14. PARALLAX HERO BLOBS
════════════════════════════════════ */
window.addEventListener('mousemove', e => {
  const x = e.clientX / W;
  const y = e.clientY / H;
  document.querySelectorAll('.hero-blob').forEach((blob, i) => {
    const depth = (i + 1) * 20;
    blob.style.transform = `translate(${(x - .5) * depth}px, ${(y - .5) * depth}px)`;
  });
});

/* ════════════════════════════════════
   15. TYPING ANIMATION FOR HERO
════════════════════════════════════ */
const typingEl = document.getElementById('typing-text');
const phrases = [
  'होली मुबारक हो! 🎨',
  'Happy Holi! 🌸',
  'रंगों में रहो! 🌈',
  'Spread Love & Colors! 💛',
  'बुरा न मानो होली है! 🎉',
];
let phraseIndex = 0, charIndex = 0, isDeleting = false;

function type() {
  if (!typingEl) return;
  const current = phrases[phraseIndex];
  typingEl.textContent = isDeleting ? current.substring(0, charIndex--) : current.substring(0, charIndex++);
  if (!isDeleting && charIndex > current.length) { isDeleting = true; setTimeout(type, 1600); return; }
  if (isDeleting && charIndex < 0) { isDeleting = false; phraseIndex = (phraseIndex + 1) % phrases.length; }
  setTimeout(type, isDeleting ? 50 : 90);
}
setTimeout(type, 2500);

console.log('%c🎨 HOLI WEBSITE | Developed by Codix IT 🎉', 'background:linear-gradient(90deg,#FF3E7F,#FF6D00,#FFD600);color:white;font-size:14px;font-weight:bold;padding:8px 16px;border-radius:6px;');
