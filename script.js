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

  document.querySelectorAll('.skill-card, .timeline-item, .project-card, .cert-item, .about-box, .contact-card')
    .forEach(el => { el.classList.add('reveal'); observer.observe(el); });
}
