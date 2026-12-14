const checkpoints = [...document.querySelectorAll("main [data-stage]")];

if (checkpoints.length) {
    let queued = false;
    const updateStage = () => {
        queued = false;
        const scrollable = document.documentElement.scrollHeight - innerHeight;
        const progress = scrollable > 0 ? scrollY / scrollable : 1;
        const line = innerHeight * progress;
        let stage = "0";
        for (const point of checkpoints) {
            if (point.getBoundingClientRect().top < line) stage = point.dataset.stage;
        }
        if (document.body.dataset.stage !== stage) document.body.dataset.stage = stage;
    };
    addEventListener("scroll", () => {
        if (!queued) { queued = true; requestAnimationFrame(updateStage); }
    }, { passive: true });
    addEventListener("resize", updateStage);
    updateStage();
}

document.querySelectorAll("section[data-draw]").forEach((section) => {
    const drawIO = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
            section.classList.add("is-drawn");
        } else if (entry.boundingClientRect.top > 0) {
            section.classList.remove("is-drawn");
        }
    }, { rootMargin: "0px 0px -30% 0px" });

    drawIO.observe(section);
});