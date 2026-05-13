import { injectCSS } from '../../utils/cssLoader.js';
import { ICONS } from '../../utils/icons.js';

injectCSS('src/components/Resources/Resources.css', 'Resources');

export function Resources(data) {
  const rows = data.items.map(item => `
    <div class="resource-item">
      <span class="resource-name">${item.name}</span>
      <a href="#" class="resource-download" aria-label="Download ${item.name}">
        ${item.label} ${ICONS.download}
      </a>
    </div>`).join('');

  return `
    <section class="resources">
      <div class="container">
        <header class="section-header center">
          <h2 class="section-title">${data.title}</h2>
          <p class="section-subtitle">${data.subtitle}</p>
        </header>
        <div class="resources-card">${rows}</div>
      </div>
    </section>`;
}
