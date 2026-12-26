/* ==========================================================================
   PRODUCT DETAIL PAGE — PAGE-SPECIFIC SCRIPT (product-detail.js)
   ==========================================================================
   Reads ?id= (or ?product=) from URL, populates cutout/photo gallery,
   selectable sizes & variations, spec table, related products, WhatsApp link,
   and passes the selected product cleanly into quote.html?product=... .
   Requires js/products-data.js to be loaded first.
   ========================================================================== */

(function () {
  "use strict";

  const toSlug = (text) =>
    String(text || "")
      .toLowerCase()
      .replace(/&/g, " ")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

  const buildQuoteUrl = (product, variant) => {
    const params = new URLSearchParams();
    params.set("product", toSlug(product.name) || product.id);
    params.set("sku", product.id);
    if (variant && variant.id) {
      params.set("variant", variant.id);
    }
    return `quote.html?${params.toString()}`;
  };

  document.addEventListener("DOMContentLoaded", () => {
    const catalog = window.BLISS_CATALOG;
    if (!catalog) return;

    let requestedId = "";
    try {
      const urlParams = new URLSearchParams(window.location.search);
      requestedId = urlParams.get("id") || urlParams.get("product") || "";
    } catch {
      requestedId = "";
    }

    const product = catalog.getProductById(requestedId);
    let selectedVariant = product.variants[0];

    document.title = `${product.name} — Bliss Polymers`;

    const bcCategory = document.querySelector("[data-pd-bc-category]");
    const bcProduct = document.querySelector("[data-pd-bc-product]");
    if (bcCategory) {
      bcCategory.textContent = product.categoryLabel;
      bcCategory.setAttribute(
        "href",
        `products.html?category=${encodeURIComponent(product.category)}`
      );
    }
    if (bcProduct) {
      bcProduct.textContent = product.name;
    }

    const setText = (selector, value) => {
      const el = document.querySelector(selector);
      if (el) el.textContent = value;
    };

    setText("[data-pd-category-tag]", product.categoryLabel);
    setText("[data-pd-sku]", product.sku);
    setText("[data-pd-title]", product.name);
    setText("[data-pd-short-desc]", product.shortDesc);
    setText("[data-pd-full-desc]", product.fullDesc);
    setText("[data-pd-polymer]", product.polymer);
    setText("[data-pd-lead-time]", product.leadTime);
    setText("[data-pd-packaging]", product.packaging);

    // Gallery Rendering
    const mainFrame = document.querySelector("[data-pd-main-frame]");
    const mainImg = document.querySelector("[data-pd-main-img]");
    const captionEl = document.querySelector("[data-pd-caption]");
    const counterEl = document.querySelector("[data-pd-gallery-count]");
    const thumbsContainer = document.querySelector("[data-pd-thumbs]");

    const setActiveMedia = (index, animate) => {
      const item = product.gallery[index] || product.gallery[0];
      if (!item) return;

      if (mainFrame) {
        mainFrame.classList.toggle("is-photo", item.isCutout === false);
      }

      if (mainImg) {
        mainImg.src = item.src;
        mainImg.alt = item.alt;
        if (animate) {
          mainImg.classList.remove("is-swapping");
          void mainImg.offsetWidth;
          mainImg.classList.add("is-swapping");
        }
      }
      if (captionEl) captionEl.textContent = item.caption;
      if (counterEl) {
        counterEl.textContent = `${String(index + 1).padStart(2, "0")} / ${String(
          product.gallery.length
        ).padStart(2, "0")}`;
      }

      if (thumbsContainer) {
        const btns = thumbsContainer.querySelectorAll(".pd-thumb");
        btns.forEach((btn, idx) => {
          btn.setAttribute("aria-pressed", String(idx === index));
        });
      }
    };

    if (thumbsContainer) {
      thumbsContainer.innerHTML = "";
      product.gallery.forEach((item, index) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "pd-thumb" + (item.isCutout === false ? " is-photo-thumb" : "");
        btn.setAttribute("aria-label", `View gallery image ${index + 1}: ${item.caption}`);
        btn.setAttribute("aria-pressed", String(index === 0));

        const img = document.createElement("img");
        img.src = item.src;
        img.alt = item.alt;
        img.loading = "lazy";
        btn.appendChild(img);

        btn.addEventListener("click", () => setActiveMedia(index, true));
        thumbsContainer.appendChild(btn);
      });
    }
    setActiveMedia(0, false);

    // Sync Bulk Quote Links + WhatsApp Links
    const quoteLinks = Array.from(document.querySelectorAll("[data-pd-quote-link]"));
    const waLinks = Array.from(document.querySelectorAll("[data-pd-wa-link]"));

    const updateActionLinks = () => {
      const quoteHref = buildQuoteUrl(product, selectedVariant);
      quoteLinks.forEach((link) => link.setAttribute("href", quoteHref));

      const baseWa = catalog.whatsappUrl || "https://wa.me/91XXXXXXXXXX";
      const variantText = selectedVariant ? ` (${selectedVariant.label})` : "";
      const waMsg = `Hello Bliss Polymers, I would like to request a bulk quotation for ${product.name}${variantText} [${product.sku}].`;
      const waHref = `${baseWa}?text=${encodeURIComponent(waMsg)}`;
      waLinks.forEach((link) => link.setAttribute("href", waHref));
    };

    // Spec Table Renderer
    const specBody = document.querySelector("[data-pd-spec-body]");
    const renderSpecTable = () => {
      if (!specBody) return;
      specBody.innerHTML = "";

      const rows = [
        { label: "Sample SKU", value: product.sku },
        { label: "Selected Size / Variation", value: selectedVariant.label },
        { label: "Dimensions (Placeholder)", value: selectedVariant.dimensions },
        { label: "Unit Weight (Placeholder)", value: selectedVariant.weight },
        { label: "Load / Fill Rating (Placeholder)", value: selectedVariant.loadCapacity },
        { label: "Minimum Order Quantity (MOQ)", value: selectedVariant.moq },
        ...product.specs
      ];

      rows.forEach((row) => {
        const tr = document.createElement("tr");
        const th = document.createElement("th");
        th.setAttribute("scope", "row");
        th.textContent = row.label;

        const td = document.createElement("td");
        td.textContent = row.value;

        tr.appendChild(th);
        tr.appendChild(td);
        specBody.appendChild(tr);
      });
    };

    // Variant Selection State
    const variantsContainer = document.querySelector("[data-pd-variants]");
    const applyVariant = (variant) => {
      selectedVariant = variant;
      setText("[data-pd-dim]", variant.dimensions);
      setText("[data-pd-weight]", variant.weight);
      setText("[data-pd-load]", variant.loadCapacity);
      setText("[data-pd-moq]", variant.moq);
      setText("[data-pd-moq-highlight]", variant.moq);

      if (variantsContainer) {
        const buttons = variantsContainer.querySelectorAll(".bp-ed-pill-btn");
        buttons.forEach((btn) => {
          const isSelected = btn.getAttribute("data-variant-id") === variant.id;
          btn.classList.toggle("is-active", isSelected);
          btn.setAttribute("aria-pressed", String(isSelected));
        });
      }

      updateActionLinks();
      renderSpecTable();
    };

    if (variantsContainer) {
      variantsContainer.innerHTML = "";
      product.variants.forEach((variant) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className =
          "bp-ed-pill-btn" + (variant.id === selectedVariant.id ? " is-active" : "");
        btn.setAttribute("data-variant-id", variant.id);
        btn.setAttribute("aria-pressed", String(variant.id === selectedVariant.id));
        btn.textContent = variant.label;

        btn.addEventListener("click", () => applyVariant(variant));
        variantsContainer.appendChild(btn);
      });
    }

    applyVariant(selectedVariant);

    // Colors
    const colorsContainer = document.querySelector("[data-pd-colors]");
    if (colorsContainer) {
      colorsContainer.innerHTML = "";
      product.colors.forEach((color) => {
        const span = document.createElement("span");
        span.className = "bp-ed-chip";
        span.textContent = color;
        colorsContainer.appendChild(span);
      });
    }

    // Bulk Supply Notes
    const supplyNotesList = document.querySelector("[data-pd-supply-notes]");
    if (supplyNotesList) {
      supplyNotesList.innerHTML = "";
      product.supplyNotes.forEach((note) => {
        const li = document.createElement("li");
        li.textContent = note;
        supplyNotesList.appendChild(li);
      });
    }

    // Related Products
    const relatedContainer = document.querySelector("[data-pd-related]");
    if (relatedContainer) {
      relatedContainer.innerHTML = "";
      const related = catalog.getRelatedProducts(product.id, 3);

      related.forEach((item) => {
        const article = document.createElement("article");
        article.className = "pd-related-card";

        const topWrap = document.createElement("div");
        topWrap.className = "bp-stack";

        const topMeta = document.createElement("div");
        topMeta.className = "bp-between";
        const catTag = document.createElement("span");
        catTag.className = "bp-tag";
        catTag.textContent = item.categoryLabel;
        const skuTag = document.createElement("span");
        skuTag.className = "bp-index";
        skuTag.textContent = item.sku;
        topMeta.appendChild(catTag);
        topMeta.appendChild(skuTag);

        const media = document.createElement("div");
        media.className =
          "pd-related-media" + (item.isCutout === false ? " is-photo" : "");
        const img = document.createElement("img");
        img.src = item.primaryImage;
        img.alt = item.primaryAlt;
        img.loading = "lazy";
        media.appendChild(img);

        const title = document.createElement("h3");
        title.className = "bp-h4";
        title.textContent = item.name;

        const desc = document.createElement("p");
        desc.className = "bp-body";
        desc.textContent = item.shortDesc;

        topWrap.appendChild(topMeta);
        topWrap.appendChild(media);
        topWrap.appendChild(title);
        topWrap.appendChild(desc);

        const bottomWrap = document.createElement("div");
        bottomWrap.className = "bp-stack";

        const moqNote = document.createElement("p");
        moqNote.className = "bp-micro";
        moqNote.textContent = `Sample MOQ: ${item.moq}`;

        const actions = document.createElement("div");
        actions.className = "pd-related-actions";

        const viewBtn = document.createElement("a");
        viewBtn.className = "bp-btn bp-btn-secondary bp-btn-sm";
        viewBtn.href = `product-detail.html?id=${encodeURIComponent(item.id)}`;
        viewBtn.textContent = "View Details";

        const quoteBtn = document.createElement("a");
        quoteBtn.className = "bp-btn bp-btn-primary bp-btn-sm";
        quoteBtn.href = buildQuoteUrl(item, null);
        quoteBtn.textContent = "Bulk Quote";

        actions.appendChild(viewBtn);
        actions.appendChild(quoteBtn);

        bottomWrap.appendChild(moqNote);
        bottomWrap.appendChild(actions);

        article.appendChild(topWrap);
        article.appendChild(bottomWrap);

        relatedContainer.appendChild(article);
      });
    }
  });
})();
