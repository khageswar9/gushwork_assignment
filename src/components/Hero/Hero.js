import { injectCSS } from '../../utils/cssLoader.js';
import { ICONS } from '../../utils/icons.js';

injectCSS('src/components/Hero/Hero.css', 'Hero');

export function Hero({ hero, certifications, breadcrumb }) {
  const thumbs = hero.images.map((src, i) => `
    <button class="thumb ${i === 0 ? 'is-active' : ''}" data-index="${i}" aria-label="View image ${i + 1}" role="listitem">
      <img src="${src}" alt="Product thumbnail ${i + 1}" loading="lazy" />
    </button>`).join('');

  const features = hero.features.map(f => `
    <li><span class="feature-check" aria-hidden="true">${ICONS.check}</span>${f}</li>`).join('');

  const certs = certifications.map(c => `
    <div class="cert-badge">${ICONS[c.key]} ${c.label}</div>`).join('');

  const chips = hero.priceChips.map(c => `
    <span class="price-chip price-chip--${c.type}">${c.text}</span>`).join('');

  const ctas = hero.ctas.map(c =>
    `<a href="${c.href}" class="btn ${c.variant}">${c.label}</a>`).join('');

  const crumbs = breadcrumb.map((item, i) =>
    i < breadcrumb.length - 1
      ? `<a href="#">${item}</a><span class="breadcrumb-sep" aria-hidden="true">&#8250;</span>`
      : `<span aria-current="page">${item}</span>`
  ).join('');

  return `
    <section class="hero">
      <div class="container hero-inner">
        <nav class="breadcrumb" aria-label="Breadcrumb">${crumbs}</nav>
        <div class="hero-grid">

          <div class="product-carousel">
            <div class="carousel-main-wrap" id="carouselMainWrap">
              <button class="carousel-arrow carousel-arrow-prev" id="carouselPrev" aria-label="Previous image">${ICONS.chevLeft}</button>
              <img class="carousel-main-img" id="carouselMainImg" src="${hero.images[0]}" alt="Premium HDPE Pipe – view 1" loading="eager" />
              <button class="carousel-arrow carousel-arrow-next" id="carouselNext" aria-label="Next image">${ICONS.chevRight}</button>
              <div class="zoom-lens" id="zoomLens" aria-hidden="true"></div>
            </div>
            <div class="zoom-result-panel" id="zoomResultPanel" aria-hidden="true">
              <div class="zoom-result-panel-inner" id="zoomResultInner"></div>
            </div>
            <div class="carousel-thumbs" id="carouselThumbs" role="list">${thumbs}</div>
          </div>

          <div class="product-info">
            <div class="cert-badges">${certs}</div>
            <h1 class="product-title">${hero.title}</h1>
            <ul class="product-features">${features}</ul>
            <div class="price-box">
              <div class="price-label">${hero.price.label}</div>
              <div class="price-value">${hero.price.value}</div>
              <div class="price-chips">${chips}</div>
            </div>
            <div class="hero-ctas">${ctas}</div>
          </div>

        </div>
      </div>
    </section>`;
}

export function initHero(images) {
  _initCarousel(images);
  _initZoom(images);
}

function _initCarousel(images) {
  const mainImg  = document.getElementById('carouselMainImg');
  const thumbsCt = document.getElementById('carouselThumbs');
  const prevBtn  = document.getElementById('carouselPrev');
  const nextBtn  = document.getElementById('carouselNext');
  if (!mainImg) return;

  let idx = 0;
  mainImg.style.transition = 'opacity .2s ease';

  function goTo(i) {
    idx = ((i % images.length) + images.length) % images.length;
    mainImg.style.opacity = '0';
    setTimeout(() => {
      mainImg.src = images[idx];
      mainImg.alt = `Premium HDPE Pipe – view ${idx + 1}`;
      mainImg.style.opacity = '1';
      const inner = document.getElementById('zoomResultInner');
      if (inner && inner.style.backgroundImage) {
        const r = document.getElementById('carouselMainWrap').getBoundingClientRect();
        inner.style.backgroundImage = `url(${images[idx]})`;
        inner.style.backgroundSize  = `${r.width * 3}px ${r.height * 3}px`;
      }
    }, 160);
    thumbsCt.querySelectorAll('.thumb').forEach((t, ti) =>
      t.classList.toggle('is-active', ti === idx));
  }

  prevBtn.addEventListener('click', () => goTo(idx - 1));
  nextBtn.addEventListener('click', () => goTo(idx + 1));
  thumbsCt.querySelectorAll('.thumb').forEach((thumb, i) =>
    thumb.addEventListener('click', () => goTo(i)));
  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft')  goTo(idx - 1);
    if (e.key === 'ArrowRight') goTo(idx + 1);
  });
}

function _initZoom(images) {
  if (window.innerWidth < 1024) return;

  const wrap        = document.getElementById('carouselMainWrap');
  const mainImg     = document.getElementById('carouselMainImg');
  const lens        = document.getElementById('zoomLens');
  const resultPanel = document.getElementById('zoomResultPanel');
  const resultInner = document.getElementById('zoomResultInner');
  if (!wrap || !lens || !resultPanel) return;

  const ZOOM = 3, LENS = 100;

  const position = () => {
    const r = wrap.getBoundingClientRect();
    resultPanel.style.cssText = `position:fixed; left:${r.right + 14}px; top:${r.top}px; width:280px; height:280px;`;
  };

  wrap.addEventListener('mouseenter', () => {
    position();
    const r = wrap.getBoundingClientRect();
    resultInner.style.backgroundImage = `url(${mainImg.src})`;
    resultInner.style.backgroundSize  = `${r.width * ZOOM}px ${r.height * ZOOM}px`;
    lens.style.display        = 'block';
    resultPanel.style.display = 'block';
  });
  wrap.addEventListener('mouseleave', () => {
    lens.style.display        = 'none';
    resultPanel.style.display = 'none';
  });
  wrap.addEventListener('mousemove', e => {
    const r  = wrap.getBoundingClientRect();
    const lx = Math.max(0, Math.min(e.clientX - r.left - LENS / 2, r.width  - LENS));
    const ly = Math.max(0, Math.min(e.clientY - r.top  - LENS / 2, r.height - LENS));
    lens.style.left = `${lx}px`;
    lens.style.top  = `${ly}px`;
    lens.style.width  = `${LENS}px`;
    lens.style.height = `${LENS}px`;
    resultInner.style.backgroundPosition = `${-lx * ZOOM}px ${-ly * ZOOM}px`;
  });
}
