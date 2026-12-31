// مجمع الأمجاد الطبي — small helpers, no server needed.
document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu
  const menuBtn = document.querySelector('.menu-btn');
  const nav = document.querySelector('.nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => nav.classList.toggle('open'));
  }

  // Current year in the footer
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  // Reveal on scroll
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add('visible'));
  }

  // Count-up numbers
  document.querySelectorAll('[data-count]').forEach((el) => {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 60));
    const tick = () => {
      current = Math.min(target, current + step);
      el.textContent = current.toLocaleString('ar-SA') + suffix;
      if (current < target) requestAnimationFrame(tick);
    };
    tick();
  });

  // Doctors filter
  const filterButtons = document.querySelectorAll('.filters button');
  const doctors = document.querySelectorAll('[data-dept]');
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const dept = btn.dataset.filter;
      doctors.forEach((card) => {
        card.style.display = dept === 'all' || card.dataset.dept === dept ? '' : 'none';
      });
    });
  });

  // Contact form: presentation only, nothing is sent anywhere.
  const form = document.querySelector('#contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const msg = document.querySelector('.form-msg');
      msg.classList.add('show');
      form.reset();
      setTimeout(() => msg.classList.remove('show'), 6000);
    });
  }
});
