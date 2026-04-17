/* ==============================
   CYBERSEC PORTFOLIO - script.js
   AI Chatbot | Matrix | Pranks
   ============================== */

// ========== MATRIX BACKGROUND ==========
(function initMatrix() {
  const canvas = document.getElementById('matrix-bg');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789ABCDEF<>{}[];:/\\|';
  const fontSize = 13;
  const cols = Math.floor(canvas.width / fontSize);
  const drops = Array(cols).fill(0).map(() => Math.random() * canvas.height);

  function drawMatrix() {
    ctx.fillStyle = 'rgba(5, 8, 16, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < drops.length; i++) {
      const char = chars[Math.floor(Math.random() * chars.length)];
      const r = Math.random();
      ctx.fillStyle = r > 0.95 ? '#ffffff' : r > 0.7 ? '#ff0033' : '#00aaff';
      ctx.font = `${fontSize}px "Share Tech Mono"`;
      ctx.fillText(char, i * fontSize, drops[i] * fontSize);
      if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
  }

  setInterval(drawMatrix, 45);
  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
})();

// ========== CUSTOM CURSOR ==========
(function initCursor() {
  const outer = document.getElementById('cursor-outer');
  const inner = document.getElementById('cursor-inner');
  let mouseX = 0, mouseY = 0, outerX = 0, outerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    inner.style.left = mouseX + 'px';
    inner.style.top = mouseY + 'px';
  });

  function animateOuter() {
    outerX += (mouseX - outerX) * 0.12;
    outerY += (mouseY - outerY) * 0.12;
    outer.style.left = outerX + 'px';
    outer.style.top = outerY + 'px';
    requestAnimationFrame(animateOuter);
  }
  animateOuter();

  document.querySelectorAll('a, button, .skill-card, .project-card, .cert-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      outer.style.transform = 'translate(-50%, -50%) scale(1.8)';
      outer.style.borderColor = 'var(--blue)';
    });
    el.addEventListener('mouseleave', () => {
      outer.style.transform = 'translate(-50%, -50%) scale(1)';
      outer.style.borderColor = 'var(--red)';
    });
  });
})();

// ========== FAKE IP GENERATOR ==========
function genFakeIP() {
  return [
    Math.floor(Math.random()*255),
    Math.floor(Math.random()*255),
    Math.floor(Math.random()*255),
    Math.floor(Math.random()*255)
  ].join('.');
}

// ========== PRANK WARNING ==========
(function initPrank() {
  const overlay = document.getElementById('fake-warning');
  const ipEl = document.getElementById('fake-ip');
  const locEl = document.getElementById('fake-location');
  const progress = document.getElementById('fake-progress');
  const pct = document.getElementById('pct');
  const dismissBtn = document.getElementById('dismiss-warning');

  const locations = ['Aurangabad, Maharashtra, IN', 'Mumbai, IN', 'Tracing...', 'Locating...'];
  const tools = ['Nmap', 'Traceroute', 'Wireshark', 'Netstat'];

  ipEl.textContent = genFakeIP();

  let pctVal = 0;
  let locIdx = 0;
  const prankInterval = setInterval(() => {
    pctVal = Math.min(pctVal + Math.random() * 8, 87);
    progress.style.width = pctVal + '%';
    pct.textContent = Math.floor(pctVal);
    locIdx = (locIdx + 1) % locations.length;
    locEl.textContent = locations[locIdx];
    ipEl.textContent = genFakeIP();
  }, 300);

  dismissBtn.addEventListener('click', () => {
    clearInterval(prankInterval);
    overlay.style.animation = 'none';
    overlay.style.opacity = '0';
    overlay.style.transition = 'opacity 0.5s';
    setTimeout(() => overlay.style.display = 'none', 500);
  });
})();

// ========== NAVBAR SCROLL ==========
window.addEventListener('scroll', () => {
  const nav = document.getElementById('mainNav');
  if (window.scrollY > 60) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
});

// ========== TYPEWRITER EFFECT ==========
(function initTypewriter() {
  const el = document.getElementById('typewriter');
  const phrases = [
    'whoami --ethical-hacker',
    'nmap -sV target.com',
    'msfconsole -q',
    'python3 exploit.py',
    'aircrack-ng capture.cap',
    'sqlmap -u "target/login"',
    'john --wordlist=rockyou.txt hash',
    'volatility -f memory.dmp imageinfo',
  ];
  let phraseIdx = 0, charIdx = 0, deleting = false;

  function type() {
    const current = phrases[phraseIdx];
    if (!deleting) {
      el.textContent = current.substring(0, charIdx + 1);
      charIdx++;
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(type, 2000);
        return;
      }
    } else {
      el.textContent = current.substring(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
      }
    }
    setTimeout(type, deleting ? 50 : 80);
  }
  type();
})();

// ========== HERO PARTICLES ==========
(function initParticles() {
  const container = document.getElementById('hero-particles');
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.classList.add('particle');
    p.style.left = Math.random() * 100 + '%';
    p.style.width = p.style.height = (Math.random() * 3 + 1) + 'px';
    p.style.animationDuration = (Math.random() * 15 + 8) + 's';
    p.style.animationDelay = (Math.random() * 10) + 's';
    p.style.background = Math.random() > 0.5 ? 'var(--red)' : 'var(--blue)';
    container.appendChild(p);
  }
})();

// ========== STAT COUNTER ==========
function animateCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    let current = 0;
    const step = target / 60;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = Math.floor(current);
      if (current >= target) clearInterval(timer);
    }, 25);
  });
}

// ========== SKILL BARS ANIMATION ==========
function animateSkillBars() {
  document.querySelectorAll('.skill-bar').forEach(bar => {
    const width = bar.dataset.width;
    setTimeout(() => bar.style.width = width + '%', 200);
  });
}

// ========== SCROLL REVEAL ==========
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

// Animate on scroll
const scrollObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      if (entry.target.id === 'home') animateCounters();
      if (entry.target.classList.contains('skills-section')) animateSkillBars();
    }
  });
}, { threshold: 0.2 });

document.addEventListener('DOMContentLoaded', () => {
  // Add reveal class to sections
  document.querySelectorAll('.skill-card, .cert-card, .project-card, .about-card-3d, .about-content').forEach(el => {
    el.classList.add('reveal');
    revealObserver.observe(el);
  });

  scrollObserver.observe(document.getElementById('home'));
  document.querySelectorAll('.skills-section').forEach(el => scrollObserver.observe(el));

  // Run skill bars on page if already visible
  setTimeout(animateSkillBars, 1000);
  animateCounters();
});

// ========== SKILL CARD GLOW ON MOUSE MOVE ==========
document.querySelectorAll('.skill-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty('--mx', x + '%');
    card.style.setProperty('--my', y + '%');
  });
});

// ========== CONTACT FORM ==========
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const btn = this.querySelector('button[type=submit]');
  const orig = btn.innerHTML;
  btn.innerHTML = '<i class="fas fa-check me-2"></i>MESSAGE TRANSMITTED!';
  btn.style.background = '#00aa44';
  setTimeout(() => {
    btn.innerHTML = orig;
    btn.style.background = '';
    this.reset();
  }, 3000);
});

// ========== AI CHATBOT ==========
(function initChatbot() {
  const fab = document.getElementById('chatbot-fab');
  const win = document.getElementById('chatbot-window');
  const closeBtn = document.getElementById('chatbot-close');
  const input = document.getElementById('chatbot-input');
  const sendBtn = document.getElementById('chatbot-send');
  const messages = document.getElementById('chatbot-messages');

  fab.addEventListener('click', () => win.classList.toggle('open'));
  closeBtn.addEventListener('click', () => win.classList.remove('open'));

  // Knowledge base for AI responses
  const kb = {
    'kali': '🐉 Kali Linux is a Debian-based distro pre-loaded with 600+ security tools. Key tools: Metasploit (exploitation), Nmap (scanning), Burp Suite (web testing), Aircrack-ng (wireless), Wireshark (packet analysis).',
    'nmap': '🔍 Nmap is a network scanner. Common flags: `-sV` (version detection), `-O` (OS detection), `-A` (aggressive), `-p-` (all ports), `--script vuln` (vuln scan). Example: `nmap -sV -O 192.168.1.0/24`',
    'metasploit': '💥 Metasploit Framework is the #1 exploitation toolkit. Workflow: `msfconsole → search exploit → use → set RHOSTS → exploit`. Has 2000+ modules including exploits, payloads, and post-exploitation.',
    'burp': '🕷️ Burp Suite intercepts HTTP/S traffic for web app testing. Key features: Proxy, Scanner, Repeater, Intruder. Essential for finding XSS, SQLi, IDOR, CSRF vulnerabilities.',
    'sqlmap': '💉 SQLMap automates SQL injection detection. Usage: `sqlmap -u "http://target/page?id=1" --dbs --dump`. Supports MySQL, PostgreSQL, MSSQL, Oracle, and more.',
    'ceh': '🎓 CEH (Certified Ethical Hacker) by EC-Council covers 20 modules: Footprinting, Scanning, Enumeration, Vulnerability Analysis, System Hacking, Malware Threats, Sniffing, SE, DoS, Session Hijacking, Evading IDS/Firewalls, Hacking Web/Mobile, IoT, Cloud Computing.',
    'vapt': '🔎 VAPT = Vulnerability Assessment + Penetration Testing. VA identifies weaknesses, PT exploits them to confirm risk. Steps: Scoping → Recon → Scanning → Exploitation → Post-Exploit → Reporting.',
    'wapt': '🌐 WAPT (Web App Pen Testing) follows OWASP methodology. Tests for: Injection flaws, Broken Auth, Sensitive Data Exposure, XML External Entities, Broken Access Control, Security Misconfigs, XSS, Insecure Deserialization, Vulnerable Components, Logging failures.',
    'soc': '🛡️ SOC (Security Operations Center) is the nerve center of cyber defense. Roles: L1 (alert triage), L2 (incident analysis), L3 (threat hunting). Tools: SIEM (Splunk/QRadar), IDS/IPS, EDR, Threat Intel platforms.',
    'chfi': '🔬 CHFI (Computer Hacking Forensics Investigator) by EC-Council. Covers: Digital evidence acquisition, disk & file system forensics, OS forensics, memory analysis, network forensics, email/web forensics, malware forensics. Tools: Autopsy, FTK, Volatility, EnCase.',
    'ccna': '📡 CCNA covers: OSI model, TCP/IP, VLANs, STP, OSPF, EIGRP, ACLs, NAT, VPN, Wireless, Network Security, Automation & Programmability. Key Cisco commands: `show ip route`, `show interfaces`, `ping`, `traceroute`.',
    'owasp': '📋 OWASP Top 10 (2021): 1.Broken Access Control 2.Cryptographic Failures 3.Injection 4.Insecure Design 5.Security Misconfiguration 6.Vulnerable Components 7.Auth Failures 8.Software Data Integrity Failures 9.Logging Failures 10.SSRF',
    'wireshark': '📡 Wireshark captures and analyzes network packets. Useful filters: `http`, `tcp.port==443`, `ip.addr==X.X.X.X`, `dns`, `ftp`. Look for credentials in cleartext, suspicious traffic patterns, and protocol anomalies.',
    'john': '🔓 John the Ripper cracks password hashes. Usage: `john --wordlist=rockyou.txt hash.txt`. Supports MD5, SHA1, NTLM, bcrypt and many more. Use with `hashcat` for GPU-accelerated cracking.',
    'aircrack': '📶 Aircrack-ng suite: `airmon-ng start wlan0` → `airodump-ng wlan0mon` → `airodump-ng -c [ch] --bssid [AP] -w capture wlan0mon` → `aircrack-ng -w wordlist capture.cap`',
    'volatility': '💾 Volatility analyzes memory dumps. Commands: `imageinfo`, `pslist`, `pstree`, `netscan`, `filescan`, `dumpfiles`, `malfind`. Usage: `volatility -f memory.dmp --profile=Win10x64 pslist`',
    'hello': '👋 Hey! I\'m SecBot, your AI cybersecurity assistant. I know about Kali Linux tools, CEH, CHFI, CCNA, VAPT, WAPT, SOC operations, and much more. What do you want to learn?',
    'hi': '🤖 Hello there! Ask me about any cybersecurity topic — Kali tools, OWASP, forensics, network security, certifications, or career advice. I\'m here to help!',
    'help': '🆘 I can help with:\n• Kali Linux tools (Nmap, Metasploit, Burp Suite, etc.)\n• Certifications (CEH, CHFI, CCNA, VAPT, WAPT)\n• SOC operations & incident response\n• Forensics & malware analysis\n• OWASP & web security\n• Career advice in cybersecurity\n\nJust ask me anything!',
    'career': '💼 Career path in Cybersecurity:\n1. Start: CompTIA Security+ / CCNA\n2. Intermediate: CEH, CHFI, eJPT\n3. Advanced: OSCP, CISSP, CISM\n4. Specializations: Red Team, Blue Team, Forensics, Cloud Security\n5. Practice: TryHackMe, HackTheBox, Vulnhub',
    'tools': '🛠️ Essential Kali Tools:\n• Recon: Nmap, Shodan, theHarvester, Maltego\n• Web: Burp Suite, SQLMap, Nikto, Dirb\n• Exploit: Metasploit, BeEF, Armitage\n• Password: Hashcat, John, Hydra, Medusa\n• Wireless: Aircrack-ng, Kismet, Wifite\n• Forensics: Autopsy, Volatility, Binwalk',
    'xss': '⚡ XSS (Cross-Site Scripting) injects malicious scripts into web pages. Types: Reflected (non-persistent), Stored (persistent), DOM-based. Test with: `<script>alert(1)</script>`, `"><img src=x onerror=alert(1)>`. Prevention: Output encoding, CSP headers.',
    'sql': '💉 SQL Injection exploits unsanitized SQL queries. Types: In-band (error/union-based), Blind (boolean/time-based), Out-of-band. Manual test: `\' OR 1=1--`, `\' UNION SELECT null,user(),null--`. Use SQLMap to automate.',
    'default': null
  };

  function getBotResponse(userMsg) {
    const msg = userMsg.toLowerCase();
    for (const [key, val] of Object.entries(kb)) {
      if (key !== 'default' && msg.includes(key)) return val;
    }
    // Fallback smart responses
    if (msg.includes('pentest') || msg.includes('penetration')) return kb['vapt'];
    if (msg.includes('web') || msg.includes('http')) return kb['wapt'];
    if (msg.includes('network') || msg.includes('cisco')) return kb['ccna'];
    if (msg.includes('forensic') || msg.includes('memory')) return kb['volatility'];
    if (msg.includes('scan') || msg.includes('port')) return kb['nmap'];
    if (msg.includes('exploit') || msg.includes('payload')) return kb['metasploit'];
    if (msg.includes('wifi') || msg.includes('wireless')) return kb['aircrack'];
    if (msg.includes('password') || msg.includes('hash') || msg.includes('crack')) return kb['john'];
    if (msg.includes('monitor') || msg.includes('alert') || msg.includes('siem')) return kb['soc'];

    return `🤖 Interesting question! As a cybersecurity AI, I can tell you that "${userMsg}" is a topic worth exploring. Try asking me about specific tools (Nmap, Metasploit, Burp Suite), certifications (CEH, CHFI, CCNA), or techniques (VAPT, WAPT, SQLi, XSS). I'm here to help you level up!`;
  }

  function addMsg(text, role) {
    const div = document.createElement('div');
    div.classList.add('chat-msg', role);
    const bubble = document.createElement('div');
    bubble.classList.add('msg-bubble');
    bubble.innerHTML = text.replace(/\n/g, '<br>');
    div.appendChild(bubble);
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
    return div;
  }

  function sendMessage() {
    const text = input.value.trim();
    if (!text) return;
    addMsg(text, 'user');
    input.value = '';

    // Typing indicator
    const typingDiv = addMsg('', 'bot');
    typingDiv.classList.add('msg-typing');

    setTimeout(() => {
      typingDiv.remove();
      const response = getBotResponse(text);
      addMsg(response, 'bot');
    }, 800 + Math.random() * 600);
  }

  sendBtn.addEventListener('click', sendMessage);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') sendMessage();
  });
})();

// ========== SMOOTH NAV SCROLL ==========
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const href = a.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // Close mobile nav
      const collapse = document.getElementById('navbarNav');
      if (collapse.classList.contains('show')) {
        bootstrap.Collapse.getInstance(collapse)?.hide();
      }
    }
  });
});

// ========== KONAMI CODE EASTER EGG ==========
(function initKonami() {
  const code = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
  let idx = 0;
  const egg = document.getElementById('easter-egg');
  const closeBtn = document.getElementById('close-easter');

  document.addEventListener('keydown', (e) => {
    if (e.key === code[idx]) {
      idx++;
      if (idx === code.length) {
        egg.classList.add('show');
        idx = 0;
      }
    } else {
      idx = 0;
    }
  });
  closeBtn.addEventListener('click', () => egg.classList.remove('show'));
})();

// ========== PRANK: FAKE BROWSER NOTIFICATION ==========
setTimeout(() => {
  if (Notification && Notification.permission === 'default') {
    Notification.requestPermission().then(perm => {
      if (perm === 'granted') {
        new Notification('🔴 SECURITY ALERT', {
          body: 'Your system has been scanned. Just kidding! Welcome to the portfolio 😄',
          icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">🛡️</text></svg>'
        });
      }
    });
  }
}, 5000);

// ========== PRANK: SECRET TERMINAL (press ` backtick) ==========
(function initSecretTerminal() {
  let terminalEl = null;
  const prankOutputs = [
    'root@secpro:~$ sudo rm -rf /',
    'Permission denied... just kidding! 😄',
    'root@secpro:~$ cat /etc/shadow',
    'Hahaha! Nice try. This is a portfolio. 😏',
    'root@secpro:~$ nmap ' + genFakeIP(),
    'Starting Nmap 7.94... Host seems up. 42 open ports found.',
    'root@secpro:~$ hack the planet',
    'Hackers! United! (← Watch the 1995 movie) 🎬',
    'root@secpro:~$ whoami',
    'root (of course 😎)',
    'root@secpro:~$ exit',
    'Session terminated. Stay ethical! ✊',
  ];
  let lineIdx = 0;

  document.addEventListener('keydown', (e) => {
    if (e.key === '`') {
      if (!terminalEl) {
        terminalEl = document.createElement('div');
        terminalEl.style.cssText = `
          position: fixed; bottom: 0; left: 0; right: 0;
          background: rgba(3,6,8,0.98);
          border-top: 2px solid var(--red);
          font-family: 'Share Tech Mono', monospace;
          font-size: 13px;
          color: #00ff88;
          padding: 16px 20px;
          z-index: 99997;
          min-height: 120px;
          max-height: 200px;
          overflow-y: auto;
          box-shadow: 0 -10px 40px rgba(255,0,51,0.2);
        `;
        document.body.appendChild(terminalEl);
        const title = document.createElement('p');
        title.style.cssText = 'color: #ff0033; letter-spacing: 2px; margin-bottom: 8px;';
        title.textContent = '[ SECBOT TERMINAL — Press ` to toggle | Type anything and press Enter ]';
        terminalEl.appendChild(title);
      }
      terminalEl.style.display = terminalEl.style.display === 'none' ? 'block' : 'none';
    }
    if (terminalEl && terminalEl.style.display !== 'none' && e.key === 'Enter') {
      const line = document.createElement('p');
      line.textContent = prankOutputs[lineIdx % prankOutputs.length];
      line.style.margin = '4px 0';
      if (lineIdx % 2 === 0) line.style.color = '#00aaff';
      terminalEl.appendChild(line);
      lineIdx++;
      terminalEl.scrollTop = terminalEl.scrollHeight;
    }
  });
})();

// ========== PRANK: RIGHT CLICK "HACKED" ==========
document.addEventListener('contextmenu', (e) => {
  e.preventDefault();
  const toast = document.createElement('div');
  toast.textContent = '🔒 Right-click disabled by SecBot. Trying to inspect? 😏';
  toast.style.cssText = `
    position: fixed; top: 80px; right: 20px;
    background: rgba(255,0,51,0.95);
    color: #fff;
    font-family: 'Share Tech Mono', monospace;
    font-size: 0.8rem;
    padding: 12px 20px;
    z-index: 99999;
    border-left: 3px solid #fff;
    animation: chatbot-open 0.3s ease;
    box-shadow: 0 0 20px rgba(255,0,51,0.5);
    max-width: 300px;
  `;
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.5s';
    setTimeout(() => toast.remove(), 500);
  }, 2500);
});

// ========== 3D CARD TILT ==========
document.querySelectorAll('[data-tilt]').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const midX = rect.width / 2;
    const midY = rect.height / 2;
    const rotateX = ((y - midY) / midY) * -8;
    const rotateY = ((x - midX) / midX) * 8;
    card.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ========== ACTIVE NAV LINK ON SCROLL ==========
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.cyber-link');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
  });
  navLinks.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === '#' + current) {
      link.style.color = 'var(--red)';
    }
  });
});

// ========== GLITCH ON LOGO ==========
(function initLogoGlitch() {
  const logos = document.querySelectorAll('.cyber-logo');
  logos.forEach(logo => {
    setInterval(() => {
      logo.style.textShadow = `${Math.random()*6-3}px 0 var(--red), ${Math.random()*6-3}px 0 var(--blue)`;
      setTimeout(() => logo.style.textShadow = '', 100);
    }, 3000 + Math.random() * 4000);
  });
})();

console.log(`
%c
  ██████ ██    ██ ██████  ███████ ██████  
 ██       ██  ██  ██   ██ ██      ██   ██ 
 ██        ████   ██████  █████   ██████  
 ██         ██    ██   ██ ██      ██   ██ 
  ██████    ██    ██████  ███████ ██   ██ 
                                          
 SEC PRO PORTFOLIO — Ethical Hacker Mode
 ------------------------------------------
 Curious about the code? 
 Try: Konami Code (↑↑↓↓←→←→BA) for a secret!
 Press backtick \` to open the terminal!
`,
'color: #ff0033; font-family: monospace; font-size: 11px;'
);
