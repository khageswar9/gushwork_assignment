import { injectCSS } from '../../utils/cssLoader.js';

injectCSS('src/components/ApplicationsCarousel/ApplicationsCarousel.css', 'ApplicationsCarousel');

export function ApplicationsCarousel(data) {
  const cards = data.items.map((item, i) => `
    <article class="app-card" data-app-index="${i}" tabindex="0" role="button" aria-label="View zoom preview: ${item.title}">
      <div class="app-card-img-wrap">
        <img src="${item.img}" alt="${item.title}" loading="lazy" />
      </div>
      <div class="app-card-overlay">
        <div class="app-card-title">${item.title}</div>
        <div class="app-card-desc">${item.desc}</div>
      </div>
    </article>`).join('');

  return `
    <section class="applications">
      <div class="container">
        <div class="applications-header">
          <header class="section-header left">
            <h2 class="section-title">${data.title}</h2>
            <p class="section-subtitle">${data.subtitle}</p>
          </header>
          <div class="apps-nav-btns">
            <button class="apps-nav-btn" id="appsPrev" aria-label="Previous">&#8592;</button>
            <button class="apps-nav-btn" id="appsNext" aria-label="Next">&#8594;</button>
          </div>
        </div>
        <div class="carousel-wrapper" role="region" aria-label="Applications carousel">
          <div class="carousel-track" id="appsTrack">${cards}</div>
        </div>
      </div>
    </section>

    <div class="hover-zoom-float" id="hoverZoomFloat" aria-hidden="true">
      <img id="hoverZoomImg" src="" alt="" />
      <div class="hover-zoom-float-label" id="hoverZoomLabel"></div>
    </div>

    <div class="zoom-backdrop" id="zoomBackdrop" aria-hidden="true"></div>
    <div class="zoom-modal" id="zoomModal" role="dialog" aria-modal="true" aria-label="Image zoom preview" aria-hidden="true">
      <button class="zoom-modal-close" id="zoomModalClose" aria-label="Close preview">&#10005;</button>
      <img class="zoom-modal-img" id="zoomModalImg" src="" alt="" />
      <div class="zoom-modal-info" id="zoomModalInfo"></div>
    </div>`;
}

export function initApplicationsCarousel(items) {
  _initSlider(items.length);
  _initCardsZoom(items);
}

function _initSlider(total) {
  const track   = document.getElementById('appsTrack');
  const prevBtn = document.getElementById('appsPrev');
  const nextBtn = document.getElementById('appsNext');
  if (!track) return;

  let pos = 0;

  const cardW   = () => { const c = track.querySelector('.app-card'); return c ? c.offsetWidth + 20 : 260; };
  const visible = () => Math.max(1, Math.floor(track.parentElement.offsetWidth / cardW()));
  const maxPos  = () => Math.max(0, total - visible());

  function update() {
    pos = Math.max(0, Math.min(pos, maxPos()));
    track.style.transform = `translateX(-${pos * cardW()}px)`;
    prevBtn.disabled      = pos === 0;
    nextBtn.disabled      = pos >= maxPos();
  }

  prevBtn.addEventListener('click', () => { pos--; update(); });
  nextBtn.addEventListener('click', () => { pos++; update(); });
  window.addEventListener('resize', update, { passive: true });
  update();
}

function _initCardsZoom(items) {
  const float      = document.getElementById('hoverZoomFloat');
  const floatImg   = document.getElementById('hoverZoomImg');
  const floatLabel = document.getElementById('hoverZoomLabel');
  const backdrop   = document.getElementById('zoomBackdrop');
  const modal      = document.getElementById('zoomModal');
  const modalImg   = document.getElementById('zoomModalImg');
  const modalInfo  = document.getElementById('zoomModalInfo');
  const closeBtn   = document.getElementById('zoomModalClose');
  if (!float || !modal) return;

  const FW = 260, FH = 230, OFF = 20;

  const openModal = item => {
    modalImg.src        = item.img;
    modalImg.alt        = item.title;
    modalInfo.innerHTML = item.title;
    backdrop.classList.add('is-open');
    modal.classList.add('is-open');
    modal.removeAttribute('aria-hidden');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    backdrop.classList.remove('is-open');
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.app-card').forEach(card => {
    const item = items[+card.dataset.appIndex];
    if (!item) return;

    card.addEventListener('mouseenter', () => {
      floatImg.src           = item.img;
      floatLabel.textContent = item.title;
      float.classList.add('is-visible');
    });
    card.addEventListener('mousemove', e => {
      let x = e.clientX + OFF;
      let y = e.clientY - FH / 2;
      if (x + FW > window.innerWidth)  x = e.clientX - FW - OFF;
      if (y < 8)                        y = 8;
      if (y + FH > window.innerHeight)  y = window.innerHeight - FH - 8;
      float.style.left = `${x}px`;
      float.style.top  = `${y}px`;
    });
    card.addEventListener('mouseleave', () => float.classList.remove('is-visible'));
    card.addEventListener('click', () => openModal(item));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(item); }
    });
  });

  closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', closeModal);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
}
