import { injectCSS } from '../../utils/cssLoader.js';

injectCSS('src/components/Testimonials/Testimonials.css', 'Testimonials');

export function Testimonials(data) {
  const cards = data.items.map(item => `
    <article class="testimonial-card">
      <div class="testimonial-quote" aria-hidden="true">&#8220;</div>
      <h3 class="testimonial-headline">${item.headline}</h3>
      <p class="testimonial-text">${item.text}</p>
      <div class="testimonial-author-name">${item.author}</div>
      <div class="testimonial-author-role">${item.role}</div>
    </article>`).join('');

  return `
    <section class="testimonials">
      <div class="container">
        <header class="section-header center">
          <h2 class="section-title">${data.title}</h2>
          <p class="section-subtitle">${data.subtitle}</p>
        </header>
        <div class="testimonials-grid">${cards}</div>
      </div>
    </section>`;
}
