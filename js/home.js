/* ==========================================================================
   HOME PAGE — PAGE-SPECIFIC SCRIPT (home.js)
   ==========================================================================
   Powers the interactive Manufacturing Capabilities tab switcher.
   Shared header/menu/accordion/reveal behaviors are handled in js/common.js.
   ========================================================================== */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    const tabList = document.querySelector("[data-home-cap-tabs]");
    if (!tabList) return;

    const tabs = Array.from(tabList.querySelectorAll("[data-home-cap-tab]"));
    const panels = Array.from(document.querySelectorAll("[data-home-cap-panel]"));
    if (tabs.length === 0 || panels.length === 0) return;

    const activateTab = (targetTab, shouldFocus) => {
      const targetId = targetTab.getAttribute("aria-controls");

      tabs.forEach((tab) => {
        const isSelected = tab === targetTab;
        tab.setAttribute("aria-selected", String(isSelected));
        tab.setAttribute("tabindex", isSelected ? "0" : "-1");
      });

      panels.forEach((panel) => {
        panel.hidden = panel.id !== targetId;
      });

      if (shouldFocus) {
        targetTab.focus();
      }
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => {
        activateTab(tab, false);
      });

      tab.addEventListener("keydown", (event) => {
        let nextIndex = null;
        if (event.key === "ArrowRight") {
          nextIndex = (index + 1) % tabs.length;
        } else if (event.key === "ArrowLeft") {
          nextIndex = (index - 1 + tabs.length) % tabs.length;
        } else if (event.key === "Home") {
          nextIndex = 0;
        } else if (event.key === "End") {
          nextIndex = tabs.length - 1;
        }

        if (nextIndex !== null) {
          event.preventDefault();
          activateTab(tabs[nextIndex], true);
        }
      });
    });
  });
})();
