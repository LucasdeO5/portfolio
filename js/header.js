const header = document.querySelector("header");
const update = () => header.classList.toggle("is-scrolled", scrollY > 8);
addEventListener("scroll", update, { passive: true });
update();
