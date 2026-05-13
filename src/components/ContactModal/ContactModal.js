import { injectCSS } from '../../utils/cssLoader.js';

injectCSS('src/components/ContactModal/ContactModal.css', 'ContactModal');

export function ContactFormFields(idPrefix = 'modal') {
  return `
    <div class="form-group">
      <input type="text" id="${idPrefix}-name" class="form-input"
        placeholder="Full Name" autocomplete="name" />
      <span class="field-error" id="${idPrefix}-name-err">Min. 3 characters required</span>
    </div>
    <div class="form-group">
      <input type="text" id="${idPrefix}-company" class="form-input"
        placeholder="Company Name" autocomplete="organization" />
      <span class="field-error" id="${idPrefix}-company-err">Min. 3 characters required</span>
    </div>
    <div class="form-group">
      <input type="email" id="${idPrefix}-email" class="form-input"
        placeholder="Email Address" autocomplete="email" />
      <span class="field-error" id="${idPrefix}-email-err">Enter a valid email address</span>
    </div>
    <div class="form-group form-phone-row">
      <select class="form-cc-select" id="${idPrefix}-cc" aria-label="Country code">
        <option value="+91">+91 &#9660;</option>
        <option value="+1">+1 &#9660;</option>
        <option value="+44">+44 &#9660;</option>
      </select>
      <div style="flex:1">
        <input type="tel" id="${idPrefix}-phone" class="form-input"
          placeholder="Phone number" autocomplete="tel" />
        <span class="field-error" id="${idPrefix}-phone-err">Phone must be exactly 10 digits</span>
      </div>
    </div>`;
}

export function validateAndSubmit(idPrefix = 'modal', formTitle = 'Contact Form') {
  const get  = id => document.getElementById(`${idPrefix}-${id}`);
  const err  = id => document.getElementById(`${idPrefix}-${id}-err`);

  const fields = {
    name:    { el: get('name'),    validate: v => v.trim().length >= 3 },
    company: { el: get('company'), validate: v => v.trim().length >= 3 },
    email:   { el: get('email'),   validate: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) },
    phone:   { el: get('phone'),   validate: v => /^\d{10}$/.test(v.trim()) },
  };

  let valid = true;
  for (const [key, { el, validate }] of Object.entries(fields)) {
    const ok = el && validate(el.value);
    el?.classList.toggle('is-error', !ok);
    err(key)?.classList.toggle('is-visible', !ok);
    if (!ok) valid = false;
  }

  if (!valid) return false;

  const data = {
    form:    formTitle,
    name:    get('name').value.trim(),
    company: get('company').value.trim(),
    email:   get('email').value.trim(),
    phone:   `${get('cc').value} ${get('phone').value.trim()}`,
  };
  console.log('[Contact Form Submitted]', data);
  return true;
}

export function ContactModal() {
  return `
    <div class="modal-backdrop" id="contactBackdrop" aria-hidden="true" role="dialog"
      aria-modal="true" aria-labelledby="contactModalTitle">
      <div class="modal-box" id="contactModalBox">
        <button class="modal-close" id="contactModalClose" aria-label="Close">&#10005;</button>
        <div class="modal-title" id="contactModalTitle">Request a call back</div>
        ${ContactFormFields('modal')}
        <button class="btn btn-primary form-submit" id="contactModalSubmit"
          style="width:100%;justify-content:center;margin-top:8px;">
          Submit Form
        </button>
      </div>
    </div>`;
}

export function openContactModal() {
  const backdrop = document.getElementById('contactBackdrop');
  if (!backdrop) return;
  backdrop.classList.add('is-open');
  backdrop.removeAttribute('aria-hidden');
  document.body.style.overflow = 'hidden';
  document.getElementById('modal-name')?.focus();
}

export function initContactModal() {
  const backdrop = document.getElementById('contactBackdrop');
  const closeBtn = document.getElementById('contactModalClose');
  const submitBtn = document.getElementById('contactModalSubmit');
  if (!backdrop) return;

  const close = () => {
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    backdrop.querySelectorAll('.form-input').forEach(i => { i.value = ''; i.classList.remove('is-error'); });
    backdrop.querySelectorAll('.field-error').forEach(e => e.classList.remove('is-visible'));
  };

  closeBtn.addEventListener('click', close);
  backdrop.addEventListener('click', e => { if (e.target === backdrop) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  submitBtn.addEventListener('click', () => {
    if (validateAndSubmit('modal', 'Request a call back')) close();
  });
  document.querySelectorAll('[data-open-contact]').forEach(btn => {
    btn.addEventListener('click', e => { e.preventDefault(); openContactModal(); });
  });
}
