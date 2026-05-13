import { injectCSS } from '../../utils/cssLoader.js';
import { ICONS } from '../../utils/icons.js';

injectCSS('src/components/Process/Process.css', 'Process');

export function Process(data) {
  const tabs = data.tabs.map((tab, i) => {
    const connector = i > 0 ? '<span class="tab-connector" aria-hidden="true"></span>' : '';
    return `${connector}<button
      class="process-tab${i === 0 ? ' is-active' : ''}"
      data-tab="${tab.id}" aria-selected="${i === 0}" role="tab"
      aria-controls="panel-${tab.id}" id="tab-${tab.id}">${tab.label}</button>`;
  }).join('');

  const panels = data.tabs.map((tab, i) => `
    <div class="process-panel${i === 0 ? ' is-active' : ''}"
      id="panel-${tab.id}" role="tabpanel" aria-labelledby="tab-${tab.id}"${i !== 0 ? ' hidden' : ''}>
      <div class="process-panel-content">
        <h3>${tab.heading}</h3>
        <p>${tab.content}</p>
        <ul class="process-points">
          ${tab.points.map(p => `<li>${p}</li>`).join('')}
        </ul>
      </div>
      <div class="process-panel-image">
        <img src="${tab.img}" alt="${tab.heading}" loading="lazy" />
        <button class="process-img-arrow process-img-arrow-prev" aria-label="Previous step">${ICONS.chevLeft}</button>
        <button class="process-img-arrow process-img-arrow-next" aria-label="Next step">${ICONS.chevRight}</button>
      </div>
    </div>`).join('');

  return `
    <section class="process">
      <div class="container">
        <header class="section-header center">
          <h2 class="section-title">${data.title}</h2>
          <p class="section-subtitle">${data.subtitle}</p>
        </header>
        <div class="process-tabs" role="tablist" aria-label="Manufacturing process steps">${tabs}</div>
        <div>${panels}</div>
      </div>
    </section>`;
}

export function initProcess() {
  const tabs      = [...document.querySelectorAll('.process-tab')];
  const panels    = [...document.querySelectorAll('.process-panel')];
  let activeIdx   = 0;

  function activateTab(i) {
    activeIdx = Math.max(0, Math.min(i, tabs.length - 1));
    tabs.forEach((t, ti) => {
      t.classList.toggle('is-active', ti === activeIdx);
      t.setAttribute('aria-selected', ti === activeIdx ? 'true' : 'false');
    });
    panels.forEach((p, pi) => {
      const active = pi === activeIdx;
      p.classList.toggle('is-active', active);
      if (active) p.removeAttribute('hidden');
      else        p.setAttribute('hidden', '');
    });
  }

  tabs.forEach((tab, i) => tab.addEventListener('click', () => activateTab(i)));
  document.querySelectorAll('.process-img-arrow-prev').forEach(btn =>
    btn.addEventListener('click', e => { e.stopPropagation(); activateTab(activeIdx - 1); }));
  document.querySelectorAll('.process-img-arrow-next').forEach(btn =>
    btn.addEventListener('click', e => { e.stopPropagation(); activateTab(activeIdx + 1); }));
}
