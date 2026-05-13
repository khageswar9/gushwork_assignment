import { injectCSS } from '../../utils/cssLoader.js';

injectCSS('src/components/TrustedBy/TrustedBy.css', 'TrustedBy');

export function TrustedBy(data) {
  const logos = data.logos.map(n => `<span class="trusted-logo">${n}</span>`).join('');
  return `
    <section class="trusted-by">
      <div class="container">
        <p class="trusted-label">${data.label}</p>
        <div class="trusted-logos">${logos}</div>
      </div>
    </section>`;
}
