/* ═══════════════════════════════════════════
   NAVALHA & CO. — script.js
═══════════════════════════════════════════ */

/* ── NAVBAR SHRINK ── */
window.addEventListener('scroll', () => {
  document.getElementById('mainNav')
    .classList.toggle('scrolled', window.scrollY > 60);
});

/* ── SCROLL REVEAL ── */
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      // pequeno delay escalonado para cards no mesmo grupo
      const delay = e.target.closest('.row')
        ? Array.from(e.target.closest('.row').children).indexOf(e.target) * 80
        : 0;
      setTimeout(() => e.target.classList.add('visible'), delay);
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => revealObserver.observe(el));

/* ── CONTADOR ANIMADO ── */
function animateCounter(el) {
  const target  = parseFloat(el.dataset.target);
  const isFloat = target % 1 !== 0;
  const duration = 2000;
  const step     = 16;
  const steps    = duration / step;
  const increment = target / steps;
  let current = 0;

  const interval = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(interval);
    }

    if (target >= 1000) {
      el.textContent = Math.floor(current).toLocaleString('pt-BR') + '+';
    } else if (isFloat) {
      el.textContent = current.toFixed(1);
    } else {
      el.textContent = Math.floor(current);
    }
  }, step);
}

const counterEls = document.querySelectorAll('.count-num');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      animateCounter(e.target);
      counterObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });

counterEls.forEach(el => counterObserver.observe(el));

/* ── SMOOTH SCROLL (âncoras navbar) ── */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 70;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });

    // Fecha menu mobile ao clicar
    const collapse = document.getElementById('navMenu');
    if (collapse.classList.contains('show')) {
      bootstrap.Collapse.getInstance(collapse)?.hide();
    }
  });
});
