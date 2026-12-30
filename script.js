const menuBtn  = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

function closeMenu() {
  navLinks.classList.remove('active');
  menuBtn.setAttribute('aria-expanded', 'false');
}

menuBtn.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('active');
  menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
});

/* Close menu when a nav link is tapped */
document.querySelectorAll('.nav-links a').forEach(link => link.addEventListener('click', closeMenu));

/* Close menu when clicking outside the nav */
document.addEventListener('click', (e) => {
  if (!menuBtn.contains(e.target) && !navLinks.contains(e.target)) closeMenu();
});

/* Scroll progress bar */
const progress = document.getElementById('progress');
window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
}, { passive: true });

/* Fade cards in as they appear */
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.skill-card, .timeline-item, .project-card, .cert-feature, .cert-group, .about-box, .contact-card')
    .forEach(el => { el.classList.add('reveal'); observer.observe(el); });
}

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Rotating role line */
const typed = document.getElementById('typed');
if (typed && !reduceMotion) {
  const roles = ['Data Analyst', 'Machine Learning Builder', 'Computer Vision Developer', 'Generative AI Enthusiast'];
  let role = 0, length = roles[0].length, deleting = true;
  (function tick() {
    length += deleting ? -1 : 1;
    typed.textContent = roles[role].slice(0, length);
    let delay = deleting ? 40 : 80;
    if (deleting && length === 0) { deleting = false; role = (role + 1) % roles.length; }
    else if (!deleting && length === roles[role].length) { deleting = true; delay = 1800; }
    setTimeout(tick, delay);
  })();
}

/* Spotlight follows the pointer */
document.querySelectorAll('.skill-card').forEach(card => {
  card.addEventListener('pointermove', e => {
    const box = card.getBoundingClientRect();
    card.style.setProperty('--x', `${e.clientX - box.left}px`);
    card.style.setProperty('--y', `${e.clientY - box.top}px`);
  });
  card.addEventListener('pointerleave', () => {
    card.style.removeProperty('--x');
    card.style.removeProperty('--y');
  });
});

/* Highlight the current section and show the top button */
const toTop = document.getElementById('toTop');
const sections = document.querySelectorAll('main section[id]');
function onScroll() {
  let current = '';
  sections.forEach(s => { if (s.getBoundingClientRect().top <= 140) current = s.id; });
  document.querySelectorAll('.nav-links a').forEach(a =>
    a.classList.toggle('current', a.getAttribute('href') === `#${current}`));
  toTop.classList.toggle('show', window.scrollY > 600);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
