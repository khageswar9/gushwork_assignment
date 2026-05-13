import { injectCSS } from '../../utils/cssLoader.js';
import { ICONS } from '../../utils/icons.js';

injectCSS('src/components/TechSpecs/TechSpecs.css', 'TechSpecs');

export function TechSpecs(data) {
  const rows = data.rows.map(r => `<tr><td>${r.param}</td><td>${r.spec}</td></tr>`).join('');

  return `
    <section class="tech-specs" id="${data.id}">
      <div class="container">
        <header class="section-header left">
          <h2 class="section-title">${data.title}</h2>
          <p class="section-subtitle">${data.subtitle}</p>
        </header>
        <div class="specs-table-wrap">
          <table class="specs-table">
            <thead><tr><th scope="col">Parameter</th><th scope="col">Specification</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
        <div class="specs-download">
          <button class="specs-download-btn">${ICONS.download} Download Full Technical Datasheet</button>
        </div>
      </div>
    </section>`;
}
