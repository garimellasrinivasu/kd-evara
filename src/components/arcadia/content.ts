// Arcadia Premium page markup (brought over from the Arcadia Premium website). Images live in public/arcadia-premium/images.
export const arcadiaHtml = `
    <a class="skip-link" href="#overview">Skip to project overview</a>

    <section class="ap-hero" aria-labelledby="arcadia-title">
        <img class="hero__media" src="/arcadia-premium/images/villa-east-original.webp" alt="Arcadia Premium east-facing luxury villas" width="2600" height="2132" fetchpriority="high">
        <div class="hero__veil"></div>
        <div class="hero__topline reveal">
            <a class="brand-mark" href="#arcadia-top" aria-label="Arcadia Premium home">
                <img src="/arcadia-premium/images/arcadia-premium-logo-cropped.png" alt="Praneeth Pranav Arcadia Premium" width="545" height="320">
            </a>
            <div class="hero__top-actions">
                <button class="hero__enquire" type="button" data-enquiry-modal-open>Enquire Now</button>
                <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="hero-menu">
                    <span>Menu</span>
                    <i aria-hidden="true"></i>
                </button>
            </div>
            <nav class="hero-menu" id="hero-menu" aria-label="Hero menu">
                <a href="#overview">Overview</a>
                <a href="#floor-plans">Plans</a>
                <a href="#gallery">Gallery</a>
                <a href="#location">Location</a>
                <a href="#enquire">Enquire</a>
            </nav>
        </div>
        <div class="hero__content">
            <h1 id="arcadia-title" class="reveal">Arcadia Premium Villas</h1>
            <p class="eyebrow hero__eyebrow--below reveal">Luxury Triplex Villas · Dundigal</p>
            <div class="hero__actions reveal">
                <a class="button button--light" href="#overview">Explore Project</a>
            </div>
        </div>
        <div class="hero-depth" aria-hidden="true">
            <span class="hero-depth__line hero-depth__line--one"></span>
            <span class="hero-depth__line hero-depth__line--two"></span>
            <span class="hero-depth__plate hero-depth__plate--one"></span>
            <span class="hero-depth__plate hero-depth__plate--two"></span>
        </div>
        <a class="ap-scroll-cue" href="#snapshot" aria-label="Scroll to project snapshot"><span></span>Scroll to discover</a>
    </section>

    <nav class="section-nav" aria-label="Project sections">
        <div class="section-nav__inner">
            <a href="#overview">Project details</a>
            <a href="#floor-plans">Floor plans</a>
            <a href="#master-plan">Master plan</a>
            <a href="#gallery">Gallery</a>
            <a href="#amenities">Amenities</a>
            <a href="#location">Location</a>
            <a class="section-nav__cta" href="#enquire">Enquire now</a>
        </div>
    </nav>

    <section class="snapshot" id="snapshot" aria-label="Project snapshot">
        <div class="snapshot__item"><strong data-count="17" data-suffix="+">0</strong><span>Acres</span></div>
        <div class="snapshot__item"><strong data-count="200" data-suffix="+">0</strong><span>Villas</span></div>
        <div class="snapshot__item"><strong>180-300</strong><span>Sq. Yds.</span></div>
        <div class="snapshot__item"><strong>2400-4000</strong><span>Sq. Ft.</span></div>
        <div class="snapshot__item"><strong class="snapshot__word">Dundigal</strong><span>Location</span></div>
    </section>

    <section class="villa-showcase section-pad" aria-labelledby="villa-showcase-title">
        <div class="leaf-stream" aria-hidden="true">
            <span></span><span></span><span></span><span></span><span></span>
        </div>
        <div class="branch-silhouette" aria-hidden="true">
            <span class="branch branch--main"></span>
            <span class="branch branch--one"></span>
            <span class="branch branch--two"></span>
            <span class="branch branch--three"></span>
            <span class="branch branch--four"></span>
            <span class="tree-leaf"></span><span class="tree-leaf"></span><span class="tree-leaf"></span><span class="tree-leaf"></span><span class="tree-leaf"></span><span class="tree-leaf"></span><span class="tree-leaf"></span><span class="tree-leaf"></span><span class="tree-leaf"></span><span class="tree-leaf"></span><span class="tree-leaf"></span><span class="tree-leaf"></span>
        </div>
        <div class="villa-showcase__copy reveal-on-scroll">
            <p class="eyebrow eyebrow--dark">Immersive Villa View</p>
            <h2 id="villa-showcase-title">A premium preview of Arcadia Premium living.</h2>
            <p>Explore the villa streets, clubhouse and landscaped community through layered project visuals before opening the complete gallery.</p>
            <a class="text-link" href="#gallery">View full gallery <span aria-hidden="true">→</span></a>
        </div>
        <div class="villa-showcase__scene" data-tilt-scene>
            <article class="villa-showcase__card villa-showcase__card--main" data-tilt-card>
                <img src="/arcadia-premium/images/roadside-evening.webp" alt="Arcadia Premium internal villa street evening view" width="2600" height="1463" loading="lazy">
                <span>Villa Boulevard</span>
            </article>
            <article class="villa-showcase__card villa-showcase__card--front" data-tilt-card>
                <img src="/arcadia-premium/images/villa-day-front.webp" alt="Arcadia Premium villa front elevation" width="1280" height="720" loading="lazy">
                <span>Triplex Elevation</span>
            </article>
            <article class="villa-showcase__card villa-showcase__card--back" data-tilt-card>
                <img src="/arcadia-premium/images/clubhouse-exterior-original.webp" alt="Arcadia Premium clubhouse exterior" width="1280" height="720" loading="lazy">
                <span>Clubhouse Life</span>
            </article>
        </div>
    </section>

    <section class="introduction section-pad" id="overview">
        <div class="introduction__image image-reveal">
            <img src="/arcadia-premium/images/roadside-lighting.webp" alt="Arcadia Premium landscaped villa street lighting view" width="2600" height="1711" loading="lazy">
        </div>
        <div class="introduction__copy reveal-on-scroll">
            <p class="eyebrow eyebrow--dark">The Arcadia Experience</p>
            <h2>Luxury villas planned for privacy, space and everyday ease.</h2>
            <p>Praneeth Pranav Arcadia Premium is an exclusive villa community in Dundigal, Hyderabad, created for families who value privacy, larger spaces, refined elevations and a calm gated-neighbourhood experience.</p>
            <a class="text-link" href="#floor-plans">Discover the villas <span aria-hidden="true">→</span></a>
        </div>
    </section>

    <section class="configurations section-pad" id="floor-plans" aria-labelledby="configuration-title">
        <div class="configurations__intro">
            <p class="eyebrow">Villa Configurations</p>
            <h2 id="configuration-title">Find the space<br>that feels like yours.</h2>
            <p>Compare plot area, built-up area and floor-wise room planning for Arcadia Premium east-facing triplex villas.</p>
        </div>
        <div class="configuration" data-configurations='{&quot;180&quot;:{&quot;plot&quot;:&quot;180 Sq. Yds.&quot;,&quot;builtUp&quot;:&quot;2,574 Sq. Ft.&quot;,&quot;title&quot;:&quot;180 Sq. Yds. East Facing Villa&quot;,&quot;summary&quot;:&quot;A verified triplex plan with two family floors and a flexible terrace level.&quot;,&quot;ground&quot;:&quot;Living, kitchen/dining, guest bedroom, parking &amp; utility&quot;,&quot;first&quot;:&quot;Master bedroom, children bedroom, lounge &amp; balcony&quot;,&quot;second&quot;:&quot;Multi-purpose room, laundry &amp; open terrace&quot;,&quot;plan&quot;:&quot;/arcadia-premium/images/floor-plan-180-east.png&quot;},&quot;200&quot;:{&quot;plot&quot;:&quot;200 Sq. Yds.&quot;,&quot;builtUp&quot;:&quot;2,869 Sq. Ft.&quot;,&quot;title&quot;:&quot;200 Sq. Yds. East Facing Villa&quot;,&quot;summary&quot;:&quot;A wider east-facing triplex plan with expanded living and private family spaces.&quot;,&quot;ground&quot;:&quot;Living, kitchen/dining, guest bedroom, parking &amp; deck&quot;,&quot;first&quot;:&quot;Master bedroom, children bedroom, lounge &amp; balcony&quot;,&quot;second&quot;:&quot;Multi-purpose room, laundry &amp; open terrace&quot;,&quot;plan&quot;:&quot;/arcadia-premium/images/floor-plan-200-east.png&quot;},&quot;250&quot;:{&quot;plot&quot;:&quot;250 Sq. Yds.&quot;,&quot;builtUp&quot;:&quot;3,468 Sq. Ft.&quot;,&quot;title&quot;:&quot;250 Sq. Yds. East Facing Villa&quot;,&quot;summary&quot;:&quot;The most expansive plan, with a dedicated home theatre and flexible leisure spaces.&quot;,&quot;ground&quot;:&quot;Living, dining, kitchen, guest bedroom, parking &amp; deck&quot;,&quot;first&quot;:&quot;Master bedroom, children bedroom, lounge &amp; balcony&quot;,&quot;second&quot;:&quot;Home theatre, bedroom, laundry &amp; open terrace&quot;,&quot;plan&quot;:&quot;/arcadia-premium/images/floor-plan-250-east.png&quot;}}'>
            <div class="configuration__tabs" role="tablist" aria-label="Villa plot sizes">
                <button type="button" role="tab" aria-selected="true" data-config="180">180 <small>Sq. Yds.</small></button><button type="button" role="tab" aria-selected="false" data-config="200">200 <small>Sq. Yds.</small></button><button type="button" role="tab" aria-selected="false" data-config="250">250 <small>Sq. Yds.</small></button>
            </div>
            <div class="configuration__body">
                <div class="configuration__plan">
                    <img class="floor-plan-image" id="floor-plan-visual" data-field="plan" src="/arcadia-premium/images/floor-plan-180-east.png" alt="180 square yard east-facing villa floor plan" width="1119" height="2476" loading="lazy">
                    <span>East-facing villa plan</span>
                </div>
                <div class="configuration__details" aria-live="polite">
                    <p class="eyebrow" data-field="plot">180 Sq. Yds.</p>
                    <h3 data-field="title">180 Sq. Yds. East Facing Villa</h3>
                    <p data-field="summary">A verified triplex plan with two family floors and a flexible terrace level.</p>
                    <dl><div><dt>Plot area</dt><dd data-field="plot">180 Sq. Yds.</dd></div><div><dt>Built-up area</dt><dd data-field="builtUp">2,574 Sq. Ft.</dd></div></dl>
                    <div class="floor-list">
                        <p><span>Ground Floor</span><b data-field="ground">Living, kitchen/dining, guest bedroom, parking & utility</b></p>
                        <p><span>First Floor</span><b data-field="first">Master bedroom, children bedroom, lounge & balcony</b></p>
                        <p><span>Second Floor</span><b data-field="second">Multi-purpose room, laundry & open terrace</b></p>
                    </div>
                    <button class="button button--outline" type="button" data-lightbox-open="floor-plan-visual">View floor plan</button>
                </div>
            </div>
        </div>
    </section>

    <section class="master-plan section-pad" id="master-plan">
        <header class="section-heading section-heading--row reveal-on-scroll">
            <div><p class="eyebrow eyebrow--dark">Master Plan</p><h2>Arcadia Premium master plan and community layout.</h2></div>
        </header>
        <div class="master-plan__frame">
            <div class="master-plan__placeholder" id="master-plan-visual" role="img" aria-label="Arcadia Premium master plan">
                <img src="/arcadia-premium/images/master-plan.png" alt="Arcadia Premium master plan showing villa plots, roads, clubhouse and open spaces" width="1875" height="2387" loading="lazy">
            </div>
            <div class="master-plan__tools">
                <button type="button" data-lightbox-open="master-plan-visual">⛶ <span>Fullscreen view</span></button>
                <button type="button" data-zoom="in">＋ <span>Zoom</span></button>
                <button type="button" data-zoom="out">− <span>Zoom out</span></button>
            </div>
            <div class="master-plan__legend"><strong>Legend</strong><span><i class="legend-dot legend-dot--villa"></i>Villas</span><span><i class="legend-dot legend-dot--green"></i>Open space</span><span><i class="legend-dot legend-dot--club"></i>Clubhouse</span></div>
        </div>
    </section>

    <section class="gallery section-pad" id="gallery">
        <header class="section-heading section-heading--row reveal-on-scroll"><div><p class="eyebrow eyebrow--dark">Project Gallery</p><h2>Arcadia Premium villa, clubhouse and amenity visuals.</h2></div></header>
        <div class="gallery__bar">
            <div class="gallery__filters" role="group" aria-label="Gallery filters"><button class="is-active" data-filter="villas">Villas</button><button data-filter="interiors">Interiors</button><button data-filter="clubhouse">Clubhouse</button><button data-filter="amenities">Amenities</button><button data-filter="landscape">Landscape</button></div>
            <button class="gallery__more" type="button" data-gallery-next>Next <span aria-hidden="true">→</span></button>
        </div>
        <div class="gallery__grid">
            <button class="gallery__item gallery__item--wide" data-category="villas" data-image="/arcadia-premium/images/villa-east-original.webp"><img src="/arcadia-premium/images/villa-east-original.webp" alt="East-facing Arcadia Premium villas" width="2600" height="2132" loading="lazy"><span>East-facing villas</span></button>
            <button class="gallery__item" data-category="villas" data-image="/arcadia-premium/images/villa-west-original.webp"><img src="/arcadia-premium/images/villa-west-original.webp" alt="West-facing Arcadia Premium villas" width="2600" height="2132" loading="lazy"><span>West-facing villas</span></button>
            <button class="gallery__item gallery__item--wide" data-category="villas" data-image="/arcadia-premium/images/roadside-evening.webp"><img src="/arcadia-premium/images/roadside-evening.webp" alt="Arcadia Premium internal road evening view" width="2600" height="1463" loading="lazy"><span>Villa street view</span></button>
            <button class="gallery__item" data-category="villas" data-image="/arcadia-premium/images/villa-day-front.webp"><img src="/arcadia-premium/images/villa-day-front.webp" alt="Arcadia Premium villa day elevation" width="1280" height="720" loading="lazy"><span>Day elevation</span></button>
            <button class="gallery__item gallery__item--tall" data-category="interiors" data-image="/arcadia-premium/images/villa-interior-original.webp" hidden><img src="/arcadia-premium/images/villa-interior-original.webp" alt="Arcadia Premium villa living room" width="1280" height="720" loading="lazy"><span>Villa interior</span></button>
            <button class="gallery__item" data-category="interiors" data-image="/arcadia-premium/images/reception-original.webp" hidden><img src="/arcadia-premium/images/reception-original.webp" alt="Arcadia Premium reception lobby" width="1280" height="720" loading="lazy"><span>Reception lobby</span></button>
            <button class="gallery__item" data-category="clubhouse" data-image="/arcadia-premium/images/clubhouse-exterior-original.webp" hidden><img src="/arcadia-premium/images/clubhouse-exterior-original.webp" alt="Arcadia Premium clubhouse exterior" width="1280" height="720" loading="lazy"><span>Clubhouse exterior</span></button>
            <button class="gallery__item" data-category="clubhouse" data-image="/arcadia-premium/images/banquet-hall-original.webp" hidden><img src="/arcadia-premium/images/banquet-hall-original.webp" alt="Arcadia Premium banquet hall" width="1280" height="711" loading="lazy"><span>Banquet hall</span></button>
            <button class="gallery__item gallery__item--wide" data-category="amenities" data-image="/arcadia-premium/images/gym-original.webp" hidden><img src="/arcadia-premium/images/gym-original.webp" alt="Arcadia Premium clubhouse gym" width="1280" height="720" loading="lazy"><span>Clubhouse gym</span></button>
            <button class="gallery__item" data-category="amenities" data-image="/arcadia-premium/images/games-room.webp" hidden><img src="/arcadia-premium/images/games-room.webp" alt="Arcadia Premium indoor games room" width="1280" height="720" loading="lazy"><span>Indoor games</span></button>
            <button class="gallery__item" data-category="landscape" data-image="/arcadia-premium/images/aerial-master-view.webp" hidden><img src="/arcadia-premium/images/aerial-master-view.webp" alt="Aerial view of the Arcadia Premium community" width="1280" height="720" loading="lazy"><span>Community aerial</span></button>
            <button class="gallery__item" data-category="landscape" data-image="/arcadia-premium/images/landscape-court.webp" hidden><img src="/arcadia-premium/images/landscape-court.webp" alt="Arcadia Premium landscaped central court" width="1280" height="720" loading="lazy"><span>Landscape court</span></button>
        </div>
    </section>

    <section class="amenities section-pad" id="amenities">
        <header class="amenities__heading reveal-on-scroll">
            <p class="eyebrow eyebrow--dark">Amenities</p>
            <h2>Clubhouse Amenities</h2>
        </header>
        <div class="amenities__showcase">
            <figure class="amenities__image image-reveal">
                <img src="/arcadia-premium/images/clubhouse-exterior-original.webp" alt="Arcadia Premium clubhouse exterior" width="1280" height="720" loading="lazy">
            </figure>
            <div class="amenities__cards" aria-label="Clubhouse amenities">
                <article class="amenity-card reveal-on-scroll"><span>01</span><h3>Gym</h3><p>Fitness space planned for daily training and active routines.</p></article>
                <article class="amenity-card reveal-on-scroll"><span>02</span><h3>Indoor Games</h3><p>Recreation zones for relaxed evenings and family time.</p></article>
                <article class="amenity-card reveal-on-scroll"><span>03</span><h3>Outdoor Games</h3><p>Open-air play areas planned for active recreation and community time.</p></article>
                <article class="amenity-card reveal-on-scroll"><span>04</span><h3>Banquet Hall</h3><p>A celebration setting for gatherings, occasions and community events.</p></article>
                <article class="amenity-card reveal-on-scroll"><span>05</span><h3>Reception Lounge</h3><p>A polished arrival space that sets the tone for the clubhouse.</p></article>
                <article class="amenity-card reveal-on-scroll"><span>06</span><h3>Open Spaces</h3><p>Landscaped pockets for calm walks, pauses and outdoor connection.</p></article>
            </div>
        </div>
    </section>

    <section class="clubhouse section-pad">
        <div class="clubhouse__copy reveal-on-scroll"><p class="eyebrow eyebrow--dark">The Social Heart</p><h2>Clubhouse spaces for wellness, recreation and celebrations.</h2><p>A destination for wellness, recreation, celebrations and everyday connections, designed to bring everyday community life closer to home.</p></div>
        <div class="clubhouse__image image-reveal"><img src="/arcadia-premium/images/reception-original.webp" alt="Arcadia Premium reception lobby" width="1280" height="720" loading="lazy"></div>
    </section>

    <section class="enquiry section-pad" id="enquire">
        <div class="enquiry__intro"><p class="eyebrow">Site Visit & Enquiry</p><h2>Enquire about Arcadia Premium villas.</h2><p>Share your details and the team will connect with you to arrange a private project consultation or site visit.</p></div>
        <form class="enquiry__form">
            <label><span>Name</span><input type="text" name="name" autocomplete="name" required></label>
            <label><span>Mobile Number</span><input type="tel" name="phone" autocomplete="tel" inputmode="tel" pattern="^[0-9]{10}$" required></label>
            <label><span>Email</span><input type="email" name="email" autocomplete="email" required></label>
            <label><span>Villa Type</span><input type="text" name="flat" value="Arcadia Premium Villas" required></label>
            <label class="enquiry__message"><span>Message</span><textarea name="message" rows="3"></textarea></label>
            <button class="button button--gold" type="submit" name="submit">Request a callback</button><p class="form-status" role="status" aria-live="polite"></p>
        </form>
    </section>

    <section class="location section-pad" id="location">
        <div class="location__content">
            <div class="location__copy reveal-on-scroll"><p class="eyebrow">Location</p><h2>Close to the city, surrounded by everyday essentials.</h2><p>Arcadia Premium places you near Domara Pocham Pally, Dundigal and the Outer Ring Road, with schools, colleges, hospitals, work hubs and daily conveniences within easy reach.</p></div>
            <div class="location__connectivity">
                <p><span>Project Address</span><b>Domara Pocham Pally</b></p><p><span>ORR Connectivity</span><b>Approx. 3 km</b></p><p><span>Schools</span><b>From 1 km</b></p><p><span>Hospitals</span><b>From 2 km</b></p><p><span>Colleges</span><b>Nearby</b></p>
                <a class="button button--light" href="https://maps.app.goo.gl/qcv8bTgYm1d86D1z9" target="_blank" rel="noopener">Get directions ↗</a>
            </div>
        </div>
        <div class="location-nearby" data-location-nearby>
            <div class="location-nearby__tabs" role="tablist" aria-label="Nearby location categories">
                <button class="is-active" type="button" data-nearby-filter="all">All</button>
                <button type="button" data-nearby-filter="education">Education</button>
                <button type="button" data-nearby-filter="healthcare">Healthcare</button>
                <button type="button" data-nearby-filter="work">IT & Work</button>
                <button type="button" data-nearby-filter="connectivity">Connectivity</button>
                <button type="button" data-nearby-filter="landmarks">Landmarks</button>
            </div>
            <div class="location-nearby__grid" aria-label="Nearby places around Arcadia Premium">
                <p data-nearby-category="connectivity"><span>Nehru Outer Ring Road Exit 5</span><b>3.1 km</b></p>
                <p data-nearby-category="education"><span>Sri Sloka School</span><b>1.0 km</b></p>
                <p data-nearby-category="education"><span>SPR Memorial School</span><b>1.7 km</b></p>
                <p data-nearby-category="healthcare"><span>Surgeons Tree Hospitals</span><b>2.0 km</b></p>
                <p data-nearby-category="education"><span>Sriveda Universe The School</span><b>2.6 km</b></p>
                <p data-nearby-category="education"><span>Shikhara School</span><b>2.8 km</b></p>
                <p data-nearby-category="healthcare"><span>Dundigal Government Hospital</span><b>3.8 km</b></p>
                <p data-nearby-category="healthcare"><span>Arundhathi Institute of Medical Sciences</span><b>4.0 km</b></p>
                <p data-nearby-category="landmarks"><span>Gandimaisamma X Road</span><b>4.5 km</b></p>
                <p data-nearby-category="education"><span>Malla Reddy Institute</span><b>4.6 km</b></p>
                <p data-nearby-category="landmarks"><span>Indian Air Force Academy</span><b>6.6 km</b></p>
                <p data-nearby-category="work"><span>Tech Mahindra</span><b>8.4 km</b></p>
                <p data-nearby-category="healthcare"><span>Malla Reddy Narayana Hospital</span><b>9.5 km</b></p>
                <p data-nearby-category="work"><span>Kandlakoya IT Park</span><b>14.8 km</b></p>
            </div>
        </div>
        <a class="location__map-card" href="https://maps.app.goo.gl/qcv8bTgYm1d86D1z9" target="_blank" rel="noopener" aria-label="Open Arcadia Premium location on Google Maps">
            <span class="location__pin" aria-hidden="true"></span>
            <span class="location__map-copy">
                <small>Google Maps Location</small>
                <strong>Arcadia Premium</strong>
                <em>Dundigal, Hyderabad</em>
            </span>
            <span class="location__map-action">Open verified location link ↗</span>
        </a>
    </section>

    <footer class="site-footer">
        <div class="site-footer__top">
            <div>
                <h3>Corporate Office</h3>
                <p>Plot No.797, 3rd floor, AARKA PRIME, Rd Number 36,<br>Jubilee Hills, Hyderabad, Telangana 500034.</p>
            </div>
            <div>
                <h3>Site Address</h3>
                <p>Praneeth Pranav Arcadia Premium,<br>Dundigal, Hyderabad, Telangana.</p>
            </div>
            <div>
                <h3>Contact Us</h3>
                <p>E-mail Id : <a href="mailto:sales@praneeth.com">sales@praneeth.com</a><br><a class="site-footer__phone" href="tel:+918099972972">Phone:+91 80999 72972</a></p>
            </div>
            <div>
                <h3>Follow Us</h3>
                <div class="site-footer__social" aria-label="Praneeth Group social media links">
                    <a class="social-icon social-icon--instagram" href="https://www.instagram.com/praneethgroup/" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17.2" cy="6.8" r="1"></circle></svg></a>
                    <a class="social-icon social-icon--facebook" href="https://www.facebook.com/praneethgroup/" target="_blank" rel="noopener" aria-label="Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.2 8.3V6.9c0-.7.5-1.1 1.2-1.1h1.7V3h-2.5c-2.7 0-4.1 1.6-4.1 4v1.3H8v3h2.5V21h3.2v-9.7h2.7l.5-3h-3.2Z"></path></svg></a>
                    <a class="social-icon social-icon--youtube" href="https://www.youtube.com/@PraneethGroupHyd" target="_blank" rel="noopener" aria-label="YouTube"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.6 7.2a3 3 0 0 0-2.1-2.1C17.6 4.6 12 4.6 12 4.6s-5.6 0-7.5.5a3 3 0 0 0-2.1 2.1A31.2 31.2 0 0 0 2 12a31.2 31.2 0 0 0 .4 4.8 3 3 0 0 0 2.1 2.1c1.9.5 7.5.5 7.5.5s5.6 0 7.5-.5a3 3 0 0 0 2.1-2.1A31.2 31.2 0 0 0 22 12a31.2 31.2 0 0 0-.4-4.8Z"></path><path d="m10 15.4 5.2-3.4L10 8.6v6.8Z" class="social-icon__cutout"></path></svg></a>
                    <a class="social-icon social-icon--linkedin" href="https://www.linkedin.com/company/praneeth-group/posts/?feedView=all" target="_blank" rel="noopener" aria-label="LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.1 8.9h3.2V21H5.1V8.9Zm1.6-5.9a1.9 1.9 0 1 1 0 3.8 1.9 1.9 0 0 1 0-3.8ZM10.7 8.9h3.1v1.7h.1c.4-.8 1.5-2 3.2-2 3.4 0 4 2.2 4 5.1V21h-3.2v-6.5c0-1.5 0-3.5-2.1-3.5s-2.4 1.7-2.4 3.4V21h-3.2V8.9Z"></path></svg></a>
                    <a class="social-icon social-icon--x" href="https://x.com/praneethgroup" target="_blank" rel="noopener" aria-label="X"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.4 10.5 21.8 2h-1.7l-6.4 7.3L8.6 2H2.7l7.8 11.1L2.7 22h1.7l6.9-7.8 5.5 7.8h5.9l-8.3-11.5Zm-2.4 2.8-.8-1.1L4.9 3.3h2.9l5 7 .8 1.1 6.7 9.4h-2.9l-5.4-7.5Z"></path></svg></a>
                </div>
            </div>
        </div>
        <div class="site-footer__bottom">
            <p>© 2026 Praneeth Pranav Arcadia Premium. All Rights Reserved.</p>
        </div>
    </footer>

    <div class="lightbox" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Image viewer">
        <button class="lightbox__close" type="button" aria-label="Close viewer">×</button>
        <div class="lightbox__stage"></div>
    </div>
    <div class="enquiry-modal" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="quick-enquiry-title">
        <div class="enquiry-modal__panel">
            <button class="enquiry-modal__close" type="button" aria-label="Close enquiry form">×</button>
            <p class="eyebrow">Quick Enquiry</p>
            <h2 id="quick-enquiry-title">Book a Site Visit</h2>
            <form class="enquiry__form enquiry__form--modal">
                <label><span>Name</span><input type="text" name="name" autocomplete="name" required></label>
                <label><span>Mobile Number</span><input type="tel" name="phone" autocomplete="tel" inputmode="tel" pattern="^[0-9]{10}$" required></label>
                <label><span>Email</span><input type="email" name="email" autocomplete="email" required></label>
                <label><span>Villa Type</span><input type="text" name="flat" value="Arcadia Premium Villas" required></label>
                <label class="enquiry__message"><span>Message</span><textarea name="message" rows="3"></textarea></label>
                <button class="button button--gold" type="submit" name="submit">Request a callback</button><p class="form-status" role="status" aria-live="polite"></p>
            </form>
        </div>
    </div>
`;
