const socials = document.querySelector(".socials");
const slot = document.querySelector(".edu_socials");

if (socials && slot) {
    const home = socials.parentElement;          // where the sidebar normally lives
    const next = socials.nextElementSibling;     // so it goes back in the same spot
    const phone = matchMedia("(max-width: 889px)");
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    let docked = false;

    // FLIP: remember where each icon is, move the DOM, then animate from the old spot to the new one
    function move(toSlot, animate) {
        if (docked === toSlot) return;
        docked = toSlot;
        const icons = [...socials.children];
        const first = icons.map((a) => a.getBoundingClientRect());

        if (toSlot) slot.append(socials);
        else home.insertBefore(socials, next);
        socials.classList.toggle("is-docked", toSlot);

        if (!animate || calm.matches) return;
        icons.forEach((a, i) => {
            const last = a.getBoundingClientRect();
            a.animate(
                [{ transform: `translate(${first[i].left - last.left}px, ${first[i].top - last.top}px)` }, { transform: "none" }],
                { duration: 650, delay: i * 70, easing: "cubic-bezier(.3, .2, .3, 1)", fill: "backwards" }
            );
        });
    }

    const io = new IntersectionObserver(([entry]) => {
        if (phone.matches) return;
        if (entry.isIntersecting) move(true, true);
        else if (entry.boundingClientRect.top > 0) move(false, true);   // only undock when scrolling back up
    }, { rootMargin: "0px 0px -30% 0px" });

    function setMode() {
        if (phone.matches) move(true, false);
        else move(slot.getBoundingClientRect().top < innerHeight * .7, false);
    }

    setMode();
    phone.addEventListener("change", setMode);
    io.observe(slot);
}
