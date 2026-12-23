// Builds project pages in the same format as the Arcadia Premium page, from the details in src/data/showcases.ts.
type Pic = { src: string; alt: string; w: number; h: number; label?: string };
type Card = [title: string, text: string];

export type Showcase = {
  slug: string;
  name: string;
  short: string; // used in headings
  theme: string; // CSS class, see showcase.css
  description: string;
  unit: string; // "Villa" or "Plot"
  headline: string;
  sub: string;
  hero: Pic;
  logo: Pic;
  snapshot: [value: string, label: string][];
  visuals?: { title: string; text: string; pics: [Pic, Pic, Pic] };
  intro: { kicker: string; title: string; text: string; pic: Pic };
  sizes: { title: string; text: string; rows: [size: string, count: string][]; facts: [string, string][] };
  plan: Pic & { title: string; note: string };
  gallery?: Pic[];
  features: { kicker: string; title: string; note: string; cards: Card[] };
  growth?: { title: string; note: string; cards: Card[] };
  location: { title: string; text: string; facts: [string, string][]; place: string; map: string };
  status: string;
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const img = (p: Pic, attrs = 'loading="lazy"') => `<img src="${p.src}" alt="${esc(p.alt)}" width="${p.w}" height="${p.h}" ${attrs}>`;
const rows = (list: [string, string][]) => list.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
const cards = (list: Card[]) => list.map(([t, d], i) => `<article class="amenity-card reveal-on-scroll"><span>${String(i + 1).padStart(2, "0")}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join("");

const form = (s: Showcase, modal = false) => `
  <form class="enquiry__form${modal ? " enquiry__form--modal" : ""}">
    <label><span>Name</span><input type="text" name="name" autocomplete="name" required></label>
    <label><span>Mobile Number</span><input type="tel" name="phone" autocomplete="tel" inputmode="tel" pattern="^[0-9]{10}$" required></label>
    <label><span>Email</span><input type="email" name="email" autocomplete="email"></label>
    <label><span>Interested in</span><input type="text" name="flat" value="${esc(s.name)}" required></label>
    <label class="enquiry__message"><span>Message</span><textarea name="message" rows="3"></textarea></label>
    <button class="button button--gold" type="submit" name="submit">Request a callback</button><p class="form-status" role="status" aria-live="polite"></p>
  </form>`;

export function showcaseHtml(s: Showcase): string {
  const links: [string, string][] = [["overview", "Project details"], ["sizes", `${s.unit} sizes`], ["master-plan", "Master plan"]];
  if (s.gallery) links.push(["gallery", "Gallery"]);
  links.push(["amenities", "Features"]);
  if (s.growth) links.push(["growth", "Growth"]);
  links.push(["location", "Location"]);
  const nav = links.map(([id, t]) => `<a href="#${id}">${esc(t)}</a>`).join("");

  return `
  <a class="skip-link" href="#overview">Skip to project overview</a>
  <section class="ap-hero" aria-labelledby="project-title">
    ${img(s.hero, 'class="hero__media" fetchpriority="high"')}
    <div class="hero__veil"></div>
    <div class="hero__topline reveal">
      <a class="brand-mark" href="#arcadia-top" aria-label="${esc(s.name)}, top of page">${img(s.logo, "")}</a>
      <div class="hero__top-actions">
        <button class="hero__enquire" type="button" data-enquiry-modal-open>Enquire Now</button>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="hero-menu"><span>Menu</span><i aria-hidden="true"></i></button>
      </div>
      <nav class="hero-menu" id="hero-menu" aria-label="Hero menu">${nav}<a href="#enquire">Enquire</a></nav>
    </div>
    <div class="hero__content">
      <h1 id="project-title" class="reveal">${esc(s.headline)}</h1>
      <p class="eyebrow hero__eyebrow--below reveal">${esc(s.sub)}</p>
      <div class="hero__actions reveal"><a class="button button--light" href="#overview">Explore Project</a></div>
    </div>
    <a class="ap-scroll-cue" href="#snapshot" aria-label="Scroll to project snapshot"><span></span>Scroll to discover</a>
  </section>

  <nav class="section-nav" aria-label="Project sections"><div class="section-nav__inner">${nav}<a class="section-nav__cta" href="#enquire">Enquire now</a></div></nav>

  <section class="snapshot" id="snapshot" aria-label="Project snapshot">
    ${s.snapshot.map(([v, l]) => `<div class="snapshot__item"><strong${/^\d/.test(v) ? "" : ' class="snapshot__word"'}>${esc(v)}</strong><span>${esc(l)}</span></div>`).join("")}
  </section>

  ${s.visuals ? `
  <section class="villa-showcase section-pad" aria-labelledby="visuals-title">
    <div class="villa-showcase__copy reveal-on-scroll">
      <p class="eyebrow eyebrow--dark">Villa View</p>
      <h2 id="visuals-title">${esc(s.visuals.title)}</h2>
      <p>${esc(s.visuals.text)}</p>
      <a class="text-link" href="#gallery">View full gallery <span aria-hidden="true">→</span></a>
    </div>
    <div class="villa-showcase__scene" data-tilt-scene>
      ${s.visuals.pics.map((p, i) => `<article class="villa-showcase__card villa-showcase__card--${["main", "front", "back"][i]}" data-tilt-card>${img(p)}<span>${esc(p.label ?? "")}</span></article>`).join("")}
    </div>
  </section>` : ""}

  <section class="introduction section-pad" id="overview">
    <div class="introduction__image image-reveal">${img(s.intro.pic)}</div>
    <div class="introduction__copy reveal-on-scroll">
      <p class="eyebrow eyebrow--dark">${esc(s.intro.kicker)}</p>
      <h2>${esc(s.intro.title)}</h2>
      <p>${esc(s.intro.text)}</p>
      <a class="text-link" href="#master-plan">See the master plan <span aria-hidden="true">→</span></a>
    </div>
  </section>

  <section class="configurations section-pad" id="sizes" aria-labelledby="sizes-title">
    <div class="configurations__intro">
      <p class="eyebrow">${esc(s.unit)} Sizes</p>
      <h2 id="sizes-title">${esc(s.sizes.title)}</h2>
      <p>${esc(s.sizes.text)}</p>
    </div>
    <div class="size-list configuration__details">
      <div class="size-grid">${s.sizes.rows.map(([a, b]) => `<p><strong>${esc(a)}</strong><small>Sq. Yds.</small><b>${esc(b)}</b></p>`).join("")}</div>
      <dl>${rows(s.sizes.facts)}</dl>
    </div>
  </section>

  <section class="master-plan section-pad" id="master-plan">
    <header class="section-heading section-heading--row reveal-on-scroll"><div><p class="eyebrow eyebrow--dark">Master Plan</p><h2>${esc(s.plan.title)}</h2></div></header>
    <div class="master-plan__frame">
      <div class="master-plan__placeholder" id="master-plan-visual" role="img" aria-label="${esc(s.plan.alt)}">${img(s.plan)}</div>
      <div class="master-plan__tools">
        <button type="button" data-lightbox-open="master-plan-visual">⛶ <span>Fullscreen view</span></button>
        <button type="button" data-zoom="in">＋ <span>Zoom</span></button>
        <button type="button" data-zoom="out">− <span>Zoom out</span></button>
      </div>
    </div>
    <p class="plan-note">${esc(s.plan.note)} <a href="${s.plan.src}" target="_blank" rel="noopener">Open full size ↗</a></p>
  </section>

  ${s.gallery ? `
  <section class="gallery section-pad" id="gallery">
    <header class="section-heading section-heading--row reveal-on-scroll"><div><p class="eyebrow eyebrow--dark">Project Gallery</p><h2>${esc(s.short)} villa elevation, up close.</h2></div></header>
    <div class="gallery__bar"><span></span><button class="gallery__more" type="button" data-gallery-next>Next <span aria-hidden="true">→</span></button></div>
    <div class="gallery__grid">${s.gallery.map((p) => `<button class="gallery__item" data-category="villas" data-image="${p.src}">${img(p)}<span>${esc(p.label ?? "")}</span></button>`).join("")}</div>
    <p class="plan-note">Artist’s impression, for illustration only.</p>
  </section>` : ""}

  <section class="amenities section-pad" id="amenities">
    <header class="amenities__heading reveal-on-scroll"><p class="eyebrow eyebrow--dark">${esc(s.features.kicker)}</p><h2>${esc(s.features.title)}</h2><p>${esc(s.features.note)}</p></header>
    <div class="amenities__cards amenities__cards--wide">${cards(s.features.cards)}</div>
  </section>

  ${s.growth ? `
  <section class="amenities growth section-pad" id="growth">
    <header class="amenities__heading reveal-on-scroll"><p class="eyebrow eyebrow--dark">Why Zaheerabad</p><h2>${esc(s.growth.title)}</h2><p>${esc(s.growth.note)}</p></header>
    <div class="amenities__cards amenities__cards--wide">${cards(s.growth.cards)}</div>
  </section>` : ""}

  <section class="enquiry section-pad" id="enquire">
    <div class="enquiry__intro"><p class="eyebrow">Enquiry</p><h2>Enquire about ${esc(s.short)}.</h2><p>Share your details and our team will call you back with project information.</p></div>
    ${form(s)}
  </section>

  <section class="location section-pad" id="location">
    <div class="location__content">
      <div class="location__copy reveal-on-scroll"><p class="eyebrow">Location</p><h2>${esc(s.location.title)}</h2><p>${esc(s.location.text)}</p></div>
      <div class="location__connectivity">${s.location.facts.map(([k, v]) => `<p><span>${esc(k)}</span><b>${esc(v)}</b></p>`).join("")}</div>
    </div>
    <a class="location__map-card" href="${s.location.map}" target="_blank" rel="noopener" aria-label="Open ${esc(s.name)} on Google Maps">
      <span class="location__pin" aria-hidden="true"></span>
      <span class="location__map-copy"><small>Google Maps Location</small><strong>${esc(s.short)}</strong><em>${esc(s.location.place)}</em></span>
      <span class="location__map-action">Get directions ↗</span>
    </a>
    <p class="status-note"><b>Approval status:</b> ${esc(s.status)}</p>
  </section>

  <div class="lightbox" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Image viewer"><button class="lightbox__close" type="button" aria-label="Close viewer">×</button><div class="lightbox__stage"></div></div>
  <div class="enquiry-modal" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="quick-enquiry-title">
    <div class="enquiry-modal__panel">
      <button class="enquiry-modal__close" type="button" aria-label="Close enquiry form">×</button>
      <p class="eyebrow">Quick Enquiry</p><h2 id="quick-enquiry-title">Request a callback</h2>${form(s, true)}
    </div>
  </div>`;
}
