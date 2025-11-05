/* ===== Fade-in saat scroll ===== */
const fadeSections = document.querySelectorAll('.fade-section');

const inView = (el, offset = 120) => {
  const rect = el.getBoundingClientRect();
  return rect.top <= (window.innerHeight - offset);
};

const runReveal = () => {
  fadeSections.forEach(sec => {
    if (inView(sec)) sec.classList.add('visible');
  });
};

/* run on load + scroll + resize */
window.addEventListener('load', runReveal);
window.addEventListener('scroll', runReveal);
window.addEventListener('resize', runReveal);

/* ===== Nav toggle sederhana (untuk mobile) ===== */
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

navToggle && navToggle.addEventListener('click', () => {
  if (navLinks.style.display === 'flex') navLinks.style.display = 'none';
  else navLinks.style.display = 'flex';
});

/* ===== Smooth scroll untuk semua link navbar ===== */
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      // hitung offset supaya header fixed nggak nutupi (contoh: header height 70)
      const headerOffset = document.querySelector('.navbar').offsetHeight || 80;
      const elementPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - headerOffset - 10;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }

    // Tutup navbar kalau di mode mobile
    if (window.innerWidth <= 900 && navLinks.style.display === 'flex') {
      navLinks.style.display = 'none';
    }
  });
});

/* ===== Smooth scroll dari tombol explore ===== */
const exploreBtn = document.getElementById('explore-btn');
if (exploreBtn) {
  exploreBtn.addEventListener('click', () => {
    const g = document.getElementById('gallery');
    if (g) {
      const headerOffset = document.querySelector('.navbar').offsetHeight || 80;
      const elementPosition = g.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - headerOffset - 10;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  });
}

/* ===== scroll to top button ===== */
const scrollTopBtn = document.getElementById('scrollTopBtn');
window.addEventListener('scroll', () => {
  if (window.scrollY > 480) scrollTopBtn.style.display = 'block';
  else scrollTopBtn.style.display = 'none';
});
scrollTopBtn && scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ===== Respect prefers-reduced-motion ===== */
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
if (prefersReduced.matches) {
  // matikan animasi gerakan
  document.documentElement.style.setProperty('--reduce-motion', 'true');
  document.querySelectorAll('.hero-video').forEach(v => { v.style.transition = 'none'; v.style.opacity = '0.7'; });
  document.querySelectorAll('.fade-section').forEach(s => { s.style.transition = 'none'; s.classList.add('visible'); });
}
