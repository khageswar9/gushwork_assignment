import { injectCSS } from '../../utils/cssLoader.js';
import { Logo } from '../Logo/Logo.js';

injectCSS('src/components/Header/Header.css', 'Header');

export function Header({ company, nav }) {
  const logo = Logo(company);

  const stickyLinks = nav.links
    .map(l => `<a href="${l.href}" class="nav-link">${l.label}</a>`)
    .join('');

  const desktopLinks = nav.links
    .map(l => `<a href="${l.href}" class="nav-link">${l.label}</a>`)
    .join('');

  const dropdownItems = nav.dropdown.items
    .map(i => `<a href="${i.href}" class="dropdown-item" role="menuitem">${i.label}</a>`)
    .join('');

  const mobileLinks = nav.mobile
    .map(l => `<a href="${l.href}" class="mobile-nav-link">${l.label}</a>`)
    .join('');

  return `
    <div id="sticky-header" class="sticky-header" role="banner" aria-hidden="true">
      <div class="container">
        <div class="header-inner">
          ${logo}
          <nav class="nav-links" aria-label="Sticky navigation">
            ${stickyLinks}
            <button class="btn btn-primary" data-open-contact aria-haspopup="dialog">${nav.cta.label}</button>
          </nav>
        </div>
      </div>
    </div>

    <header id="main-header" class="main-header">
      <div class="container">
        <div class="header-inner">
          ${logo}
          <nav class="nav-links" aria-label="Main navigation">
            ${desktopLinks}
            <div class="nav-dropdown">
              <button class="nav-link nav-dropdown-trigger" aria-haspopup="true" aria-expanded="false">
                ${nav.dropdown.label} <span class="nav-arrow" aria-hidden="true">&#9662;</span>
              </button>
              <div class="dropdown-menu" role="menu">${dropdownItems}</div>
            </div>
            <button class="btn btn-primary" data-open-contact aria-haspopup="dialog">${nav.cta.label}</button>
          </nav>
          <button class="hamburger" id="hamburgerBtn"
            aria-label="Open navigation menu"
            aria-expanded="false"
            aria-controls="mobile-nav">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
      <nav class="mobile-nav" id="mobile-nav" aria-label="Mobile navigation" aria-hidden="true">
        ${mobileLinks}
        <button class="btn btn-primary mobile-nav-cta" data-open-contact aria-haspopup="dialog">${nav.cta.label}</button>
      </nav>
    </header>`;
}

export function initHeader() {
  _initStickyHeader();
  _initMobileMenu();
  _initDropdowns();
}

function _initStickyHeader() {
  const sticky = document.getElementById('sticky-header');
  let lastY = window.scrollY;

  window.addEventListener('scroll', () => {
    const y    = window.scrollY;
    const fold = window.innerHeight;
    if (y > fold && y > lastY) {
      sticky.classList.add('is-visible');
      sticky.removeAttribute('aria-hidden');
    } else if (y <= lastY) {
      sticky.classList.remove('is-visible');
      sticky.setAttribute('aria-hidden', 'true');
    }
    lastY = y;
  }, { passive: true });
}

function _initMobileMenu() {
  const btn = document.getElementById('hamburgerBtn');
  const nav = document.getElementById('mobile-nav');
  if (!btn || !nav) return;

  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    btn.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
    nav.setAttribute('aria-hidden', String(!open));
  });

  nav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      nav.classList.remove('is-open');
      btn.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
      nav.setAttribute('aria-hidden', 'true');
    });
  });
}

function _initDropdowns() {
  document.addEventListener('click', e => {
    if (!e.target.closest('.nav-dropdown')) {
      document.querySelectorAll('.nav-dropdown-trigger')
        .forEach(b => b.setAttribute('aria-expanded', 'false'));
    }
  });

  document.querySelectorAll('.nav-dropdown-trigger').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      document.querySelectorAll('.nav-dropdown-trigger')
        .forEach(b => b.setAttribute('aria-expanded', 'false'));
      btn.setAttribute('aria-expanded', String(!expanded));
    });
  });
}
