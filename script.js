// Mobile layers-panel toggle
const toggle = document.querySelector('.nav-toggle');
const layers = document.querySelector('.layers');
if (toggle && layers) {
  toggle.addEventListener('click', () => {
    layers.classList.toggle('open');
  });
  document.querySelectorAll('.layers a').forEach(a => {
    a.addEventListener('click', () => layers.classList.remove('open'));
  });
}

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && revealEls.length) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('in'));
}

// Contact form (static demo — no backend)
const form = document.querySelector('#contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const original = btn.textContent;
    btn.textContent = 'Terkirim ✓';
    setTimeout(() => { btn.textContent = original; form.reset(); }, 2200);
  });
}