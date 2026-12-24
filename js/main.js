// Page basics: year, navigation and reveal on scroll. Each feature has its own file.

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Nav background once the page has scrolled
const nav = document.getElementById('nav');
const updateNav = () => nav.classList.toggle('scrolled', scrollY > 20);
addEventListener('scroll', updateNav, { passive: true });
updateNav();

// Mobile menu
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
function setMenu(open) {
  menuToggle.classList.toggle('open', open);
  navLinks.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', open);
}
menuToggle.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
navLinks.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && navLinks.classList.contains('open')) { setMenu(false); menuToggle.focus(); }
});

// Highlight the section being read
const navAnchors = document.querySelectorAll('.nav-link');
const sectionObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) navAnchors.forEach(a => a.classList.toggle('active', a.hash === `#${entry.target.id}`));
}), { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('main section[id]').forEach(section => sectionObserver.observe(section));

// Reveal on scroll
const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  if (!entry.isIntersecting) return;
  entry.target.classList.add('visible');
  revealObserver.unobserve(entry.target);
}), { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));
