/* ==========================================================================
   HOME PAGE SCRIPT (home.js)
   ==========================================================================
   Powers:
   1. Centered Circular Category Orbit Showcase ([data-home-orbit])
   2. Segmented Manufacturing Capabilities Tabs ([data-bp-tabs])
   ========================================================================== */

(function () {
  "use strict";

  function initTabs() {
    document.querySelectorAll("[data-bp-tabs]").forEach((group) => {
      const tabs = Array.from(group.querySelectorAll('[role="tab"]'));
      const panels = tabs
        .map((t) => document.getElementById(t.getAttribute("aria-controls")))
        .filter(Boolean);

      const activate = (index) => {
        tabs.forEach((tab, idx) => {
          const selected = idx === index;
          tab.setAttribute("aria-selected", String(selected));
          tab.tabIndex = selected ? 0 : -1;
          if (panels[idx]) panels[idx].hidden = !selected;
        });
      };

      tabs.forEach((tab, idx) => {
        tab.addEventListener("click", () => activate(idx));
        tab.addEventListener("keydown", (event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            const next = (idx + 1) % tabs.length;
            activate(next);
            tabs[next].focus();
          } else if (event.key === "ArrowLeft") {
            event.preventDefault();
            const prev = (idx - 1 + tabs.length) % tabs.length;
            activate(prev);
            tabs[prev].focus();
          } else if (event.key === "Home") {
            event.preventDefault();
            activate(0);
            tabs[0].focus();
          } else if (event.key === "End") {
            event.preventDefault();
            const last = tabs.length - 1;
            activate(last);
            tabs[last].focus();
          }
        });
      });
    });
  }

  function initCategoryOrbit() {
    const root = document.querySelector("[data-home-orbit]");
    if (!root) return;

    const slides = [
      {
        src: "assets/images/prod-crate-ventilated.png",
        alt: "Ventilated folding perforated HDPE industrial plastic crate cutout",
        eyebrow: "Category (01 / Crates)",
        title: "Industrial Crates",
        desc: "Perforated folding and attached-lid HDPE crates designed for ergonomic stacking and high-frequency wholesale logistics.",
        href: "products.html?category=crates",
        ctaLabel: "Browse Crates"
      },
      {
        src: "assets/images/prod-crate-stack.png",
        alt: "Heavy-duty grey stack-and-nest HDPE industrial storage containers",
        eyebrow: "Category (02 / Containers)",
        title: "Storage Containers",
        desc: "Heavy-duty stackable and nestable totes plus modular HDPE containers for retail stockists and distribution centres.",
        href: "products.html?category=containers",
        ctaLabel: "Browse Containers"
      },
      {
        src: "assets/images/prod-bucket-pail.png",
        alt: "Unbranded 20L tamper-evident polypropylene utility bucket",
        eyebrow: "Category (03 / Buckets & Drums)",
        title: "Buckets & Drums",
        desc: "Tamper-evident copolymer PP pails and heavy-wall HMW-HDPE drums built for paints, lubricants, agro, and food processing.",
        href: "products.html?category=buckets",
        ctaLabel: "Browse Buckets & Drums"
      },
      {
        src: "assets/images/prod-pallet-single.png",
        alt: "Charcoal and blue structural 4-way entry HDPE warehouse pallet",
        eyebrow: "Category (04 / Custom & Pallets)",
        title: "Custom & Pallets",
        desc: "Client-specific OEM injection moulding contracts and structural flat-deck HDPE pallets built for rack and floor storage.",
        href: "products.html?category=custom",
        ctaLabel: "Browse Custom & Pallets"
      }
    ];

    const mainImg = root.querySelector("[data-orbit-main-img]");
    const leftImg = root.querySelector("[data-orbit-left-img]");
    const rightImg = root.querySelector("[data-orbit-right-img]");
    const eyebrowEl = root.querySelector("[data-orbit-eyebrow]");
    const titleEl = root.querySelector("[data-orbit-title]");
    const descEl = root.querySelector("[data-orbit-desc]");
    const linkEl = root.querySelector("[data-orbit-link]");
    const linkLabelEl = root.querySelector("[data-orbit-link-label]");
    const countEl = root.querySelector("[data-orbit-count]");
    const progressEl = root.querySelector("[data-orbit-progress]");
    const prevBtn = root.querySelector("[data-orbit-prev]");
    const nextBtn = root.querySelector("[data-orbit-next]");
    const sideLeftBtn = root.querySelector("[data-orbit-side-left]");
    const sideRightBtn = root.querySelector("[data-orbit-side-right]");
    const thumbs = Array.from(root.querySelectorAll("[data-orbit-thumb]"));

    let current = 0;

    const triggerSwap = (el) => {
      if (!el) return;
      el.classList.remove("is-swapping");
      void el.offsetWidth;
      el.classList.add("is-swapping");
    };

    const render = (index, animate) => {
      current = (index + slides.length) % slides.length;
      const prevIdx = (current - 1 + slides.length) % slides.length;
      const nextIdx = (current + 1) % slides.length;
      const active = slides[current];

      if (mainImg) {
        mainImg.src = active.src;
        mainImg.alt = active.alt;
        if (animate) triggerSwap(mainImg);
      }
      if (leftImg) {
        leftImg.src = slides[prevIdx].src;
        leftImg.alt = slides[prevIdx].alt;
      }
      if (rightImg) {
        rightImg.src = slides[nextIdx].src;
        rightImg.alt = slides[nextIdx].alt;
      }
      if (eyebrowEl) eyebrowEl.textContent = active.eyebrow;
      if (titleEl) titleEl.textContent = active.title;
      if (descEl) descEl.textContent = active.desc;
      if (linkEl) linkEl.setAttribute("href", active.href);
      if (linkLabelEl) linkLabelEl.textContent = active.ctaLabel;
      if (countEl) countEl.textContent = `0${current + 1} / 0${slides.length}`;
      if (progressEl) progressEl.style.width = `${((current + 1) / slides.length) * 100}%`;

      thumbs.forEach((btn, idx) => {
        const isCurrent = idx === current;
        btn.classList.toggle("is-active", isCurrent);
        btn.setAttribute("aria-pressed", String(isCurrent));
      });
    };

    if (prevBtn) prevBtn.addEventListener("click", () => render(current - 1, true));
    if (nextBtn) nextBtn.addEventListener("click", () => render(current + 1, true));
    if (sideLeftBtn) sideLeftBtn.addEventListener("click", () => render(current - 1, true));
    if (sideRightBtn) sideRightBtn.addEventListener("click", () => render(current + 1, true));
    thumbs.forEach((btn, idx) => btn.addEventListener("click", () => render(idx, true)));

    render(0, false);
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTabs();
    initCategoryOrbit();
  });
})();
