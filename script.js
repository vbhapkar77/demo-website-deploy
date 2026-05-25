(() => {
  const toggle = document.querySelector(".nav__toggle");
  const links = document.getElementById("nav-links");

  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    links.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }),
    );
  }

  document.querySelectorAll('.faq__item').forEach((item) => {
    item.addEventListener("toggle", () => {
      if (!item.open) return;
      document
        .querySelectorAll(".faq__item[open]")
        .forEach((o) => o !== item && o.removeAttribute("open"));
    });
  });
})();
