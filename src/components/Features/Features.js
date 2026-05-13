import { injectCSS } from '../../utils/cssLoader.js';
import { ICONS } from '../../utils/icons.js';

injectCSS('src/components/Features/Features.css', 'Features');

export function Features(data) {
  const cards = data.items.map(item => `
    <article class="feature-card">
      <div class="feature-icon" aria-hidden="true">${ICONS[item.iconKey] || ICONS.gear}</div>
      <h3>${item.title}</h3>
      <p>${item.desc}</p>
    </article>`).join('');

  return `
    <section class="features">
      <div class="container">
        <header class="section-header left">
          <h2 class="section-title">${data.title}</h2>
          <p class="section-subtitle">${data.subtitle}</p>
        </header>
        <div class="features-grid">${cards}</div>
        <div class="features-cta">
          <a href="#contact" class="btn btn-primary">Request a Quote</a>
        </div>
      </div>
    </section>`;
}
