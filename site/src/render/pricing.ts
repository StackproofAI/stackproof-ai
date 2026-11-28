import { SITE, type Locale } from '../content/en.ts';
import { PRICING as P } from '../content/pricing.ts';
import { hexNode, regMark, svg } from '../geometry/primitives.ts';
import { esc, head, page } from './layout.ts';
import { calBtn } from './home.ts';

const PATH = '/services-pricing/';
const tick = `<span class="pr-tick" aria-hidden="true"></span>`;
const list = (items: readonly string[], cls = 'pr-list') => `<ul class="${cls}" role="list">${items.map((i) => `<li>${tick}${i}</li>`).join('')}</ul>`;
const sectionHead = (id: string, label: string, title: string, intro?: string) =>
  `<p class="label mono">${label}</p><div class="pr-head"><h2 id="${id}-title" class="h2">${title}</h2>${intro ? `<p class="lead">${intro}</p>` : ''}</div>`;
const icon = (i: number) => svg('0 0 64 64', hexNode(32, 32, 26, { tone: i % 2 ? 'steel' : 'lime', rings: 1, crosshair: true }) + regMark(4, 4, 3), 'pr-icon');

function hero(t: Locale): string {
  return `<section class="section pr-hero" aria-labelledby="pr-hero-title">
  <div class="wrap">
    <p class="eyebrow mono">${P.hero.label}</p>
    <h1 id="pr-hero-title" class="hero-title pr-hero-title">${P.hero.title}</h1>
    <p class="hero-sub">${P.hero.sub}</p>
    <div class="cta-row">
      ${calBtn(t, 'btn btn-primary btn-lg', P.hero.primary)}
      <a class="btn btn-ghost btn-lg" href="#services">${P.hero.secondary}</a>
    </div>
    <p class="pr-support mono">${P.hero.support}</p>
  </div>
</section>`;
}

function services(): string {
  return `<section class="section" id="services" aria-labelledby="services-title">
  <div class="wrap">
    ${sectionHead('services', P.services.label, P.services.title)}
    <ul class="pr-grid pr-grid-3" role="list">
      ${P.services.items.map((s, i) => `<li class="card pr-card">${icon(i)}<h3 class="h3">${s.name}</h3>${list(s.points)}</li>`).join('')}
    </ul>
  </div>
</section>`;
}

function packages(t: Locale): string {
  return `<section class="section" id="packages" aria-labelledby="packages-title">
  <div class="wrap">
    ${sectionHead('packages', P.packages.label, P.packages.title, P.packages.intro)}
    <ul class="pr-grid pr-grid-4 pr-packages" role="list">
      ${P.packages.items.map((k) => `<li class="pr-pkg${k.featured ? ' is-featured' : ''}">
        ${k.featured ? `<p class="pr-badge mono">${P.packages.popular}</p>` : ''}
        <h3 class="pr-pkg-name mono">${k.name}</h3>
        <p class="pr-price">${'pricePrefix' in k ? `<span class="pr-price-prefix">${k.pricePrefix}</span>` : ''}<span class="pr-price-num">${k.price}</span><span class="pr-price-note">${k.priceNote}</span></p>
        <p class="pr-for">${k.forWho}</p>
        <p class="pr-sub mono">${P.packages.includes}</p>
        ${list(k.includes)}
        <p class="pr-monthly"><span class="mono">${'monthlyLabel' in k ? k.monthlyLabel : P.packages.monthly} · <a href="#management">${k.plan}</a></span><strong>${k.monthly}</strong></p>
        ${calBtn(t, k.featured ? 'btn btn-primary pr-pkg-cta' : 'btn btn-ghost pr-pkg-cta', k.cta)}
      </li>`).join('')}
    </ul>
  </div>
</section>`;
}

function plans(): string {
  return `<section class="section" id="management" aria-labelledby="management-title">
  <div class="wrap">
    ${sectionHead('management', P.plans.label, P.plans.title, P.plans.intro)}
    <ul class="pr-grid pr-grid-4" role="list">
      ${P.plans.items.map((pl) => `<li class="card pr-card pr-plan"><h3 class="pr-pkg-name mono">${pl.name}</h3><p class="pr-price"><span class="pr-price-num pr-price-sm">${pl.price}</span><span class="pr-price-note">${pl.per}</span></p>${list(pl.points)}</li>`).join('')}
    </ul>
    <p class="pr-note">${P.plans.note}</p>
  </div>
</section>`;
}

function industries(): string {
  return `<section class="section" id="industries" aria-labelledby="industries-title">
  <div class="wrap">
    ${sectionHead('industries', P.industries.label, P.industries.title)}
    <ul class="pr-grid pr-grid-4" role="list">
      ${P.industries.items.map((s, i) => `<li class="card pr-card">${icon(i + 1)}<h3 class="h3">${s.name}</h3>${list(s.points)}</li>`).join('')}
    </ul>
    <p class="pr-note">${P.industries.note}</p>
  </div>
</section>`;
}

function extras(): string {
  return `<section class="section" id="additional" aria-labelledby="additional-title">
  <div class="wrap">
    ${sectionHead('additional', P.extras.label, P.extras.title)}
    <dl class="pr-extras">${P.extras.items.map(([n, p]) => `<div><dt>${n}</dt><dd class="mono">${p}</dd></div>`).join('')}</dl>
    <p class="pr-note">${P.extras.note}</p>
  </div>
</section>`;
}

function process(): string {
  return `<section class="section" id="process" aria-labelledby="process-title">
  <div class="wrap">
    ${sectionHead('process', P.process.label, P.process.title)}
    <ol class="pr-steps" role="list">${P.process.steps.map((s, i) => `<li><span class="step-n mono" aria-hidden="true">Step ${i + 1}</span><h3 class="h3">${s.name}</h3><p>${s.text}</p></li>`).join('')}</ol>
  </div>
</section>`;
}

function faq(): string {
  return `<section class="section faq" id="pricing-faq" aria-labelledby="pricing-faq-title">
  <div class="wrap faq-grid">
    <div><p class="label mono">${P.faq.label}</p><h2 id="pricing-faq-title" class="h2">${P.faq.title}</h2></div>
    <div class="faq-list">
      ${P.faq.items.map((x, i) => `<details class="faq-item"><summary><span class="faq-n mono" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><span class="faq-q">${x.q}</span><span class="faq-icon" aria-hidden="true"></span></summary><div class="faq-a"><p>${x.a}</p></div></details>`).join('')}
    </div>
  </div>
</section>`;
}

function terms(): string {
  return `<section class="section-sm" aria-labelledby="terms-title">
  <div class="wrap"><div class="pr-terms"><h2 id="terms-title" class="h3">${P.terms.title}</h2><ul role="list">${P.terms.items.map((x) => `<li>${x}</li>`).join('')}</ul></div></div>
</section>`;
}

function finalCta(t: Locale): string {
  return `<section class="section-sm cta-band" aria-labelledby="pr-final-title">
  <div class="wrap cta-band-inner">
    <div><h2 id="pr-final-title" class="h3 h3-lg">${P.final.title}</h2><p>${P.final.text}</p></div>
    <div class="pr-final-ctas">${calBtn(t, 'btn btn-primary btn-lg', P.final.primary)}<a class="btn btn-ghost btn-lg" href="mailto:${SITE.contactEmail}">${P.final.secondary}</a></div>
  </div>
</section>`;
}

export function renderPricing(t: Locale): string {
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: P.faq.items.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
  };
  const h = head(t, { title: P.meta.title, description: P.meta.description, path: PATH, jsonLd: [faqLd] });
  const sticky = `<div class="sticky-cta" data-sticky-cta hidden>${calBtn(t, 'btn btn-primary', P.hero.primary)}</div>`;
  const body = [hero(t), services(), packages(t), plans(), industries(), extras(), process(), faq(), terms(), finalCta(t), sticky].join('\n');
  return page(t, h, body, { current: PATH, bodyClass: 'inner page-pricing' });
}

export { esc };
