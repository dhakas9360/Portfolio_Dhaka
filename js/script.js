// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Nav scroll state
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    menuToggle.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// Active nav link on scroll
const sections = document.querySelectorAll('main section[id], .hero[id]');
const navAnchors = document.querySelectorAll('.nav-link');
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navAnchors.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });
sections.forEach(s => sectionObserver.observe(s));

// Reveal on scroll
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i % 6 * 60);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
revealEls.forEach(el => revealObserver.observe(el));

// Respect reduced-motion preference
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Animated stat counters
const countEls = document.querySelectorAll('[data-count]');
const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = parseInt(el.getAttribute('data-count'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    countObserver.unobserve(el);

    if (prefersReducedMotion) {
      el.textContent = target + suffix;
      return;
    }

    const duration = 1400;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
}, { threshold: 0.4 });
countEls.forEach(el => countObserver.observe(el));

// Ambient cursor glow
const cursorGlow = document.getElementById('cursorGlow');
if (cursorGlow && !prefersReducedMotion && window.matchMedia('(hover: hover)').matches) {
  window.addEventListener('mousemove', (e) => {
    cursorGlow.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
    cursorGlow.classList.add('active');
  }, { passive: true });
  document.addEventListener('mouseleave', () => cursorGlow.classList.remove('active'));
}

// 3D tilt on project cards
if (!prefersReducedMotion && window.matchMedia('(hover: hover)').matches) {
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(1200px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 10).toFixed(2)}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// Command palette
const cmdkOverlay = document.getElementById('cmdkOverlay');
const cmdkBackdrop = document.getElementById('cmdkBackdrop');
const cmdkInput = document.getElementById('cmdkInput');
const cmdkList = document.getElementById('cmdkList');
const cmdkTrigger = document.getElementById('cmdkTrigger');

const navIcon = '<svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="m12 4 1.41 1.41L7.83 11H20v2H7.83l5.58 5.59L12 20l-8-8 8-8Z" transform="rotate(90 12 12)"/></svg>';
const linkIcon = '<svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M14 3h7v7h-2V6.41l-9.29 9.3-1.42-1.42 9.3-9.29H14V3ZM5 5h6v2H7v10h10v-4h2v6H5V5Z"/></svg>';
const mailIcon = '<svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M1.5 4.5h21a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-21a1 1 0 0 1-1-1v-13a1 1 0 0 1 1-1Zm10.5 8.14L3.2 6.2v11.3h17.6V6.2L12 12.64Zm0-2.14 9.1-6H2.9l9.1 6Z"/></svg>';
const downloadIcon = '<svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M12 3v10.17l3.59-3.58L17 11l-5 5-5-5 1.41-1.41L12 13.17V3h0ZM5 19h14v2H5v-2Z"/></svg>';

const commands = [
  { label: 'Go to Home', hint: 'Section', icon: navIcon, action: () => scrollToSection('#home') },
  { label: 'Go to About', hint: 'Section', icon: navIcon, action: () => scrollToSection('#about') },
  { label: 'Go to Skills', hint: 'Section', icon: navIcon, action: () => scrollToSection('#skills') },
  { label: 'Go to Experience', hint: 'Section', icon: navIcon, action: () => scrollToSection('#experience') },
  { label: 'Go to Projects', hint: 'Section', icon: navIcon, action: () => scrollToSection('#projects') },
  { label: 'Go to Achievements', hint: 'Section', icon: navIcon, action: () => scrollToSection('#achievements') },
  { label: 'Go to Contact', hint: 'Section', icon: navIcon, action: () => scrollToSection('#contact') },
  { label: 'Open AutoAdvisor AI on GitHub', hint: 'Project', icon: linkIcon, action: () => openLink('https://github.com/dhakas9360/autoadvisor-ai') },
  { label: 'Open RoadsideGarage (live)', hint: 'Project', icon: linkIcon, action: () => openLink('https://roadsidegarage.onrender.com') },
  { label: 'Open Easy-Parking (live)', hint: 'Project', icon: linkIcon, action: () => openLink('https://eazyparking-v2.vercel.app/') },
  { label: 'Open GitHub profile', hint: 'Link', icon: linkIcon, action: () => openLink('https://github.com/dhakas9360') },
  { label: 'Open LinkedIn profile', hint: 'Link', icon: linkIcon, action: () => openLink('https://www.linkedin.com/in/ankit-dhaka-b0519a271/') },
  { label: 'Email Ankit', hint: 'dhakaankit357@gmail.com', icon: mailIcon, action: () => { window.location.href = 'mailto:dhakaankit357@gmail.com'; } },
  { label: 'Download Resume', hint: 'PDF', icon: downloadIcon, action: () => { window.location.href = 'assets/ANKIT_DHAKA__AI.pdf'; } },
];

function scrollToSection(hash) {
  const el = document.querySelector(hash);
  if (el) el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
}
function openLink(url) {
  window.open(url, '_blank', 'noopener');
}

let cmdkActiveIndex = 0;
let cmdkFiltered = commands;

function renderCmdkList() {
  if (cmdkFiltered.length === 0) {
    cmdkList.innerHTML = '<li class="cmdk-empty">No matches. Try a different search.</li>';
    return;
  }
  cmdkList.innerHTML = cmdkFiltered.map((cmd, i) => `
    <li class="cmdk-item${i === cmdkActiveIndex ? ' active' : ''}" data-index="${i}">
      <span class="cmdk-item-main">${cmd.icon}<span class="cmdk-item-label">${cmd.label}</span></span>
      <span class="cmdk-item-hint">${cmd.hint}</span>
    </li>
  `).join('');
}

function openCmdk() {
  cmdkOverlay.hidden = false;
  cmdkInput.value = '';
  cmdkFiltered = commands;
  cmdkActiveIndex = 0;
  renderCmdkList();
  setTimeout(() => cmdkInput.focus(), 10);
}
function closeCmdk() {
  cmdkOverlay.hidden = true;
  cmdkTrigger.focus();
}

cmdkTrigger.addEventListener('click', openCmdk);
cmdkBackdrop.addEventListener('click', closeCmdk);

document.addEventListener('keydown', (e) => {
  const isCmdk = (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k';
  if (isCmdk) {
    e.preventDefault();
    cmdkOverlay.hidden ? openCmdk() : closeCmdk();
    return;
  }
  if (cmdkOverlay.hidden) return;
  if (e.key === 'Escape') { closeCmdk(); return; }
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    cmdkActiveIndex = Math.min(cmdkActiveIndex + 1, cmdkFiltered.length - 1);
    renderCmdkList();
  }
  if (e.key === 'ArrowUp') {
    e.preventDefault();
    cmdkActiveIndex = Math.max(cmdkActiveIndex - 1, 0);
    renderCmdkList();
  }
  if (e.key === 'Enter') {
    e.preventDefault();
    const cmd = cmdkFiltered[cmdkActiveIndex];
    if (cmd) { closeCmdk(); cmd.action(); }
  }
});

cmdkInput.addEventListener('input', () => {
  const q = cmdkInput.value.trim().toLowerCase();
  cmdkFiltered = q ? commands.filter(c => c.label.toLowerCase().includes(q)) : commands;
  cmdkActiveIndex = 0;
  renderCmdkList();
});

cmdkList.addEventListener('click', (e) => {
  const item = e.target.closest('.cmdk-item');
  if (!item) return;
  const cmd = cmdkFiltered[parseInt(item.getAttribute('data-index'), 10)];
  if (cmd) { closeCmdk(); cmd.action(); }
});

// Hero role typing effect
const roles = [
  'Software Engineer',
  'Backend Developer',
  'AI / RAG Builder',
  'Competitive Programmer',
];
const roleTextEl = document.getElementById('roleText');
let roleIndex = 0, charIndex = 0, deleting = false;

function typeLoop() {
  const current = roles[roleIndex];
  if (!deleting) {
    charIndex++;
    roleTextEl.textContent = current.slice(0, charIndex);
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1400);
      return;
    }
  } else {
    charIndex--;
    roleTextEl.textContent = current.slice(0, charIndex);
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(typeLoop, deleting ? 40 : 75);
}
typeLoop();
