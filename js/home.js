/* ==========================================================================
   HOME PAGE — ELEVATED INTERACTIVE CONTROLS (home.js)
   ==========================================================================
   Powers:
   1. Centered 3-Circle Product Category Showcase Carousel
   2. Interactive Capabilities Selector + Floating Spec Readout Card
   ========================================================================== */

(function () {
  "use strict";

  const CATEGORY_SLIDES = [
    {
      id: "crates",
      title: "Industrial Crates",
      eyebrow: "Product Line (04)",
      summary: "Ventilated folding & attached-lid HDPE crates built for rapid warehouse turnover.",
      img: "assets/images/prod-crate-ventilated.png",
      alt: "Ventilated folding perforated HDPE industrial plastic crate",
      href: "products.html?category=crates"
    },
    {
      id: "containers",
      title: "Storage Containers",
      eyebrow: "Product Line (04)",
      summary: "Stack-and-nest distribution totes & matte HDPE packs for retail and bulk trade.",
      img: "assets/images/prod-crate-stack.png",
      alt: "Heavy-duty grey stack-and-nest HDPE industrial storage totes",
      href: "products.html?category=containers"
    },
    {
      id: "buckets",
      title: "Buckets & Drums",
      eyebrow: "Product Line (04)",
      summary: "Tamper-evident PP pails & bulk HMW-HDPE containment for paints, chemicals & food.",
      img: "assets/images/prod-bucket-pail.png",
      alt: "Unbranded 20L tamper-evident polypropylene utility bucket",
      href: "products.html?category=buckets"
    },
    {
      id: "custom",
      title: "Custom Moulding",
      eyebrow: "Product Line (04)",
      summary: "Multi-cavity OEM moulded components & structural flat-deck HDPE warehouse pallets.",
      img: "assets/images/prod-pallet-single.png",
      alt: "Heavy-duty charcoal and blue structural HDPE warehouse pallet",
      href: "products.html?category=custom"
    }
  ];

  const CAPABILITY_SPECS = {
    injection: {
      caption: "01/04 — High-tonnage repeatable presses for crates, pails, pallets & housings.",
      badge: "BP-CRT-101 · Line 01",
      title: "Injection Moulding",
      img: "assets/images/prod-crate-ventilated.png",
      alt: "Injection moulded ventilated HDPE crate",
      press: "180T – 1,200T (Placeholder)",
      resins: "HDPE · PP · Copolymer",
      tolerance: "±0.20 mm Nominal (Sample)",
      moq: "200 – 50,000+ pcs / run",
      ctaHref: "products.html?category=crates",
      ctaLabel: "Browse Injection Lines"
    },
    blow: {
      caption: "02/04 — Parison-controlled blow moulding for liquid packs, drums & IBC liners.",
      badge: "BP-CNT-202 · Line 02",
      title: "Blow Moulding",
      img: "assets/images/prod-container-hdpe.png",
      alt: "Blow moulded matte white square HDPE container",
      press: "Accumulation & Continuous Heads",
      resins: "HMW-HDPE · Virgin HDPE",
      tolerance: "100% Inline Leak Check",
      moq: "100 – 15,000+ pcs / run",
      ctaHref: "products.html?category=buckets",
      ctaLabel: "Browse Containment Lines"
    },
    tooling: {
      caption: "03/04 — DFM engineering, multi-cavity steel moulds & OEM contract scheduling.",
      badge: "BP-CST-401 · Line 03",
      title: "Custom Tooling & OEM",
      img: "assets/images/prod-moulded-parts.png",
      alt: "Twin cavity injection moulded black OEM parts on runner",
      press: "CAD STEP/IGES & T1 Samples",
      resins: "ABS · Nylon · PP · HDPE",
      tolerance: "±0.15 mm Precision Class",
      moq: "500 – 1,000+ pcs (Sample MOQ)",
      ctaHref: "contact.html?product=bp-401#quote",
      ctaLabel: "Discuss Custom Mould"
    },
    compounding: {
      caption: "04/04 — Custom masterbatch dosing, UV stabilisation & virgin/recycled balancing.",
      badge: "QA-RESIN · Line 04",
      title: "Resin & Colour Blending",
      img: "assets/images/prod-crate-lidded.png",
      alt: "Slate grey colour-matched attached-lid storage tote",
      press: "Gravimetric Auto-Dosing",
      resins: "UV-8 · Food-Grade · Anti-Static",
      tolerance: "Custom Shade Match on MOQ",
      moq: "Embossing & Pad Print Ready",
      ctaHref: "contact.html#quote",
      ctaLabel: "Request Material Spec"
    }
  };

  function triggerSwap(el) {
    if (!el) return;
    el.classList.remove("is-swapping");
    void el.offsetWidth;
    el.classList.add("is-swapping");
  }

  function initCategoryCarousel() {
    const mainImg = document.querySelector("[data-home-cat-main-img]");
    const prevPeekImg = document.querySelector("[data-home-cat-prev-img]");
    const nextPeekImg = document.querySelector("[data-home-cat-next-img]");
    const titleEl = document.querySelector("[data-home-cat-title]");
    const summaryEl = document.querySelector("[data-home-cat-summary]");
    const countEl = document.querySelector("[data-home-cat-index]");
    const progressEl = document.querySelector("[data-home-cat-progress]");
    const linkEl = document.querySelector("[data-home-cat-link]");
    const thumbBtns = Array.from(document.querySelectorAll("[data-home-cat-thumb]"));
    const prevBtn = document.querySelector("[data-home-cat-prev]");
    const nextBtn = document.querySelector("[data-home-cat-next]");

    if (!mainImg || thumbBtns.length === 0) return;

    let activeIndex = 0;

    const renderSlide = (idx) => {
      const len = CATEGORY_SLIDES.length;
      activeIndex = ((idx % len) + len) % len;
      const slide = CATEGORY_SLIDES[activeIndex];
      const prevSlide = CATEGORY_SLIDES[(activeIndex - 1 + len) % len];
      const nextSlide = CATEGORY_SLIDES[(activeIndex + 1) % len];

      mainImg.src = slide.img;
      mainImg.alt = slide.alt;
      triggerSwap(mainImg);

      if (prevPeekImg) {
        prevPeekImg.src = prevSlide.img;
        prevPeekImg.alt = prevSlide.title;
      }
      if (nextPeekImg) {
        nextPeekImg.src = nextSlide.img;
        nextPeekImg.alt = nextSlide.title;
      }
      if (titleEl) titleEl.textContent = slide.title;
      if (summaryEl) summaryEl.textContent = slide.summary;
      if (countEl) countEl.textContent = `0${activeIndex + 1} / 0${len}`;
      if (progressEl) progressEl.style.width = `${((activeIndex + 1) / len) * 100}%`;
      if (linkEl) linkEl.setAttribute("href", slide.href);

      thumbBtns.forEach((btn, i) => {
        btn.setAttribute("aria-selected", String(i === activeIndex));
      });
    };

    thumbBtns.forEach((btn, idx) => {
      btn.addEventListener("click", () => renderSlide(idx));
    });

    if (prevBtn) prevBtn.addEventListener("click", () => renderSlide(activeIndex - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => renderSlide(activeIndex + 1));

    const prevPeekLink = document.querySelector("[data-home-cat-peek-prev]");
    const nextPeekLink = document.querySelector("[data-home-cat-peek-next]");
    if (prevPeekLink) prevPeekLink.addEventListener("click", () => renderSlide(activeIndex - 1));
    if (nextPeekLink) nextPeekLink.addEventListener("click", () => renderSlide(activeIndex + 1));
  }

  function initCapabilitiesShowcase() {
    const tabList = document.querySelector("[data-home-cap-tabs]");
    if (!tabList) return;

    const tabs = Array.from(tabList.querySelectorAll("[data-home-cap-tab]"));
    const captionEl = document.querySelector("[data-home-cap-caption]");
    const imgEl = document.querySelector("[data-home-cap-img]");
    const badgeEl = document.querySelector("[data-home-cap-badge]");
    const titleEl = document.querySelector("[data-home-cap-title]");
    const pressEl = document.querySelector("[data-home-cap-press]");
    const resinsEl = document.querySelector("[data-home-cap-resins]");
    const tolEl = document.querySelector("[data-home-cap-tol]");
    const moqEl = document.querySelector("[data-home-cap-moq]");
    const ctaEl = document.querySelector("[data-home-cap-cta]");
    const ctaTextEl = document.querySelector("[data-home-cap-cta-text]");

    if (tabs.length === 0 || !imgEl) return;

    const activate = (tab, shouldFocus) => {
      const key = tab.getAttribute("data-home-cap-tab");
      const spec = CAPABILITY_SPECS[key];
      if (!spec) return;

      tabs.forEach((t) => {
        const active = t === tab;
        t.setAttribute("aria-selected", String(active));
        t.setAttribute("tabindex", active ? "0" : "-1");
      });

      if (captionEl) captionEl.textContent = spec.caption;
      imgEl.src = spec.img;
      imgEl.alt = spec.alt;
      triggerSwap(imgEl);

      if (badgeEl) badgeEl.textContent = spec.badge;
      if (titleEl) titleEl.textContent = spec.title;
      if (pressEl) pressEl.textContent = spec.press;
      if (resinsEl) resinsEl.textContent = spec.resins;
      if (tolEl) tolEl.textContent = spec.tolerance;
      if (moqEl) moqEl.textContent = spec.moq;
      if (ctaEl) ctaEl.setAttribute("href", spec.ctaHref);
      if (ctaTextEl) ctaTextEl.textContent = spec.ctaLabel;

      if (shouldFocus) tab.focus();
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activate(tab, false));
      tab.addEventListener("keydown", (event) => {
        let nextIndex = null;
        if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
        else if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") nextIndex = 0;
        else if (event.key === "End") nextIndex = tabs.length - 1;

        if (nextIndex !== null) {
          event.preventDefault();
          activate(tabs[nextIndex], true);
        }
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initCategoryCarousel();
    initCapabilitiesShowcase();
  });
})();
