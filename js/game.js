// ===== Game page: builds the page from GAMES (games-data.js) for project?id=<id> =====
(() => {
    const id = new URLSearchParams(location.search).get("id");
    const index = Math.max(0, GAMES.findIndex((g) => g.id === id));
    const game = GAMES[index];
    const $ = (sel) => document.querySelector(sel);
    const el = (tag, props = {}, kids = []) => {
        const node = Object.assign(document.createElement(tag), props);
        node.append(...kids);
        return node;
    };
    const hide = (node) => node.closest("[data-part]").remove();   // nothing to show: drop that part

    document.title = `${game.title} | Lucas de Oliveira`;

    // ---- hero ----
    const words = game.title.trim().split(/\s+/);
    const titleEnd = el("span", { className: "cs-title-end", textContent: words.pop() });
    $("[data-title]").textContent = words.length ? words.join(" ") + " " : "";
    $("[data-title]").after(titleEnd);
    $("[data-meta]").textContent = game.meta || "";
    $("[data-description]").textContent = game.description || "";
    const tags = $("[data-tags]");
    (game.tags || []).forEach((t) => tags.append(el("li", { textContent: t })));
    const github = $("[data-github]");
    if (game.github) { github.href = game.github; titleEnd.append(github); } else hide(github);
    const live = $("[data-live]");
    if (game.live) live.href = game.live; else hide(live);
    if (game.cover) {
        $("[data-cover]").src = game.cover;
        $("[data-cover]").alt = game.title;
    } else {
        hide($("[data-cover]"));
    }

    // ---- the stage under the hero: a playable game, a video, or a live demo (play.type) ----
    const frame = $("[data-play]");
    const play = game.play || {};
    const type = play.type || "game";
    if (type !== "game") frame.querySelectorAll(".cs-start, .cs-paused, .cs-fullscreen").forEach((n) => n.remove());
    if (type === "video") frame.querySelector(".cs-desktop-only").remove();   // videos play on phones too
    if (type === "video" && play.src) {
        // gameplay video: plays silently on a loop while it's on screen, with the usual video controls
        const { src, width = 1920, height = 1080, poster } = play;
        frame.classList.add("is-video");
        frame.style.aspectRatio = `${width} / ${height}`;
        const video = el("video", { src, poster: poster || "", muted: true, loop: true, playsInline: true, controls: true, preload: "none" });
        video.setAttribute("aria-label", `${game.title} gameplay`);
        frame.append(video);
        // plays while at least half of it is on screen; a pause the visitor makes themselves is kept
        const still = matchMedia("(prefers-reduced-motion: reduce)").matches;   // then it waits for Play
        let userPaused = false, autoPause = false;
        video.addEventListener("pause", () => { if (!autoPause) userPaused = true; autoPause = false; });
        video.addEventListener("play", () => { userPaused = false; });
        new IntersectionObserver(([e]) => {
            if (!e.isIntersecting) { if (!video.paused) { autoPause = true; video.pause(); } }
            else if (!still && !userPaused) video.play().catch(() => {});
        }, { threshold: .5 }).observe(frame);
    } else if (type === "demo" && play.url) {
        // live demo: a small page of its own, sized to whatever height it reports (see play/demos/).
        // Like games, it needs a desktop-sized window: phones get the poster and the "bigger screen" note.
        frame.classList.add("is-demo", "needs-desktop");
        const poster = play.poster || game.cover;
        if (poster) frame.style.backgroundImage = `url("${poster}")`;
        const note = frame.querySelector(".cs-desktop-only p");
        note.querySelector("strong").textContent = "Try it on a bigger screen";
        note.lastChild.textContent = "Open this page on a computer, or widen your window, to try the demo.";
        const small = matchMedia("(max-width: 889px)");
        let iframe = null;
        const mount = () => {                                                  // only load it on a big enough screen
            if (small.matches) { iframe?.remove(); iframe = null; return; }
            if (iframe) return;
            iframe = el("iframe", { src: play.url, title: `${game.title} demo`, loading: "lazy" });
            iframe.style.height = (play.height || 480) + "px";                  // until the demo reports its height
            frame.append(iframe);
        };
        mount();
        small.addEventListener("change", mount);
        addEventListener("message", (e) => {
            if (iframe && e.source === iframe.contentWindow && e.data?.type === "demo-height") iframe.style.height = Math.ceil(e.data.height) + "px";
        });
    } else if (type === "game" && play.url) {
        const { url, width = 1366, height = 768, poster } = play;
        frame.classList.add("is-game", "needs-desktop");
        if (poster) frame.style.backgroundImage = `url("${poster}")`;
        frame.style.aspectRatio = `${width} / ${height}`;
        let iframe = null;

        // fit the game's fixed canvas inside the frame (and inside the screen when fullscreen)
        const fit = () => {
            if (!iframe) return;
            const s = Math.min(frame.clientWidth / width, frame.clientHeight / height);
            iframe.style.transform = `translate(${(frame.clientWidth - width * s) / 2}px, ${(frame.clientHeight - height * s) / 2}px) scale(${s})`;
        };
        const start = () => {
            if (iframe) return;
            iframe = el("iframe", { src: url, title: game.title, width, height, allow: "fullscreen; autoplay; gamepad" });
            frame.append(iframe);
            frame.classList.add("is-playing");
            new ResizeObserver(fit).observe(frame);
            fit();
            iframe.addEventListener("load", () => iframe.focus());     // keyboard goes to the game, not the page
        };

        // fullscreen: real fullscreen where the browser allows it, otherwise fill the window (e.g. iPhone)
        const fsBtn = $("[data-fullscreen]");
        const small = matchMedia("(max-width: 889px)");
        const isFull = () => document.fullscreenElement === frame || frame.classList.contains("is-max");
        const update = () => {
            fsBtn.querySelector("span").textContent = isFull() ? "Exit fullscreen" : "Fullscreen";
            document.body.classList.toggle("no-scroll", frame.classList.contains("is-max"));
            fit();
            iframe?.focus();
        };
        const setFull = async (on) => {
            if (frame.classList.contains("is-paused")) resume();
            if (!on) {
                if (document.fullscreenElement) await document.exitFullscreen();
                frame.classList.remove("is-max");
            } else {
                try {
                    await frame.requestFullscreen();
                    await screen.orientation?.lock?.("landscape").catch(() => {});   // turns phones sideways where allowed (Android)
                } catch {
                    frame.classList.add("is-max");
                }
            }
            update();
        };
        fsBtn.addEventListener("click", () => { start(); setFull(!isFull()); });
        document.addEventListener("fullscreenchange", update);
        addEventListener("keydown", (e) => { if (e.key === "Escape" && frame.classList.contains("is-max")) setFull(false); });
        small.addEventListener("change", () => {
            if (!small.matches || !iframe) return;
            if (isFull()) setFull(false);
            iframe.remove();
            iframe = null;
            frame.classList.remove("is-playing", "is-paused");
        });
        update();

        // pause: when the game loses focus (a click elsewhere on the page) or scrolls mostly out of view,
        // hide it behind a "Paused" overlay. A hidden frame stops running, and picks up where it left off.
        const pause = () => {
            if (!iframe || isFull() || frame.classList.contains("is-paused")) return;
            frame.classList.add("is-paused");
            iframe.contentWindow.postMessage({ type: "game-pause" }, "*");     // lets the game stop its sound
        };
        const resume = () => {
            frame.classList.remove("is-paused");
            iframe.contentWindow.postMessage({ type: "game-resume" }, "*");
            iframe.focus();
        };
        addEventListener("focus", () => setTimeout(() => {          // focus came back to the page...
            if (!frame.contains(document.activeElement)) pause();      // ...and not to the game's own buttons
        }));
        new IntersectionObserver(([e]) => { if (!e.isIntersecting) pause(); }, { threshold: .4 }).observe(frame);
        $("[data-resume]").addEventListener("click", resume);

        $("[data-start]").addEventListener("click", start);
    } else {
        hide(frame);
    }

    const controls = $("[data-controls]");                     // already gone if the stage was hidden (no play)
    if (controls) {
        (game.controls || []).forEach(({ keys, action }) => {
            const li = el("li");
            keys.forEach((k, i) => { if (i) li.append(" or "); li.append(el("kbd", { textContent: k })); });
            li.append(" " + action);
            controls.append(li);
        });
        if (!controls.children.length) controls.remove();
    }

    // ---- what I did ----
    const roles = $("[data-roles]");
    (game.roles || []).forEach(({ label, text }) => roles.append(el("li", {}, [el("b", { textContent: label + ": " }), text])));
    if (!roles.children.length) hide(roles);

    // ---- highlights ----
    const feats = $("[data-highlights]");
    (game.highlights || []).forEach(({ title, text }) => feats.append(el("li", {}, [el("b", { textContent: title }), text])));
    if (!feats.children.length) hide(feats);

    // ---- screenshots ----
    const gallery = $("[data-screenshots]");
    (game.screenshots || []).forEach(({ src, caption = "" }) => gallery.append(
        el("figure", {}, [el("img", { src, alt: caption || game.title, loading: "lazy" }), el("figcaption", { textContent: caption })])));
    if (!gallery.children.length) hide(gallery);

    // ---- previous / next (wraps around the list) ----
    const link = (g, which) => {
        const a = $(`[data-${which}]`);
        a.href = `project?id=${g.id}`;
        a.style.backgroundImage = g.cover ? `url("${g.cover}")` : "";
        a.querySelector("h5").textContent = g.title;
    };
    if (GAMES.length > 2) {
        link(GAMES[(index - 1 + GAMES.length) % GAMES.length], "prev");
        link(GAMES[(index + 1) % GAMES.length], "next");
    } else if (GAMES.length === 2) {
        link(GAMES[1 - index], "next");          // only one other game: one card is enough
        $("[data-prev]").remove();
    } else {
        hide($("[data-prev]"));
    }
})();
