/* ============================================================
   Farzan Khan — Portfolio JS
   ============================================================ */

// ---------- THEME TOGGLE ----------
const themeBtn = document.querySelector('.theme-toggle');
const root = document.body;

// load saved preference
if (localStorage.getItem('theme') === 'light') {
  root.classList.add('light');
  themeBtn.textContent = '☀';
}

themeBtn?.addEventListener('click', () => {
  root.classList.toggle('light');
  const isLight = root.classList.contains('light');
  themeBtn.textContent = isLight ? '☀' : '☽';
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
});


// ---------- REVEAL ON SCROLL ----------
const revealEls = document.querySelectorAll(
  '.hero__title, .hero__sub, .hero__cta, .hero__meta, .section-head, .project, .about__bio, .about__details, .step, .contact__inner'
);

revealEls.forEach(el => el.classList.add('reveal'));

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealEls.forEach(el => io.observe(el));


// ---------- SMOOTH SCROLL OFFSET (account for sticky nav) ----------
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (!target) return;
    e.preventDefault();
    const navHeight = document.querySelector('.nav')?.offsetHeight || 80;
    const top = target.getBoundingClientRect().top + window.pageYOffset - navHeight + 1;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});


// ---------- SUBTLE CURSOR PARALLAX ON HERO ----------
const hero = document.querySelector('.hero');
const heroTitle = document.querySelector('.hero__title');

if (hero && heroTitle && window.matchMedia('(pointer: fine)').matches) {
  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    heroTitle.style.transform = `translate(${x * 6}px, ${y * 4}px)`;
  });
  hero.addEventListener('mouseleave', () => {
    heroTitle.style.transform = 'translate(0, 0)';
  });
  heroTitle.style.transition = 'transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)';
}
