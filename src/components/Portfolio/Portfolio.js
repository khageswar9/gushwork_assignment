import { injectCSS } from '../../utils/cssLoader.js';

injectCSS('src/components/Portfolio/Portfolio.css', 'Portfolio');

export function Portfolio(data) {
  const cards = data.items.map(item => `
    <article class="portfolio-card">
      <div class="portfolio-card-img">
        <img src="${item.img}" alt="${item.title}" loading="lazy" />
      </div>
      <div class="portfolio-card-body">
        <h3 class="portfolio-card-title">${item.title}</h3>
        <p class="portfolio-card-desc">${item.desc}</p>
        <a href="${item.href}" class="portfolio-card-link">Learn More &#8594;</a>
      </div>
    </article>`).join('');

  return `
    <section class="portfolio">
      <div class="container">
        <header class="section-header center">
          <h2 class="section-title">${data.title}</h2>
          <p class="section-subtitle">${data.subtitle}</p>
        </header>
        <div class="portfolio-grid">${cards}</div>
        <div class="expert-cta">
          <div class="expert-cta-text">
            <strong>Didn't find what you're looking for?</strong>
            <p>Try our experts for custom solutions and tailored guidance.</p>
          </div>
          <a href="#contact" class="btn btn-primary">Talk to an Expert</a>
        </div>
      </div>
    </section>`;
}
