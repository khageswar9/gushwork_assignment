import { injectCSS } from '../../utils/cssLoader.js';
import { ICONS } from '../../utils/icons.js';
import { Logo } from '../Logo/Logo.js';

injectCSS('src/components/Footer/Footer.css', 'Footer');

export function Footer({ footer, company }) {
  const aboutLinks  = footer.aboutLinks.map(l => `<a href="${l.href}">${l.label}</a>`).join('');
  const catLinks    = footer.categories.map(l => `<a href="${l.href}">${l.label}</a>`).join('');
  const prodLinks   = footer.products.map(l => `<a href="${l.href}">${l.label}</a>`).join('');
  const socials     = footer.socials.map(s =>
    `<a href="${s.href}" class="social-link" aria-label="${s.label}">${s.label}</a>`).join('');
  const address     = company.address.replace('\n', '<br>');

  return `
    <div class="footer-top">
      <div class="container">
        <div class="footer-brand-card">
          ${Logo(company)}
          <p class="footer-tagline">${footer.tagline}</p>
        </div>
        <div class="footer-links-grid">
          <div class="footer-col">
            <h4 class="footer-col-title">About Us</h4>
            <div class="footer-col-links">${aboutLinks}</div>
          </div>
          <div class="footer-col">
            <h4 class="footer-col-title">Categories</h4>
            <div class="footer-col-links">${catLinks}</div>
          </div>
          <div class="footer-col">
            <h4 class="footer-col-title">Products</h4>
            <div class="footer-col-links">${prodLinks}</div>
          </div>
          <div class="footer-col">
            <h4 class="footer-col-title">Contact</h4>
            <div class="footer-contact-list">
              <div class="footer-contact-item">${ICONS.pin}   <span>${address}</span></div>
              <div class="footer-contact-item">${ICONS.phone} <a href="tel:${company.phone.replace(/[\s-]/g, '')}">${company.phone}</a></div>
              <div class="footer-contact-item">${ICONS.mail}  <a href="mailto:${company.email}">${company.email}</a></div>
              <div class="footer-contact-item">${ICONS.headphone}<a href="mailto:${company.support}">${company.support}</a></div>
            </div>
            <div class="social-links">${socials}</div>
          </div>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <div class="container">
        <div class="footer-bottom-inner">
          <p class="footer-copyright">Copyright &copy; 2025 Meera Industries Limited | All Rights Reserved</p>
          <nav class="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Sitemap</a>
          </nav>
        </div>
      </div>
    </div>`;
}
