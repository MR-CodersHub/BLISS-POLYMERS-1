/* ==========================================================================
   PRODUCTS CATALOGUE — PAGE-SPECIFIC SCRIPT (products.js)
   ==========================================================================
   Category pill filtering, keyword search, smooth card re-entry animation,
   URL ?category= synchronization, and live visible product count.
   ========================================================================== */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    const filterButtons = Array.from(
      document.querySelectorAll("[data-category-filter]")
    );
    const cards = Array.from(document.querySelectorAll("[data-product-card]"));
    const searchInput = document.querySelector("[data-products-search]");
    const countEl = document.querySelector("[data-products-count]");
    const emptyEl = document.querySelector("[data-products-empty]");
    const resetButtons = Array.from(
      document.querySelectorAll("[data-products-reset]")
    );

    if (cards.length === 0) return;

    const validCategories = new Set(
      filterButtons.map((btn) => btn.getAttribute("data-category-filter"))
    );

    let activeCategory = "all";
    let searchTerm = "";

    const readInitialCategory = () => {
      try {
        const params = new URLSearchParams(window.location.search);
        const cat = (params.get("category") || "").trim().toLowerCase();
        if (cat && validCategories.has(cat)) {
          activeCategory = cat;
        }
      } catch {
        activeCategory = "all";
      }
    };

    const syncUrl = () => {
      try {
        const url = new URL(window.location.href);
        if (activeCategory === "all") {
          url.searchParams.delete("category");
        } else {
          url.searchParams.set("category", activeCategory);
        }
        window.history.replaceState({}, "", url.toString());
      } catch {
        // Ignore history restrictions on restricted origins
      }
    };

    const applyFilters = (animate) => {
      const query = searchTerm.trim().toLowerCase();
      let visibleCount = 0;

      filterButtons.forEach((btn) => {
        const cat = btn.getAttribute("data-category-filter");
        const isActive = cat === activeCategory;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });

      cards.forEach((card) => {
        const cardCat = (card.getAttribute("data-category") || "").toLowerCase();
        const haystack = (
          card.getAttribute("data-search-text") ||
          card.textContent ||
          ""
        ).toLowerCase();
        const matchesCat = activeCategory === "all" || cardCat === activeCategory;
        const matchesQuery = !query || haystack.includes(query);
        const show = matchesCat && matchesQuery;

        card.hidden = !show;
        if (show) {
          visibleCount += 1;
          if (animate) {
            card.style.animation = "none";
            void card.offsetWidth;
            card.style.animation = "";
          }
        }
      });

      if (countEl) {
        countEl.textContent = `Showing ${visibleCount} of ${cards.length} sample products`;
      }

      if (emptyEl) {
        emptyEl.hidden = visibleCount > 0;
      }
    };

    readInitialCategory();
    applyFilters(false);

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextCat = btn.getAttribute("data-category-filter") || "all";
        activeCategory = nextCat;
        applyFilters(true);
        syncUrl();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        searchTerm = searchInput.value;
        applyFilters(false);
      });
    }

    resetButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = "all";
        searchTerm = "";
        if (searchInput) searchInput.value = "";
        applyFilters(true);
        syncUrl();
      });
    });
  });
})();
