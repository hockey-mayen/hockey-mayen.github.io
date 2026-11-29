// Optionale Bildergalerien: native Wischbedienung, ergänzt um Tasten und Status.
(() => {
    function create(entry, { hero = false } = {}) {
        const images = (Array.isArray(entry.images) ? entry.images : []).map(value => {
            const item = typeof value === 'string' ? { src: value } : value;
            if (!item || typeof item !== 'object') return null;
            const src = ChronikContent.safeUrl(item.src, { image: true });
            if (!src) return null;
            const local = new URL(src);
            return { ...item, src: local.pathname + local.search + local.hash };
        }).filter(Boolean);
        if (!images.length) return null;

        const gallery = document.createElement('section');
        gallery.className = 'chronik-images chronik-gallery';
        gallery.setAttribute('aria-label', `Bilder zu ${ChronikContent.text(entry.headline)}`);
        gallery.setAttribute('aria-roledescription', 'Bilderkarussell');
        const viewport = document.createElement('div');
        viewport.className = 'chronik-gallery-viewport';
        const track = document.createElement('div');
        track.className = 'chronik-gallery-track';
        track.tabIndex = 0;
        track.setAttribute('role', 'group');
        track.setAttribute('aria-label', 'Bilder – mit den Pfeiltasten blättern oder wischen');

        images.forEach((item, index) => {
            const wrap = document.createElement('div');
            wrap.className = 'img-wrap';
            wrap.setAttribute('role', 'group');
            wrap.setAttribute('aria-roledescription', 'Folie');
            wrap.setAttribute('aria-label', `${index + 1} von ${images.length}`);
            const skeleton = document.createElement('div');
            skeleton.className = 'img-skeleton';
            skeleton.setAttribute('aria-hidden', 'true');
            const image = document.createElement('img');
            const smallSrc = ChronikContent.safeUrl(item.smallSrc, { image: true });
            if (smallSrc && item.width === 1600) {
                const localSmall = new URL(smallSrc);
                image.srcset = `${localSmall.pathname + localSmall.search} 800w, ${item.src} 1600w`;
                image.sizes = '(max-width: 600px) 100vw, (max-width: 1200px) calc(100vw - 80px), 1120px';
            }
            image.src = item.src;
            image.alt = ChronikContent.text(item.alt) || `Bild ${index + 1} zu ${ChronikContent.text(entry.headline)}`;
            if (Number.isInteger(item.width) && item.width > 0) image.width = item.width;
            if (Number.isInteger(item.height) && item.height > 0) image.height = item.height;
            image.loading = hero && index === 0 ? 'eager' : 'lazy';
            image.fetchPriority = hero && index === 0 ? 'high' : 'low';
            image.decoding = 'async';
            wrap.append(skeleton, image);
            track.appendChild(wrap);
        });
        viewport.appendChild(track);
        for (const [direction, label] of [['previous', 'Vorheriges Bild'], ['next', 'Nächstes Bild']]) {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = `chronik-gallery-arrow chronik-gallery-${direction}`;
            button.setAttribute('aria-label', label);
            const icon = document.createElement('span');
            icon.setAttribute('aria-hidden', 'true');
            icon.textContent = direction === 'previous' ? '‹' : '›';
            button.appendChild(icon);
            button.disabled = images.length < 2 || direction === 'previous';
            viewport.appendChild(button);
        }
        const status = document.createElement('p');
        status.className = 'chronik-gallery-status';
        status.setAttribute('role', 'status');
        status.setAttribute('aria-live', 'polite');
        status.setAttribute('aria-atomic', 'true');
        status.textContent = `Bild 1 von ${images.length}`;
        const controls = document.createElement('div');
        controls.className = 'chronik-gallery-controls';
        controls.appendChild(status);
        if (Number.isInteger(entry.imageAutoplay) && entry.imageAutoplay >= 4000
            && entry.imageAutoplay <= 20000 && images.length > 1) {
            gallery.dataset.autoplay = String(entry.imageAutoplay);
            const toggle = document.createElement('button');
            toggle.type = 'button';
            toggle.className = 'chronik-gallery-playback';
            toggle.dataset.state = 'playing';
            toggle.setAttribute('aria-label', 'Automatischen Bildwechsel pausieren');
            toggle.title = 'Automatischen Bildwechsel pausieren';
            const icon = document.createElement('span');
            icon.className = 'chronik-gallery-playback-icon';
            icon.setAttribute('aria-hidden', 'true');
            toggle.appendChild(icon);
            controls.appendChild(toggle);
        }
        gallery.append(viewport, controls);
        return gallery;
    }

    function enhance(root) {
        root.querySelectorAll('.chronik-gallery:not([data-gallery-ready])').forEach(gallery => {
            const track = gallery.querySelector('.chronik-gallery-track');
            const previous = gallery.querySelector('.chronik-gallery-previous');
            const next = gallery.querySelector('.chronik-gallery-next');
            const status = gallery.querySelector('.chronik-gallery-status');
            const count = track.children.length;
            track.querySelectorAll('img').forEach(image => {
                const done = () => image.closest('.img-wrap').classList.add(image.naturalWidth ? 'is-loaded' : 'is-error');
                if (image.complete) done();
                else {
                    image.addEventListener('load', done, { once: true });
                    image.addEventListener('error', done, { once: true });
                }
            });
            let current = 0;
            let scrollTimer;
            let autoplayTimer;
            const playback = gallery.querySelector('.chronik-gallery-playback');
            const delay = Number(gallery.dataset.autoplay);
            const motion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
            let enabled = Boolean(playback) && !motion?.matches;
            let inView = false;
            let hovered = false;
            let focused = false;
            const canRotate = () => enabled && inView && !hovered && !focused
                && !document.hidden && !motion?.matches && gallery.isConnected;
            const schedule = () => {
                clearTimeout(autoplayTimer);
                status.setAttribute('aria-live', enabled ? 'off' : 'polite');
                if (!playback) return;
                playback.disabled = Boolean(motion?.matches);
                const label = motion?.matches ? 'Automatischer Bildwechsel bei reduzierter Bewegung ausgeschaltet' : enabled
                    ? 'Automatischen Bildwechsel pausieren' : 'Automatischen Bildwechsel starten';
                playback.dataset.state = enabled ? 'playing' : 'paused';
                playback.setAttribute('aria-label', label);
                playback.title = label;
                gallery.dataset.autoplayState = canRotate() ? 'playing' : 'paused';
                if (canRotate()) {
                    autoplayTimer = setTimeout(() => {
                        if (canRotate()) move((current + 1) % count, true);
                    }, delay);
                }
            };
            const stop = () => {
                enabled = false;
                schedule();
            };
            const update = () => {
                if (!track.clientWidth) return;
                current = Math.max(0, Math.min(count - 1, Math.round(track.scrollLeft / track.clientWidth)));
                previous.disabled = current === 0;
                next.disabled = count < 2;
                const label = `Bild ${current + 1} von ${count}`;
                if (status.textContent !== label) status.textContent = label;
                schedule();
            };
            const move = (index, automatic = false) => {
                if (!automatic) stop();
                const target = Math.max(0, Math.min(count - 1, index));
                const wrap = current === count - 1 && target === 0;
                track.scrollTo({ left: target * track.clientWidth, behavior: motion?.matches || wrap ? 'instant' : 'smooth' });
            };
            previous.addEventListener('click', () => move(current - 1));
            next.addEventListener('click', () => move((current + 1) % count));
            track.addEventListener('keydown', event => {
                const positions = { ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: count - 1 };
                if (!(event.key in positions)) return;
                event.preventDefault();
                move(positions[event.key]);
            });
            track.addEventListener('scroll', () => {
                clearTimeout(autoplayTimer);
                clearTimeout(scrollTimer);
                scrollTimer = setTimeout(update, 120);
            }, { passive: true });
            if (playback) {
                playback.addEventListener('click', () => {
                    enabled = !enabled;
                    schedule();
                });
                gallery.addEventListener('pointerenter', event => {
                    if (event.pointerType !== 'mouse') return;
                    hovered = true;
                    schedule();
                });
                gallery.addEventListener('pointerleave', event => {
                    if (event.pointerType !== 'mouse') return;
                    hovered = false;
                    schedule();
                });
                gallery.addEventListener('focusin', event => {
                    focused = event.target !== playback;
                    if (focused) stop();
                    else schedule();
                });
                gallery.addEventListener('focusout', event => {
                    focused = gallery.contains(event.relatedTarget) && event.relatedTarget !== playback;
                    schedule();
                });
                track.addEventListener('pointerdown', stop, { passive: true });
                track.addEventListener('wheel', event => {
                    if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) stop();
                }, { passive: true });
                document.addEventListener('visibilitychange', schedule);
                motion?.addEventListener('change', () => {
                    if (motion.matches) enabled = false;
                    schedule();
                });
                if (window.IntersectionObserver) {
                    new IntersectionObserver(entries => {
                        inView = entries[0].isIntersecting && entries[0].intersectionRatio >= 0.5;
                        schedule();
                    }, { threshold: [0, 0.5] }).observe(gallery.querySelector('.chronik-gallery-viewport'));
                }
            }
            if (window.ResizeObserver) {
                let width = track.clientWidth;
                new ResizeObserver(() => {
                    if (width === track.clientWidth) return;
                    width = track.clientWidth;
                    track.scrollTo({ left: current * width, behavior: 'instant' });
                }).observe(track);
            }
            gallery.dataset.galleryReady = 'true';
            schedule();
            update();
        });
    }

    window.ChronikGallery = Object.freeze({ create, enhance });
})();
