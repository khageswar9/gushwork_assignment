// components import 
import { siteData }                                       from './data/sampleData.js';
import { Header, initHeader }                             from './components/Header/Header.js';
import { Hero, initHero }                                 from './components/Hero/Hero.js';
import { TrustedBy }                                      from './components/TrustedBy/TrustedBy.js';
import { TechSpecs }                                      from './components/TechSpecs/TechSpecs.js';
import { Features }                                       from './components/Features/Features.js';
import { FAQ, initFAQ }                                   from './components/FAQ/FAQ.js';
import { ApplicationsCarousel, initApplicationsCarousel } from './components/ApplicationsCarousel/ApplicationsCarousel.js';
import { Process, initProcess }                           from './components/Process/Process.js';
import { Testimonials }                                   from './components/Testimonials/Testimonials.js';
import { Portfolio }                                      from './components/Portfolio/Portfolio.js';
import { Resources }                                      from './components/Resources/Resources.js';
import { CTABanner, initCTABanner }                       from './components/CTABanner/CTABanner.js';
import { Footer }                                         from './components/Footer/Footer.js';
import { ContactModal, initContactModal }                 from './components/ContactModal/ContactModal.js';

// render
document.getElementById('header-root').innerHTML = Header({
  company: siteData.company,
  nav:     siteData.nav,
});

document.getElementById('app').innerHTML = [
  Hero({ hero: siteData.hero, certifications: siteData.certifications, breadcrumb: siteData.breadcrumb }),
  TrustedBy(siteData.trustedBy),
  TechSpecs(siteData.techSpecs),
  Features(siteData.features),
  FAQ(siteData.faq),
  ApplicationsCarousel(siteData.applications),
  Process(siteData.process),
  Testimonials(siteData.testimonials),
  Portfolio(siteData.portfolio),
  Resources(siteData.resources),
  CTABanner(siteData.ctaBanner),
  ContactModal(),
].join('');

document.getElementById('footer-root').innerHTML = Footer({
  footer:  siteData.footer,
  company: siteData.company,
});

// Init 
initHeader();
initHero(siteData.hero.images);
initFAQ();
initApplicationsCarousel(siteData.applications.items);
initProcess();
initCTABanner(siteData.ctaBanner.form.title);
initContactModal();
