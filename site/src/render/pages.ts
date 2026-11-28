import { SITE, type Locale } from '../content/en.ts';
import { PRIVACY } from '../content/privacy.ts';
import { axis, dotRun, goldenSpiral, hexNode, orbit, rays, regMark, svg, terminal } from '../geometry/primitives.ts';
import { esc, head, page } from './layout.ts';
import { markSvg, MARK } from './mark.ts';

/* ───────────── Privacy Policy (George's text, src/content/privacy.ts) ───────────── */
export function renderPrivacy(t: Locale): string {
  const h = head(t, { title: t.meta.privacyTitle, description: t.meta.privacyDescription, path: '/privacy/' });
  const body = `<section class="section legal" aria-labelledby="legal-title">
  <div class="wrap legal-wrap">
    <p class="label mono">${t.privacy.label}</p>
    <h1 id="legal-title" class="h2">${PRIVACY.title}</h1>
    <p class="mono legal-company">${PRIVACY.company}</p>
    <p class="mono legal-updated">${PRIVACY.effective}<br>${PRIVACY.updated}</p>
    ${PRIVACY.sections.map(([hh, b]) => `<h2 class="h3">${hh}</h2>${b}`).join('\n')}
  </div>
</section>`;
  return page(t, h, body, { current: '', bodyClass: 'legal-page' });
}

/* ───────────── 404 ───────────── */
export function renderNotFound(t: Locale): string {
  const h = head(t, { title: t.meta.notFoundTitle, description: t.notFound.text, path: '/404', noindex: true });
  // The mark with its lime centre block missing: a page that isn't part of the stack.
  const blocks = (['left', 'top', 'right', 'bottom'] as const).map((b) => `<path class="g-line g-steel" d="${MARK[b]}"/>`).join('');
  const art =
    orbit(200, 200, 170, 170, { tone: 'steel' }) +
    `<g transform="translate(110 110) scale(.9)">${blocks}<path class="g-line g-lime" stroke-dasharray="4 6" d="${MARK.middle}"/></g>` +
    regMark(30, 30) + regMark(370, 30) + regMark(30, 370) + regMark(370, 370) + axis(200, 0, 26) + axis(200, 374, 400);
  const body = `<section class="section notfound" aria-labelledby="nf-title">
  <div class="wrap nf-grid">
    <div>
      <p class="label mono">${t.notFound.label}</p>
      <h1 id="nf-title" class="h2">${t.notFound.title}</h1>
      <p class="lead">${t.notFound.text}</p>
      <a class="btn btn-primary" href="/">${t.notFound.back}</a>
    </div>
    ${svg('0 0 400 400', art, 'nf-art')}
  </div>
</section>`;
  return page(t, h, body, { current: '', script: false });
}

/* ───────────── Styleguide (noindex; internal) ───────────── */
export function renderStyleguide(t: Locale): string {
  const h = head(t, { title: t.meta.styleguideTitle, description: 'Internal styleguide', path: '/_styleguide/', noindex: true });
  const sw = (name: string, v: string, note: string) =>
    `<li class="sw"><span class="sw-chip" style="background:var(${name})"></span><span class="mono">${name}</span><span class="mono sw-v">${v}</span><span class="sw-n">${note}</span></li>`;
  const prim = (title: string, meaning: string, art: string, vb = '0 0 200 200') =>
    `<figure class="prim card">${svg(vb, art, 'prim-svg')}<figcaption><strong>${title}</strong><span>${meaning}</span></figcaption></figure>`;
  const body = `<section class="section sg">
  <div class="wrap">
    <p class="label mono">Internal · noindex</p>
    <h1 class="h2">Styleguide</h1>

    <h2 class="h3 sg-h">Mark</h2>
    <div class="sg-marks">
      <div class="card sg-mark">${markSvg('sg-mark-lg', 'Stackproof AI')}</div>
      <div class="card sg-mark sg-mark-row">${markSvg('sg-mark-sm')}${markSvg('sg-mark-xs')}<span class="brand-word">STACKPROOF<span class="brand-ai"> AI</span></span></div>
    </div>

    <h2 class="h3 sg-h">Colour tokens (WCAG contrast on --sp-void)</h2>
    <ul class="sw-list" role="list">
      ${sw('--sp-lime', '#C6FF00', 'Accent, CTAs, active lines · 15.8:1')}
      ${sw('--sp-steel', '#8291A8', 'Lines, metadata · 5.9:1')}
      ${sw('--sp-void', '#0B1220', 'Brand navy · background')}
      ${sw('--sp-ink-1', '#131C2E', 'Raised surfaces')}
      ${sw('--sp-ink-2', '#19243A', 'Raised surfaces, hover')}
      ${sw('--sp-text', '#E8ECEF', 'Body text · 15.8:1')}
      ${sw('--sp-muted', '#9AA8B6', 'Secondary text · 7.7:1')}
      ${sw('--sp-line', 'lime 45%', 'Hairline geometry')}
    </ul>

    <h2 class="h3 sg-h">Type</h2>
    <div class="card sg-type">
      <p class="eyebrow mono">Eyebrow · Geist Mono</p>
      <p class="hero-title" style="margin:0">Display / H1 · Geist</p>
      <p class="h2">Heading 2</p>
      <p class="h3">Heading 3</p>
      <p class="lead">Lead paragraph. Real text only, AA contrast, 65–72ch measure.</p>
      <p>Body text. The quick brown fox jumps over the lazy dog. Ä Ö Ü ß ä ö ü — German-ready subset.</p>
      <p class="mono">Mono label · 0123456789 · S1 → S2 → S3</p>
    </div>

    <h2 class="h3 sg-h">Buttons &amp; states</h2>
    <div class="card sg-btns">
      <a class="btn btn-primary btn-lg" href="#">${t.cta.primary}</a>
      <a class="btn btn-ghost btn-lg" href="#">${t.cta.secondary}</a>
      <a class="btn btn-primary btn-sm" href="#">${t.nav.cta}</a>
      <a class="text-link" href="#">Text link</a>
      <span class="status status-live mono">${t.systems.statusLive}</span>
      <span class="status status-roadmap mono">${t.systems.statusRoadmap}</span>
    </div>

    <h2 class="h3 sg-h">Geometry primitives</h2>
    <div class="prim-grid">
      ${prim('hexNode', 'A system', hexNode(100, 100, 70, { tone: 'lime', rings: 2 }) + regMark(20, 20) + regMark(180, 180))}
      ${prim('rays', 'Data flowing to a decision', `<rect class="g-line g-steel" x="120" y="60" width="70" height="70"/>` + rays(30, 150, [[120, 60], [155, 60], [190, 60], [190, 95], [190, 130]], { tone: 'lime' }))}
      ${prim('goldenSpiral', 'Compounding results', goldenSpiral(10, 40, 180, 7).join(''))}
      ${prim('orbit', 'Automations running in the background', orbit(100, 100, 80, 80, { tone: 'steel' }) + orbit(100, 100, 52, 52, { tone: 'lime', gap: 10 }) + terminal(180, 100, 'dot'))}
      ${prim('regMark · terminals', 'Measured, verified points', regMark(50, 100, 10) + terminal(100, 100, 'dot', 4) + terminal(150, 100, 'diamond', 4))}
      ${prim('axis · dotRun', 'Long axis ties clusters together; data in transit', axis(40, 10, 190, 5) + dotRun(60, 100, 190, 100, 'lime'))}
    </div>
  </div>
</section>`;
  return page(t, h, body, { current: '', bodyClass: 'styleguide', script: false });
}

export { esc };
