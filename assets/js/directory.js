/**
 * BuildMath.site Directory Filter & Search
 * Supports /calculators/ and /guides/ static item filtering with URL query sync.
 */
(function () {
  function initDirectory(rootSelector, itemSelector) {
    const root = document.querySelector(rootSelector);
    if (!root) return;

    const tabs = Array.from(root.querySelectorAll("[data-filter-cat]"));
    const searchInput = root.querySelector("[data-filter-search]");
    const items = Array.from(root.querySelectorAll(itemSelector));
    const countEl = root.querySelector("[data-filter-count]");
    const emptyEl = root.querySelector("[data-filter-empty]");

    let activeCat = "all";
    let query = "";

    const params = new URLSearchParams(window.location.search);
    if (params.get("q") && searchInput) {
      query = params.get("q").trim().toLowerCase();
      searchInput.value = params.get("q").trim();
    }
    if (params.get("category")) {
      activeCat = params.get("category").trim();
    }

    function applyFilters() {
      let visible = 0;
      items.forEach((item) => {
        const itemCat = item.getAttribute("data-category") || "";
        const haystack = (item.getAttribute("data-search") || item.textContent || "").toLowerCase();
        const catOk = activeCat === "all" || itemCat === activeCat;
        const queryOk = !query || haystack.includes(query);
        const show = catOk && queryOk;
        item.hidden = !show;
        if (show) visible += 1;
      });

      tabs.forEach((tab) => {
        const isCurrent = tab.getAttribute("data-filter-cat") === activeCat;
        tab.setAttribute("aria-pressed", isCurrent ? "true" : "false");
      });

      if (countEl) {
        const raw = `${visible} ${visible === 1 ? "result" : "results"} shown`;
        countEl.textContent = window.BuildMathI18n ? window.BuildMathI18n.translateDynamic(raw) : raw;
      }
      if (emptyEl) {
        emptyEl.hidden = visible > 0;
      }
    }

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        activeCat = tab.getAttribute("data-filter-cat") || "all";
        applyFilters();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        query = searchInput.value.trim().toLowerCase();
        applyFilters();
      });
    }

    window.addEventListener("bm:lang-changed", applyFilters);

    applyFilters();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initDirectory("[data-directory='calculators']", "[data-calc-card]");
    initDirectory("[data-directory='guides']", "[data-guide-card]");
  });
})();
