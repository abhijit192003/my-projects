"use strict";
/* ══════════════════════════════════════════
   CODIX IT — script.js
   All Features: Cursor, Canvas, Navbar, AOS,
   Counters, Typing, Tilt, Filters, FAQ,
   Forms, AI Chatbot, Dark Mode, Estimators,
   Newsletter, Internship Apply, Quote Calc
══════════════════════════════════════════ */

/* ─────────────────────────────────────
   1. AOS INIT
───────────────────────────────────── */
AOS.init({ duration: 700, once: true, offset: 80 });


/* ─────────────────────────────────────
   2. PRELOADER
───────────────────────────────────── */
const preloader = document.getElementById('preloader');
const preStatus = document.getElementById('preStatus');
const statMsgs  = ['Loading assets...', 'Setting up UI...', 'Almost there...', 'Welcome to Codix IT!'];
let   sIdx = 0;

const sTimer = setInterval(() => {
  preStatus.textContent = statMsgs[sIdx++];
  if (sIdx >= statMsgs.length) clearInterval(sTimer);
}, 500);

window.addEventListener('load', () => {
  setTimeout(() => {
    preloader.style.opacity = '0';
    preloader.style.pointerEvents = 'none';
    setTimeout(() => preloader.remove(), 500);
  }, 2000);
});


/* ─────────────────────────────────────
   3. DARK / LIGHT MODE
───────────────────────────────────── */
const themeToggle = document.getElementById('themeToggle');
const themeIcon   = document.getElementById('themeIcon');
const htmlEl      = document.documentElement;

// Load saved preference
const savedTheme = localStorage.getItem('codixTheme') || 'light';
htmlEl.setAttribute('data-theme', savedTheme);
themeIcon.className = savedTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';

themeToggle.addEventListener('click', () => {
  const current = htmlEl.getAttribute('data-theme');
  const next    = current === 'light' ? 'dark' : 'light';
  htmlEl.setAttribute('data-theme', next);
  localStorage.setItem('codixTheme', next);
  themeIcon.className = next === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
});


/* ─────────────────────────────────────
   4. CUSTOM CURSOR
───────────────────────────────────── */
const cDot  = document.getElementById('cDot');
const cRing = document.getElementById('cRing');
let mX = 0, mY = 0, rX = 0, rY = 0;

document.addEventListener('mousemove', e => {
  mX = e.clientX; mY = e.clientY;
  cDot.style.left = mX + 'px';
  cDot.style.top  = mY + 'px';
});
(function animRing() {
  rX += (mX - rX) * .12;
  rY += (mY - rY) * .12;
  cRing.style.left = rX + 'px';
  cRing.style.top  = rY + 'px';
  requestAnimationFrame(animRing);
})();

document.querySelectorAll('a, button, .svc-card, .proj-card, .team-card, .blog-card, .job-row').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cDot.style.transform  = 'translate(-50%,-50%) scale(2.2)';
    cDot.style.opacity    = '.5';
    cRing.style.transform = 'translate(-50%,-50%) scale(1.6)';
  });
  el.addEventListener('mouseleave', () => {
    cDot.style.transform  = 'translate(-50%,-50%) scale(1)';
    cDot.style.opacity    = '1';
    cRing.style.transform = 'translate(-50%,-50%) scale(1)';
  });
});


/* ─────────────────────────────────────
   5. PARTICLE CANVAS BACKGROUND
───────────────────────────────────── */
const canvas = document.getElementById('bgCanvas');
const ctx    = canvas.getContext('2d');
let   pts    = [];

function initCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
  const n = Math.floor((canvas.width * canvas.height) / 20000);
  pts = Array.from({ length: n }, () => ({
    x:  Math.random() * canvas.width,
    y:  Math.random() * canvas.height,
    vx: (Math.random() - .5) * .45,
    vy: (Math.random() - .5) * .45,
    r:  Math.random() * 1.8 + .8
  }));
}

function drawCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const pColor = isDark ? 'rgba(100,160,255,' : 'rgba(26,110,255,';

  pts.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > canvas.width)  p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = pColor + '0.25)';
    ctx.fill();
  });

  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
      const d  = Math.hypot(dx, dy);
      if (d < 130) {
        ctx.beginPath();
        ctx.moveTo(pts[i].x, pts[i].y);
        ctx.lineTo(pts[j].x, pts[j].y);
        ctx.strokeStyle = pColor + (0.1 * (1 - d / 130)) + ')';
        ctx.lineWidth   = .7;
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(drawCanvas);
}

window.addEventListener('resize', initCanvas);
initCanvas(); drawCanvas();


/* ─────────────────────────────────────
   6. SCROLL PROGRESS + NAVBAR
───────────────────────────────────── */
const mainNav    = document.getElementById('mainNav');
const scrollProg = document.getElementById('scrollProgress');
const sections   = document.querySelectorAll('section[id]');
const navLinks   = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docH      = document.documentElement.scrollHeight - window.innerHeight;
  scrollProg.style.width = (scrollTop / docH * 100) + '%';

  mainNav.classList.toggle('scrolled', scrollTop > 60);

  let current = '';
  sections.forEach(s => { if (scrollTop >= s.offsetTop - 110) current = s.id; });
  navLinks.forEach(l => {
    l.classList.remove('active');
    if (l.getAttribute('href') === '#' + current) l.classList.add('active');
  });

  const bt = document.getElementById('backTop');
  if (bt) bt.style.display = scrollTop > 400 ? 'flex' : 'none';
});


/* ─────────────────────────────────────
   7. BACK TO TOP
───────────────────────────────────── */
const backTop = document.getElementById('backTop');
if (backTop) {
  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}


/* ─────────────────────────────────────
   8. SMOOTH SCROLL
───────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });
    const menu = document.getElementById('navMenu');
    if (menu?.classList.contains('show')) {
      bootstrap.Collapse.getInstance(menu)?.hide();
    }
  });
});


/* ─────────────────────────────────────
   9. COUNTER ANIMATION
───────────────────────────────────── */
const cntObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el  = e.target;
    const max = parseInt(el.dataset.count, 10);
    let cur   = 0;
    const step = max / 70;
    const t   = setInterval(() => {
      cur = Math.min(cur + step, max);
      el.textContent = Math.floor(cur) + '+';
      if (cur >= max) clearInterval(t);
    }, 22);
    cntObs.unobserve(el);
  });
}, { threshold: .6 });
document.querySelectorAll('[data-count]').forEach(el => cntObs.observe(el));


/* ─────────────────────────────────────
   10. HERO TYPING EFFECT
───────────────────────────────────── */
const typedEl = document.getElementById('heroTyped');
const words   = ['Digital Future.', 'Web Excellence.', 'Mobile Apps.', 'Smart Software.', 'AI Innovation.'];
let   wi = 0, ci = 0, del = false;

function typeLoop() {
  const w = words[wi];
  typedEl.textContent = del ? w.slice(0, --ci) : w.slice(0, ++ci);
  if (!del && ci === w.length) { del = true; setTimeout(typeLoop, 1900); return; }
  if (del && ci === 0)         { del = false; wi = (wi + 1) % words.length; }
  setTimeout(typeLoop, del ? 55 : 95);
}
typeLoop();


/* ─────────────────────────────────────
   11. 3D TILT ON CARDS
───────────────────────────────────── */
document.querySelectorAll('[data-tilt], .proj-card, .team-card, .blog-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r  = card.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width  / 2)) / (r.width  / 2);
    const dy = (e.clientY - (r.top  + r.height / 2)) / (r.height / 2);
    card.style.transform = `perspective(900px) rotateX(${-dy * 5}deg) rotateY(${dx * 5}deg) translateY(-7px)`;
  });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});


/* ─────────────────────────────────────
   12. PROJECT FILTER
───────────────────────────────────── */
document.querySelectorAll('.pf-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.pf-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    document.querySelectorAll('.pi').forEach(item => {
      const show = f === 'all' || item.dataset.cat === f;
      item.style.opacity      = show ? '1' : '0';
      item.style.transform    = show ? 'none' : 'scale(.92)';
      item.style.pointerEvents= show ? 'all'  : 'none';
      item.style.position     = show ? 'relative' : 'absolute';
    });
  });
});


/* ─────────────────────────────────────
   13. FAQ ACCORDION
───────────────────────────────────── */
window.toggleFaq = function(qEl) {
  const item   = qEl.parentElement;
  const isOpen = item.classList.contains('active');
  document.querySelectorAll('.faq-item').forEach(f => f.classList.remove('active'));
  if (!isOpen) item.classList.add('active');
};


/* ─────────────────────────────────────
   14. CONTACT FORM + AI IMPROVE
───────────────────────────────────── */
const cfForm    = document.getElementById('contactForm');
const cfFeedback= document.getElementById('cfFeedback');
const cfSubmit  = document.getElementById('cfSubmit');
const aiImprove = document.getElementById('aiImprove');

function showFB(msg, type) {
  cfFeedback.textContent  = msg;
  cfFeedback.className    = 'cf-feedback ' + type;
  cfFeedback.style.display= 'block';
}

cfForm?.addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('cfName')?.value.trim();
  const email= document.getElementById('cfEmail')?.value.trim();
  const msg  = document.getElementById('cfMessage')?.value.trim();

  cfFeedback.style.display = 'none';
  if (!name)                              return showFB('⚠️ Please enter your full name.', 'error');
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showFB('⚠️ Please enter a valid email.', 'error');
  if (msg.length < 20)                    return showFB('⚠️ Message must be at least 20 characters.', 'error');

  cfSubmit.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending...';
  cfSubmit.disabled  = true;

  setTimeout(() => {
    cfSubmit.innerHTML     = '<i class="fas fa-check me-2"></i>Message Sent!';
    cfSubmit.style.background = 'linear-gradient(135deg,#1a8050,#27ae60)';
    showFB('✅ Thank you! We\'ll get back to you within 24 hours.', 'success');
    cfForm.reset();
    setTimeout(() => {
      cfSubmit.innerHTML    = '<i class="fas fa-paper-plane me-2"></i>Send Message';
      cfSubmit.style.background = '';
      cfSubmit.disabled     = false;
    }, 3500);
  }, 1600);
});

aiImprove?.addEventListener('click', () => {
  const msgEl  = document.getElementById('cfMessage');
  const raw    = msgEl?.value.trim();
  if (!raw) { showFB('✏️ Please write a message first so AI can improve it.', 'error'); return; }

  aiImprove.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>AI is working...';
  aiImprove.disabled  = true;

  setTimeout(() => {
    const name    = document.getElementById('cfName')?.value.trim() || 'I';
    const service = document.getElementById('cfService')?.value || 'your services';
    const improved = `Hi Codix IT Team,

My name is ${name} and I am interested in ${service}.

${raw}

I would appreciate the opportunity to connect and discuss this further. Please let me know your availability for a quick call or meeting.

Looking forward to your response.

Best regards,
${name}`;

    msgEl.value         = improved;
    msgEl.style.borderColor = '#1a6eff';
    setTimeout(() => { msgEl.style.borderColor = ''; }, 2500);
    aiImprove.innerHTML = '<i class="fas fa-magic me-2"></i>AI: Improve My Message';
    aiImprove.disabled  = false;
    showFB('✨ AI has improved your message with a professional tone!', 'success');
  }, 1400);
});


/* ─────────────────────────────────────
   15. INTERNSHIP APPLICATION FORM
───────────────────────────────────── */
window.updateFileLabel = function(input) {
  const label = document.getElementById('fileLabel');
  if (label) label.textContent = input.files[0]?.name || 'Upload Resume (PDF)';
};

window.submitInternApp = function(btn) {
  btn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Submitting...';
  btn.disabled  = true;
  setTimeout(() => {
    btn.innerHTML      = '<i class="fas fa-check me-2"></i>Application Submitted!';
    btn.style.background = 'linear-gradient(135deg,#1a8050,#27ae60)';
    // Reset after 3s
    setTimeout(() => {
      btn.innerHTML    = 'Submit Application <i class="fas fa-paper-plane ms-2"></i>';
      btn.style.background = '';
      btn.disabled     = false;
    }, 3500);
  }, 1500);
};


/* ─────────────────────────────────────
   16. TRAINING QUOTE CALCULATOR
───────────────────────────────────── */
window.calcQuote = function() {
  const domain = document.getElementById('qcDomain')?.value;
  const team   = document.getElementById('qcTeam')?.value;
  const el     = document.getElementById('quoteResult');
  if (!el) return;
  if (domain && team) {
    const base    = parseInt(domain, 10);
    const mult    = parseFloat(team);
    const low     = Math.round(base * mult / 1000) * 1000;
    const high    = Math.round(low * 1.3 / 1000) * 1000;
    el.innerHTML  = `<strong>Estimated Cost: ₹${low.toLocaleString('en-IN')} – ₹${high.toLocaleString('en-IN')}</strong><br><small>Per batch · 4–6 week program · Contact for custom packages</small>`;
    el.style.background = '#e8f0ff';
    el.style.color      = '#1a6eff';
    el.style.borderColor= 'rgba(26,110,255,.25)';
    el.style.fontWeight = '600';
  }
};


/* ─────────────────────────────────────
   17. AI PROJECT COST ESTIMATOR
───────────────────────────────────── */
const costData = {
  website:   { small: [15000,30000], medium: [30000,60000],   large: [60000,120000]  },
  webapp:    { small: [40000,80000], medium: [80000,200000],   large: [200000,500000] },
  mobileapp: { small: [50000,100000],medium: [100000,250000],  large: [250000,600000] },
  erp:       { small: [80000,150000],medium: [150000,400000],  large: [400000,1000000]},
  custom:    { small: [30000,70000], medium: [70000,200000],   large: [200000,500000] }
};
const timeData = {
  small: '1–4 weeks', medium: '1–3 months', large: '3–6 months'
};

window.estimateCost = function() {
  const type = document.getElementById('ceType')?.value;
  const size = document.getElementById('ceSize')?.value;
  const el   = document.getElementById('ceResult');
  if (!el) return;

  if (type && size && costData[type]?.[size]) {
    const [low, high] = costData[type][size];
    el.classList.add('updated');
    el.innerHTML = `
      <strong>💰 ₹${(low/100000).toFixed(1)}L – ₹${(high/100000).toFixed(1)}L</strong><br>
      <small>Timeline: ${timeData[size]} · Price varies by complexity</small>`;
  }
};


/* ─────────────────────────────────────
   18. NEWSLETTER
───────────────────────────────────── */
window.subscribeNL = function(btn) {
  const email = document.getElementById('nlEmail')?.value.trim();
  const fb    = document.getElementById('nlFeedback');
  if (!fb) return;

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    fb.textContent = '⚠️ Please enter a valid email address.';
    fb.style.color = '#c0392b';
    return;
  }

  btn.textContent = 'Subscribing...';
  btn.disabled    = true;

  setTimeout(() => {
    fb.textContent  = '✅ Subscribed! You\'ll get our latest articles and updates.';
    fb.style.color  = '#1a8050';
    btn.textContent = 'Subscribe';
    btn.disabled    = false;
    document.getElementById('nlEmail').value = '';
  }, 1200);
};


/* ─────────────────────────────────────
   19. AI CHATBOT
───────────────────────────────────── */
const chatFab   = document.getElementById('chatFab');
const fabIcon   = document.getElementById('fabIcon');
const chatWidget= document.getElementById('chatWidget');
const cwClose   = document.getElementById('cwClose');
const cwBody    = document.getElementById('cwBody');
const cwInput   = document.getElementById('cwInput');
const cwSend    = document.getElementById('cwSend');
const cwQuick   = document.getElementById('cwQuick');
let   chatIsOpen= false;

function toggleChat(forceOpen) {
  chatIsOpen = forceOpen !== undefined ? forceOpen : !chatIsOpen;
  chatWidget.classList.toggle('open', chatIsOpen);
  fabIcon.className = chatIsOpen ? 'fas fa-times' : 'fas fa-robot';
}

chatFab?.addEventListener('click',  () => toggleChat());
cwClose?.addEventListener('click',  () => toggleChat(false));

// AI Knowledge Base
const KB = {
  services: `<strong>Codix IT offers 4 services:</strong><br><br>🌐 <strong>Web Development</strong> — React, Next.js, Node.js<br>📱 <strong>App Development</strong> — Flutter, React Native<br>💻 <strong>Software Development</strong> — Python, Java, .NET<br>⚙️ <strong>Custom Software</strong> — Cloud, API, AI/ML<br><br>Need details on a specific service?`,
  internship:`<strong>Internship Programs:</strong><br><br>🎓 <strong>Student Internship</strong><br>• Live project experience<br>• Certificate + mentorship<br>• Stipend-based options<br>• Pre-placement opportunities<br><br>💼 <strong>Corporate Training</strong><br>• Custom curriculum<br>• Team workshops + certifications<br><br>Apply via the Careers section!`,
  contact:   `<strong>Reach Codix IT at:</strong><br><br>📧 hello@codix-it.com<br>📞 +91 98765 43210<br>📍 Tech Hub, Pune, India<br>⏰ Mon–Sat, 9 AM – 7 PM IST<br><br>Or fill the <a href="#contact" style="color:var(--blue)">contact form</a>!`,
  pricing:   `<strong>Pricing Models:</strong><br><br>• <strong>Fixed Price</strong> — defined scope<br>• <strong>Time & Material</strong> — evolving needs<br>• <strong>Dedicated Team</strong> — long-term<br><br>Use our <a href="#contact" style="color:var(--blue)">AI Cost Estimator</a> or contact us for a custom quote!`,
  about:     `<strong>About Codix IT:</strong><br><br>✅ 150+ projects delivered<br>✅ 80+ happy clients<br>✅ 300+ interns trained<br>✅ 5+ years of excellence<br>✅ Based in Pune, India<br><br>We specialize in Web, App & Software development, plus world-class internship programs.`,
  team:      `<strong>Our Core Team:</strong><br><br>👤 <strong>Rahul Kumar</strong> — CEO & Founder<br>👤 <strong>Priya Sharma</strong> — CTO<br>👤 <strong>Amit Mehta</strong> — Lead Designer<br>👤 <strong>Neha Patil</strong> — AI/ML Engineer<br><br>A passionate team of engineers and innovators!`,
  blog:      `<strong>Latest Blog Articles:</strong><br><br>📝 Top 10 Web Dev Trends 2025<br>📝 Flutter vs React Native 2025<br>📝 How AI is Changing Software Dev<br><br>Visit our <a href="#blog" style="color:var(--blue)">Blog section</a> to read more!`,
  faq:       `<strong>Common Questions:</strong><br><br>❓ How long does a project take? — 2 weeks to 6 months based on scope<br>❓ Do you support after delivery? — Yes, 30-day warranty + AMC<br>❓ Remote or on-site internship? — Both options available<br><br>Visit our <a href="#faq" style="color:var(--blue)">FAQ section</a> for all answers!`,
  default:   `I can help you with:<br><br>🛠️ <strong>Services</strong> we offer<br>🎓 <strong>Internship</strong> programs<br>📞 <strong>Contact</strong> information<br>💰 <strong>Pricing</strong> & quotes<br>👥 <strong>Team</strong> info<br>📝 <strong>Blog</strong> articles<br>❓ <strong>FAQ</strong><br><br>Just ask!`
};

function getAIReply(q) {
  q = q.toLowerCase();
  if (/service|web|app|mobile|software|develop|tech/.test(q))        return KB.services;
  if (/intern|career|job|train|student|program|apply|batch/.test(q)) return KB.internship;
  if (/contact|email|phone|address|location|reach|call/.test(q))     return KB.contact;
  if (/price|cost|quot|budget|fee|charge|rate/.test(q))              return KB.pricing;
  if (/about|who|company|team|codix|pune|india|founded/.test(q))     return KB.about;
  if (/team|founder|ceo|cto|member|people|staff/.test(q))            return KB.team;
  if (/blog|article|post|read|news|trend/.test(q))                   return KB.blog;
  if (/faq|question|answer|how long|support|warranty/.test(q))       return KB.faq;
  return KB.default;
}

function addMsg(html, role) {
  const d = document.createElement('div');
  d.className = `cw-msg ${role}`;
  const b = document.createElement('div');
  b.className = 'cw-bubble';
  b.innerHTML = html;
  d.appendChild(b);
  cwBody.appendChild(d);
  cwBody.scrollTop = cwBody.scrollHeight;
}

function showTyping() {
  const d = document.createElement('div');
  d.className = 'cw-msg bot cw-typing';
  d.id = 'cwTyping';
  d.innerHTML = '<div class="cw-bubble"><span></span><span></span><span></span></div>';
  cwBody.appendChild(d);
  cwBody.scrollTop = cwBody.scrollHeight;
}

function removeTyping() {
  document.getElementById('cwTyping')?.remove();
}

function sendMsg(text) {
  text = text.trim();
  if (!text) return;
  addMsg(text, 'user');
  cwInput.value  = '';
  cwQuick.style.display = 'none';
  showTyping();
  setTimeout(() => {
    removeTyping();
    addMsg(getAIReply(text), 'bot');
  }, 800 + Math.random() * 400);
}

cwSend?.addEventListener('click', () => sendMsg(cwInput.value));
cwInput?.addEventListener('keypress', e => { if (e.key === 'Enter') sendMsg(cwInput.value); });
window.quickAsk = q => sendMsg(q);

// Press "/" to open chat
document.addEventListener('keydown', e => {
  const tag = document.activeElement.tagName;
  if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA') {
    e.preventDefault();
    toggleChat(true);
    setTimeout(() => cwInput?.focus(), 300);
  }
  if (e.key === 'Escape' && chatIsOpen) toggleChat(false);
});


/* ─────────────────────────────────────
   20. ABOUT CARD 3D PARALLAX
───────────────────────────────────── */
const avCard = document.querySelector('.av-card');
if (avCard) {
  document.addEventListener('mousemove', e => {
    const dx = (e.clientX / window.innerWidth  - .5) * 16;
    const dy = (e.clientY / window.innerHeight - .5) * 16;
    avCard.style.transform = `perspective(600px) rotateY(${dx - 4}deg) rotateX(${-dy + 2}deg)`;
  });
}


/* ─────────────────────────────────────
   21. SERVICE CARD GLOW ON HOVER
───────────────────────────────────── */
document.querySelectorAll('.svc-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width)  * 100;
    const y = ((e.clientY - r.top)  / r.height) * 100;
    card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(26,110,255,.05) 0%, var(--white) 60%)`;
  });
  card.addEventListener('mouseleave', () => { card.style.background = ''; });
});


/* ─────────────────────────────────────
   22. CONSOLE BRANDING
───────────────────────────────────── */
console.log('%c⚡ CODIX IT', 'font-size:22px;font-weight:900;color:#1a6eff;letter-spacing:3px;');
console.log('%cBuilt with ❤️ in Pune, India | hello@codix-it.com', 'color:#546a90;font-size:12px;');
console.log('%cPress [/] to open AI Chat | [Esc] to close', 'color:#1a6eff;font-size:11px;');
