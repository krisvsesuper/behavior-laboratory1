
(() => {
  const activateWithKeyboard = (element, selector) => {
    element.addEventListener('click', () => {
      const active = element.classList.toggle('is-active');
      if (selector === 'advantage') element.setAttribute('aria-expanded', String(active));
      if (selector === 'audience') element.setAttribute('aria-pressed', String(active));
    });
    element.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        element.click();
      }
    });
  };

  document.querySelectorAll('.advantage-card').forEach((card) => activateWithKeyboard(card, 'advantage'));
  document.querySelectorAll('.audience-card').forEach((card) => activateWithKeyboard(card, 'audience'));

  // Reveal sections and each course card when they enter the viewport.
  const revealItems = document.querySelectorAll('main .section, .course');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item, index) => {
      if (item.classList.contains('section')) item.classList.add('reveal');
      if (item.classList.contains('course')) item.style.transitionDelay = `${(index % 6) * 90}ms`;
      observer.observe(item);
    });
  }

  // Keep the FAQ tidy: only one answer open at a time.
  document.querySelectorAll('.faq-list details').forEach((item) => {
    item.addEventListener('toggle', () => {
      if (item.open) {
        document.querySelectorAll('.faq-list details').forEach((other) => {
          if (other !== item) other.open = false;
        });
      }
    });
  });

  // Client-side demo confirmation; connect a CRM/backend for real delivery.
  const form = document.querySelector('.request-form');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const button = form.querySelector('button');
      button.textContent = 'Спасибо! Заявка заполнена ✓';
      button.disabled = true;
    });
  }
})();
