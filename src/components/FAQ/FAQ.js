import { injectCSS } from '../../utils/cssLoader.js';

injectCSS('src/components/FAQ/FAQ.css', 'FAQ');

export function FAQ(data) {
  const items = data.items.map((item, i) => `
    <div class="faq-item" data-faq="${i}">
      <button class="faq-question" aria-expanded="false" aria-controls="faq-ans-${i}" id="faq-q-${i}">
        <span>${item.q}</span>
        <span class="faq-icon" aria-hidden="true">+</span>
      </button>
      <div class="faq-answer" id="faq-ans-${i}" role="region" aria-labelledby="faq-q-${i}">
        <p>${item.a}</p>
      </div>
    </div>`).join('');

  const { emailCta: cta } = data;
  return `
    <section class="faq">
      <div class="container">
        <h2 class="section-title"><span class="hl">Frequently</span> Asked Questions</h2>
        <div class="faq-list">${items}</div>
        <div class="email-cta">
          <div class="email-cta-text">
            <h3>${cta.title}</h3>
            <p>${cta.subtitle}</p>
          </div>
          <div class="email-cta-form">
            <label for="catalogueEmail" class="sr-only">Email address</label>
            <input type="email" id="catalogueEmail" class="email-input" placeholder="${cta.placeholder}" autocomplete="email" />
            <button class="btn btn-primary">${cta.btnLabel}</button>
          </div>
        </div>
      </div>
    </section>`;
}

export function initFAQ() {
  document.querySelectorAll('.faq-item').forEach(item => {
    item.querySelector('.faq-question').addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');
      document.querySelectorAll('.faq-item').forEach(el => {
        el.classList.remove('is-open');
        el.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('is-open');
        item.querySelector('.faq-question').setAttribute('aria-expanded', 'true');
      }
    });
  });
}
