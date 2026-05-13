import { injectCSS } from '../../utils/cssLoader.js';

injectCSS('src/components/Logo/Logo.css', 'Logo');

export function Logo(company) {
  const [prod, rest] = company.sub.split(' | ');
  return `
    <a href="/" class="logo" aria-label="${company.name} – home">
      <span class="logo-brand">${company.name}</span>
      <span class="logo-product">${prod} <span class="logo-sep">|</span> ${rest}</span>
    </a>`;
}
