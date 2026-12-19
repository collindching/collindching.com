// Filter buttons and an optional search box for any list on the page.
//   [data-filterable]      the wrapper
//   [data-filter="Money"]  a button ("" means all)
//   [data-tag="Money"]     an item in the list
//   [data-query]           the search box
//   [data-shown]           gets the number of visible items
//   [data-empty]           shown when nothing matches
function setup() {
  document
    .querySelectorAll<HTMLElement>("[data-filterable]:not([data-bound])")
    .forEach((root) => {
      root.dataset.bound = "true";
      const buttons = root.querySelectorAll<HTMLButtonElement>("[data-filter]");
      const items = root.querySelectorAll<HTMLElement>("[data-tag]");
      const query = root.querySelector<HTMLInputElement>("[data-query]");
      const shown = root.querySelector<HTMLElement>("[data-shown]");
      const empty = root.querySelector<HTMLElement>("[data-empty]");
      let active = "";

      const update = () => {
        const q = query?.value.trim().toLowerCase() ?? "";
        let count = 0;
        items.forEach((item) => {
          const match =
            (!active || item.dataset.tag === active) &&
            (!q || (item.textContent ?? "").toLowerCase().includes(q));
          item.hidden = !match;
          if (match) count++;
        });
        buttons.forEach((b) =>
          b.setAttribute("aria-pressed", String(b.dataset.filter === active)),
        );
        if (shown) shown.textContent = String(count);
        if (empty) empty.hidden = count > 0;
      };

      buttons.forEach((b) =>
        b.addEventListener("click", () => {
          active = active === b.dataset.filter ? "" : (b.dataset.filter ?? "");
          update();
        }),
      );
      query?.addEventListener("input", update);
      update(); // the browser may restore typed text when you go back
    });
}
document.addEventListener("astro:page-load", setup);
