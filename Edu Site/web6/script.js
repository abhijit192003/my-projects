/* ══════════════════════════════════════════
   EduNova Coaching Classes — script.js
══════════════════════════════════════════ */

/* ══ PRELOADER ══ */
window.addEventListener('load', () => {
  setTimeout(() => {
    const preloader = document.getElementById('preloader');
    preloader.style.opacity = '0';
    setTimeout(() => preloader.style.display = 'none', 500);
  }, 900);
});

/* ══ SCROLL — UP BUTTON + ACTIVE NAV ══ */
const upBtn = document.getElementById('upBtn');

window.addEventListener('scroll', () => {
  // Up button visibility
  upBtn.classList.toggle('visible', window.scrollY > 400);

  // Active nav link highlight
  document.querySelectorAll('.nav-link[href^="#"]').forEach(link => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      const rect = target.getBoundingClientRect();
      if (rect.top <= 100 && rect.bottom >= 100) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    }
  });

  // Scroll reveal
  document.querySelectorAll('.reveal').forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 60) {
      el.classList.add('visible');
    }
  });
});

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ══ SCROLL REVEAL — ATTACH CLASS ══ */
document.addEventListener('DOMContentLoaded', () => {
  const revealTargets = document.querySelectorAll(
    '.glass-card, .info-card, .about-list li, .faq-item, .counter-item'
  );
  revealTargets.forEach(el => el.classList.add('reveal'));

  // Trigger on load for already-visible items
  setTimeout(() => {
    document.querySelectorAll('.reveal').forEach(el => {
      if (el.getBoundingClientRect().top < window.innerHeight - 60) {
        el.classList.add('visible');
      }
    });
  }, 1000);
});

/* ══ COUNTER ANIMATION ══ */
function animateCounters() {
  document.querySelectorAll('.counter').forEach(el => {
    const target = parseInt(el.dataset.target);
    const isPercent = target === 98;
    let current = 0;
    const step = target / 120;

    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = Math.floor(current) + (isPercent ? '%' : '+');
      if (current >= target) clearInterval(timer);
    }, 16);
  });
}

// Trigger counters when strip enters view
let countersDone = false;
const counterStrip = document.querySelector('.counter-strip');
if (counterStrip) {
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !countersDone) {
      animateCounters();
      countersDone = true;
    }
  }, { threshold: 0.3 }).observe(counterStrip);
}

/* ══ FAQ ACCORDION ══ */
function toggleFaq(el) {
  const item = el.parentElement;
  const isOpen = item.classList.contains('open');

  // Close all
  document.querySelectorAll('.faq-item').forEach(f => f.classList.remove('open'));

  // Open clicked (if it was closed)
  if (!isOpen) item.classList.add('open');
}

/* ══ CONTACT FORM ══ */
function submitForm() {
  const name  = document.getElementById('cName').value.trim();
  const phone = document.getElementById('cPhone').value.trim();

  if (!name || !phone) {
    shakeBtn();
    alert('⚠️ Please enter at least your name and phone number.');
    return;
  }

  // Clear fields
  ['cName', 'cPhone', 'cEmail', 'cMsg'].forEach(id => {
    document.getElementById(id).value = '';
  });
  document.getElementById('cCourse').selectedIndex = 0;
  document.getElementById('cClass').selectedIndex  = 0;

  // Show success message
  const msg = document.getElementById('formMsg');
  msg.style.display = 'block';
  setTimeout(() => msg.style.display = 'none', 6000);
}

function shakeBtn() {
  const btn = document.getElementById('submitBtn');
  btn.style.animation = 'none';
  btn.style.transform = 'translateX(-8px)';
  setTimeout(() => btn.style.transform = 'translateX(8px)', 80);
  setTimeout(() => btn.style.transform = 'translateX(-5px)', 160);
  setTimeout(() => btn.style.transform = 'translateX(0)',    240);
}

/* ══ NEWSLETTER ══ */
function subscribeNewsletter() {
  const email = document.getElementById('nlEmail').value.trim();
  if (!email || !email.includes('@')) {
    alert('⚠️ Please enter a valid email address.');
    return;
  }
  document.getElementById('nlEmail').value = '';
  const msg = document.getElementById('nlMsg');
  msg.style.display = 'block';
  setTimeout(() => msg.style.display = 'none', 5000);
}

/* ══ PARTICLE CANVAS ══ */
const canvas = document.getElementById('particles');
const ctx    = canvas.getContext('2d');
let W, H;

function resizeCanvas() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Create particles
const particles = Array.from({ length: 60 }, () => ({
  x:  Math.random() * window.innerWidth,
  y:  Math.random() * window.innerHeight,
  r:  Math.random() * 1.6 + 0.4,
  vx: (Math.random() - 0.5) * 0.28,
  vy: (Math.random() - 0.5) * 0.28,
  o:  Math.random() * 0.35 + 0.08,
}));

// Mouse interaction
let mouse = { x: null, y: null };
window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
window.addEventListener('mouseleave', () => { mouse.x = null; mouse.y = null; });

function drawParticles() {
  ctx.clearRect(0, 0, W, H);

  particles.forEach(p => {
    // Mouse repulsion
    if (mouse.x !== null) {
      const dx = p.x - mouse.x;
      const dy = p.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 100) {
        p.x += (dx / dist) * 1.2;
        p.y += (dy / dist) * 1.2;
      }
    }

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(124,58,237,${p.o})`;
    ctx.fill();

    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0 || p.x > W) p.vx *= -1;
    if (p.y < 0 || p.y > H) p.vy *= -1;
  });

  // Draw connecting lines between nearby particles
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx   = particles[i].x - particles[j].x;
      const dy   = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 110) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(124,58,237,${0.08 * (1 - dist / 110)})`;
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(drawParticles);
}
drawParticles();
```

---

### 📂 Final Folder Structure
```
edunova/
├── index.html
├── style.css
└── script.js