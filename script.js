// ===========================
// LOADER
// ===========================
window.addEventListener('load', () => {
  const fill   = document.getElementById('loaderFill');
  const loader = document.getElementById('loader');
  fill.style.width = '100%';
  setTimeout(() => { loader.classList.add('hidden'); }, 2000);
});

// ===========================
// NAVBAR scroll
// ===========================
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===========================
// BURGER MENU
// ===========================
const burger  = document.getElementById('burger');
const mobMenu = document.getElementById('mobMenu');
burger.addEventListener('click', () => mobMenu.classList.toggle('open'));
function closeMob() { mobMenu.classList.remove('open'); }

// ===========================
// HERO TITLE ANIMATE
// ===========================
window.addEventListener('load', () => {
  const lines = document.querySelectorAll('.hero-title .line');
  lines.forEach((line, i) => {
    line.style.opacity = '0';
    line.style.transform = 'translateY(20px)';
    line.style.transition = `opacity .6s ease ${i * .12}s, transform .6s ease ${i * .12}s`;
    setTimeout(() => {
      line.style.opacity = '1';
      line.style.transform = 'translateY(0)';
    }, 2200 + (i * 120));
  });
});

// ===========================
// REVEAL on scroll
// ===========================
const revealEls = document.querySelectorAll('.reveal');
const revObs = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      revObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
revealEls.forEach(el => revObs.observe(el));

// ===========================
// SMOOTH SCROLL
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 64, behavior: 'smooth' });
      closeMob();
    }
  });
});
