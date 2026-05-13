import { injectCSS } from '../../utils/cssLoader.js';
import { ContactFormFields, validateAndSubmit } from '../ContactModal/ContactModal.js';

injectCSS('src/components/CTABanner/CTABanner.css', 'CTABanner');

export function CTABanner(data) {
  return `
    <div class="cta-banner-wrap">
      <div class="container">
        <div class="cta-banner" id="${data.id}">
          <div class="cta-banner-text">
            <h2>${data.title}</h2>
            <p>${data.desc}</p>
            <p class="cta-banner-contact">${data.contact}</p>
          </div>
          <div class="cta-form" id="ctaForm">
            <div class="cta-form-title">${data.form.title}</div>
            ${ContactFormFields('cta')}
            <button type="button" class="btn btn-primary form-submit" id="ctaFormSubmit">
              ${data.form.submit}
            </button>
          </div>
        </div>
      </div>
    </div>`;
}

export function initCTABanner(formTitle) {
  document.getElementById('ctaFormSubmit')?.addEventListener('click', () => {
    validateAndSubmit('cta', formTitle);
  });
}
