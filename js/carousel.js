const carousel = document.querySelector(".carousel");
const lightbox = document.querySelector(".lightbox");

if (carousel && lightbox) {
    const track = carousel.querySelector(".carousel_track");
    const slides = [...track.children];
    const dotsBox = carousel.querySelector(".carousel_dots");
    const lightboxImg = lightbox.querySelector("img");
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const DELAY = 5000; // ms per slide

    let current = 0;  // slide showing in the carousel
    let shown = 0;    // slide showing in the lightbox
    let timer = null;
    let hovered = false;
    let onScreen = false;

    // one orb per slide, so adding a screenshot only means adding one <button> in the HTML
    const dots = slides.map((slide, i) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "carousel_dot";
        dot.setAttribute("aria-label", `Show screenshot ${i + 1} of ${slides.length}`);
        dot.addEventListener("click", () => {
            goTo(i);
            restartTimer();
        });
        dotsBox.append(dot);
        return dot;
    });

    function goTo(i, instant = false) {
        track.scrollTo({ left: i * track.clientWidth, behavior: instant || reduceMotion ? "instant" : "smooth" });
    }

    // works out which slide is showing, whether it got there by swipe, orb, timer or lightbox
    const slideIO = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            current = slides.indexOf(entry.target);
            dots.forEach((dot, j) => dot.setAttribute("aria-current", j === current));
        });
    }, { root: track, threshold: 0.6 });
    slides.forEach((slide) => slideIO.observe(slide));

    // only auto-rotate when it's on screen, not being hovered/touched, and the lightbox is closed
    function restartTimer() {
        clearInterval(timer);
        timer = null;
        if (reduceMotion || hovered || !onScreen || lightbox.open) return;
        timer = setInterval(() => goTo((current + 1) % slides.length), DELAY);
    }

    carousel.addEventListener("pointerenter", () => { hovered = true; restartTimer(); });
    carousel.addEventListener("pointerleave", () => { hovered = false; restartTimer(); });
    carousel.addEventListener("focusin", () => { hovered = true; restartTimer(); });
    carousel.addEventListener("focusout", () => { hovered = false; restartTimer(); });

    new IntersectionObserver(([entry]) => {
        onScreen = entry.isIntersecting;
        restartTimer();
    }, { threshold: 0.5 }).observe(carousel);

    /* ---------- lightbox ---------- */

    // shows slide i in the lightbox (wrapping around at either end)
    function showInLightbox(i) {
        shown = (i + slides.length) % slides.length;
        const img = slides[shown].querySelector("img");
        lightboxImg.src = img.currentSrc || img.src;
        lightboxImg.alt = img.alt;
        if (!reduceMotion && lightbox.open) {
            lightboxImg.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200 });
        }
        // keep the carousel underneath in step, so closing lands on the same screenshot
        goTo(shown, true);
    }

    slides.forEach((slide, i) => {
        slide.addEventListener("click", () => {
            showInLightbox(i);
            lightbox.showModal();
            restartTimer();
        });
    });

    lightbox.querySelector(".lightbox_prev").addEventListener("click", () => showInLightbox(shown - 1));
    lightbox.querySelector(".lightbox_next").addEventListener("click", () => showInLightbox(shown + 1));

    // keyboard: left/right arrows (Esc closes on its own)
    lightbox.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") showInLightbox(shown - 1);
        if (e.key === "ArrowRight") showInLightbox(shown + 1);
    });

    // phones: swipe left/right on the enlarged image
    let touchX = null;
    lightbox.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
    lightbox.addEventListener("touchend", (e) => {
        if (touchX === null) return;
        const dx = e.changedTouches[0].clientX - touchX;
        touchX = null;
        if (Math.abs(dx) > 40) showInLightbox(shown + (dx < 0 ? 1 : -1));
    });

    // clicking the dark backdrop closes it (only the <dialog> itself, not the image or arrows)
    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) lightbox.close();
    });
    lightbox.addEventListener("close", restartTimer);
}
