/**
 * Arcadia Premium page interactions: menu, tabs, gallery, lightbox, zoom and enquiry forms.
 * Returns a cleanup function that puts the page back to its starting state.
 * @param {HTMLElement} page
 * @param {string} whatsapp digits only, with country code
 * @param {string} project name used in the WhatsApp message
 * @returns {() => void}
 */
export function startArcadia(page, whatsapp, project) {
    const original = page.innerHTML;
    const listeners = new AbortController();
    const { signal } = listeners;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const menuToggle = page.querySelector('.menu-toggle');
    const heroMenu = page.querySelector('.hero-menu');
    if (menuToggle && heroMenu) {
        const setMenu = (open) => {
            page.classList.toggle('is-menu-open', open);
            menuToggle.setAttribute('aria-expanded', String(open));
        };
        menuToggle.addEventListener('click', () => setMenu(!page.classList.contains('is-menu-open')));
        heroMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
        document.addEventListener('click', (event) => {
            if (!page.classList.contains('is-menu-open')) return;
            if (menuToggle.contains(event.target) || heroMenu.contains(event.target)) return;
            setMenu(false);
        }, { signal });
        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') setMenu(false);
        }, { signal });
    }

    // Section links scroll without adding browser-history entries: Next.js does not track plain "#" links,
    // so the Back button would otherwise fail to bring visitors back to this page.
    document.addEventListener('click', (event) => {
        if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.button) return;
        const path = event.composedPath();
        const link = path.find((node) => node instanceof HTMLAnchorElement);
        const ours = path.includes(page) || path.some((node) => node instanceof HTMLElement && node.classList.contains('sitechat-host'));
        if (!link || !ours || !link.hash || link.origin !== location.origin || link.pathname !== location.pathname) return;
        const target = link.hash === '#arcadia-top' ? page : page.querySelector(link.hash);
        if (!target) return;
        event.preventDefault();
        if (target === page) window.scrollTo({ top: 0 }); else target.scrollIntoView();
        window.history.replaceState(window.history.state, '', link.hash);
    }, { signal });

    // Reveal content only when it is near the viewport.
    const revealItems = page.querySelectorAll('.reveal-on-scroll, .image-reveal');
    if ('IntersectionObserver' in window && !reducedMotion) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -7% 0px' });
        revealItems.forEach((item) => revealObserver.observe(item));
    } else {
        revealItems.forEach((item) => item.classList.add('is-visible'));
    }

    // Subtle snapshot number animation.
    const counters = page.querySelectorAll('[data-count]');
    const animateCounter = (element) => {
        const target = Number(element.dataset.count);
        const suffix = element.dataset.suffix || '';
        const duration = 1100;
        const start = performance.now();
        const tick = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            element.textContent = Math.round(target * eased) + suffix;
            if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    };
    if ('IntersectionObserver' in window && !reducedMotion) {
        const countObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.6 });
        counters.forEach((counter) => countObserver.observe(counter));
    } else {
        counters.forEach((counter) => { counter.textContent = counter.dataset.count + (counter.dataset.suffix || ''); });
    }

    // Keep sticky navigation in sync with the visible section.
    const navLinks = Array.from(page.querySelectorAll('.section-nav a[href^="#"]'));
    const navTargets = navLinks.map((link) => page.querySelector(link.getAttribute('href'))).filter(Boolean);
    if ('IntersectionObserver' in window) {
        const sectionObserver = new IntersectionObserver((entries) => {
            const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
            if (!visible) return;
            navLinks.forEach((link) => link.classList.toggle('is-active', link.getAttribute('href') === '#' + visible.target.id));
        }, { rootMargin: '-18% 0px -64% 0px', threshold: [0, 0.15, 0.4] });
        navTargets.forEach((section) => sectionObserver.observe(section));
    }

    // Pointer-driven 3D tilt for the villa showcase.
    const tiltScene = page.querySelector('[data-tilt-scene]');
    if (tiltScene && !reducedMotion && window.matchMedia('(pointer: fine)').matches) {
        tiltScene.addEventListener('pointermove', (event) => {
            const rect = tiltScene.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;
            tiltScene.style.setProperty('--tilt-x', (y * -7).toFixed(2) + 'deg');
            tiltScene.style.setProperty('--tilt-y', (x * 9).toFixed(2) + 'deg');
        });
        tiltScene.addEventListener('pointerleave', () => {
            tiltScene.style.setProperty('--tilt-x', '0deg');
            tiltScene.style.setProperty('--tilt-y', '0deg');
        });
    }

    // Villa configuration content.
    const configuration = page.querySelector('.configuration');
    if (configuration) {
        let configurationData = {};
        try { configurationData = JSON.parse(configuration.dataset.configurations || '{}'); } catch (error) { configurationData = {}; }
        const tabs = configuration.querySelectorAll('[data-config]');
        const updateConfiguration = (size) => {
            const config = configurationData[size];
            if (!config) return;
            configuration.querySelectorAll('[data-field]').forEach((field) => {
                const key = field.dataset.field;
                if (!config[key]) return;
                if (key === 'plan' && field.tagName === 'IMG') {
                    field.src = config[key];
                    field.alt = size + ' square yard east-facing villa floor plan';
                } else {
                    field.textContent = config[key];
                }
            });
            tabs.forEach((tab) => tab.setAttribute('aria-selected', String(tab.dataset.config === size)));
        };
        tabs.forEach((tab) => tab.addEventListener('click', () => updateConfiguration(tab.dataset.config)));
    }

    // Gallery filtering.
    const filterButtons = page.querySelectorAll('[data-filter]');
    const galleryItems = page.querySelectorAll('.gallery__item');
    const galleryTrack = page.querySelector('.gallery__grid');
    const galleryNext = page.querySelector('[data-gallery-next]');
    const applyGalleryFilter = (filter) => {
        galleryItems.forEach((item) => { item.hidden = item.dataset.category !== filter; });
        if (galleryTrack) galleryTrack.scrollTo({ left: 0, behavior: 'smooth' });
    };
    const activeGalleryFilter = page.querySelector('.gallery__filters .is-active')?.dataset.filter || 'villas';
    applyGalleryFilter(activeGalleryFilter);
    filterButtons.forEach((button) => button.addEventListener('click', () => {
        const filter = button.dataset.filter;
        filterButtons.forEach((item) => item.classList.toggle('is-active', item === button));
        applyGalleryFilter(filter);
    }));
    const moveGallery = () => {
        if (!galleryTrack) return;
        const visibleItems = Array.from(galleryItems).filter((item) => !item.hidden);
        const firstItem = visibleItems[0];
        const styles = getComputedStyle(galleryTrack);
        const gap = parseFloat(styles.columnGap || styles.gap || '0') || 0;
        const step = firstItem ? firstItem.getBoundingClientRect().width + gap : 420;
        const maxScroll = galleryTrack.scrollWidth - galleryTrack.clientWidth - 8;
        galleryTrack.scrollTo({ left: galleryTrack.scrollLeft >= maxScroll ? 0 : galleryTrack.scrollLeft + step, behavior: 'smooth' });
    };
    galleryNext?.addEventListener('click', moveGallery);

    // Nearby location category filtering.
    const nearby = page.querySelector('[data-location-nearby]');
    if (nearby) {
        const nearbyButtons = nearby.querySelectorAll('[data-nearby-filter]');
        const nearbyPlaces = nearby.querySelectorAll('[data-nearby-category]');
        nearbyButtons.forEach((button) => button.addEventListener('click', () => {
            const filter = button.dataset.nearbyFilter;
            nearbyButtons.forEach((item) => item.classList.toggle('is-active', item === button));
            nearbyPlaces.forEach((place) => {
                place.hidden = filter !== 'all' && place.dataset.nearbyCategory !== filter;
            });
        }));
    }

    // Shared accessible lightbox for gallery, floor plan, and master plan.
    const lightbox = page.querySelector('.lightbox');
    const lightboxStage = page.querySelector('.lightbox__stage');
    const closeButton = page.querySelector('.lightbox__close');
    let lastFocused = null;
    const openLightbox = (content) => {
        if (!lightbox || !lightboxStage || !content) return;
        lastFocused = document.activeElement;
        lightboxStage.replaceChildren(content);
        lightbox.classList.add('is-open');
        lightbox.setAttribute('aria-hidden', 'false');
        document.documentElement.style.overflow = 'hidden';
        closeButton.focus();
    };
    const closeLightbox = () => {
        if (!lightbox) return;
        lightbox.classList.remove('is-open');
        lightbox.setAttribute('aria-hidden', 'true');
        lightboxStage.replaceChildren();
        document.documentElement.style.overflow = '';
        if (lastFocused) lastFocused.focus();
    };
    page.querySelectorAll('.gallery__item[data-image]').forEach((item) => item.addEventListener('click', () => {
        const image = new Image();
        image.src = item.dataset.image;
        image.alt = item.querySelector('img')?.alt || project + ' gallery image';
        openLightbox(image);
    }));
    page.querySelectorAll('[data-lightbox-open]').forEach((button) => button.addEventListener('click', () => {
        const source = page.querySelector('#' + button.dataset.lightboxOpen);
        if (source) openLightbox(source.cloneNode(true));
    }));
    closeButton?.addEventListener('click', closeLightbox);
    lightbox?.addEventListener('click', (event) => { if (event.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && lightbox?.classList.contains('is-open')) closeLightbox(); }, { signal });

    // Open the hero enquiry form without moving away from the banner.
    const enquiryModal = page.querySelector('.enquiry-modal');
    const enquiryOpen = page.querySelector('[data-enquiry-modal-open]');
    const enquiryClose = page.querySelector('.enquiry-modal__close');
    const openEnquiryModal = () => {
        if (!enquiryModal) return;
        enquiryModal.classList.add('is-open');
        enquiryModal.setAttribute('aria-hidden', 'false');
        document.documentElement.style.overflow = 'hidden';
        enquiryModal.querySelector('input[name="name"]')?.focus();
    };
    const closeEnquiryModal = () => {
        if (!enquiryModal) return;
        enquiryModal.classList.remove('is-open');
        enquiryModal.setAttribute('aria-hidden', 'true');
        document.documentElement.style.overflow = '';
        enquiryOpen?.focus();
    };
    enquiryOpen?.addEventListener('click', openEnquiryModal);
    enquiryClose?.addEventListener('click', closeEnquiryModal);
    enquiryModal?.addEventListener('click', (event) => { if (event.target === enquiryModal) closeEnquiryModal(); });
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && enquiryModal?.classList.contains('is-open')) closeEnquiryModal(); }, { signal });

    // Master-plan zoom, deliberately bounded for touch and desktop usability.
    const masterPlan = page.querySelector('.master-plan__placeholder');
    let planZoom = 1;
    page.querySelectorAll('[data-zoom]').forEach((button) => button.addEventListener('click', () => {
        planZoom += button.dataset.zoom === 'in' ? 0.15 : -0.15;
        planZoom = Math.min(1.75, Math.max(1, planZoom));
        masterPlan?.style.setProperty('--plan-zoom', planZoom.toFixed(2));
    }));

    // Enquiries open WhatsApp with the details filled in, like the other forms on this site.
    page.querySelectorAll('.enquiry__form').forEach((form) => form.addEventListener('submit', (event) => {
        event.preventDefault();
        const data = new FormData(form);
        const value = (key) => String(data.get(key) ?? '').trim();
        const lines = [['Name', 'name'], ['Mobile', 'phone'], ['Email', 'email'], ['Interested in', 'flat'], ['Message', 'message']]
            .filter(([, key]) => value(key)).map(([label, key]) => label + ': ' + value(key));
        const text = 'Hello, I would like to know more about ' + project + '.\n\n' + lines.join('\n');
        const url = 'https://wa.me/' + whatsapp + '?text=' + encodeURIComponent(text);
        window.open(url, '_blank', 'noopener,noreferrer');
        const status = form.querySelector('.form-status');
        if (status) {
            const link = document.createElement('a');
            link.href = url; link.target = '_blank'; link.rel = 'noopener noreferrer';
            link.textContent = 'Open WhatsApp again';
            link.style.textDecoration = 'underline';
            status.replaceChildren('WhatsApp should have opened with your details. Please tap Send to reach our team. ', link);
        }
    }));

    return () => {
        listeners.abort();
        document.documentElement.style.overflow = '';
        page.classList.remove('is-menu-open');
        page.innerHTML = original;
    };
}
