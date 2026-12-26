/* ==========================================================================
   PRODUCT DETAIL PAGE — PAGE-SPECIFIC SCRIPT (product-detail.js)
   ==========================================================================
   Reads ?id= (or ?product=) from URL, populates spotlight gallery, interactive
   sizes/variants, specs table, related products, and pre-filled Bulk Quote links.
   Requires js/products-data.js to be loaded first.
   ========================================================================== */

(function () {
  "use strict";

  const buildQuoteUrl = (productId, variantId) => {
    const params = new URLSearchParams();
    params.set("product", productId);
    if (variantId) params.set("variant", variantId);
    return `contact.html?${params.toString()}#quote`;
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
      bcCategory.setAttribute("href", `products.html?category=${encodeURIComponent(product.category)}`);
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

    // Gallery Rendering with cutout vs full-bleed photo frame detection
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
      if (captionEl) {
        captionEl.textContent = item.caption;
      }
      if (counterEl) {
        counterEl.textContent = `${String(index + 1).padStart(2, "0")} / ${String(product.gallery.length).padStart(2, "0")}`;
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

    // Quote Links Sync
    const quoteLinks = Array.from(document.querySelectorAll("[data-pd-quote-link]"));
    const updateQuoteLinks = () => {
      const href = buildQuoteUrl(product.id, selectedVariant ? selectedVariant.id : "");
      quoteLinks.forEach((link) => {
        link.setAttribute("href", href);
      });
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
        const buttons = variantsContainer.querySelectorAll(".pd-variant-btn");
        buttons.forEach((btn) => {
          const isSelected = btn.getAttribute("data-variant-id") === variant.id;
          btn.setAttribute("aria-pressed", String(isSelected));
        });
      }

      updateQuoteLinks();
      renderSpecTable();
    };

    if (variantsContainer) {
      variantsContainer.innerHTML = "";
      product.variants.forEach((variant) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "pd-variant-btn";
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
        span.className = "bp-tag";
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
        article.className = "bp-card bp-card-interactive pd-related-card";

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
        media.className = "pd-related-media" + (item.isCutout === false ? " is-photo" : "");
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

        const moqNote = document.createElement("p");
        moqNote.className = "bp-micro";
        moqNote.textContent = `MOQ: ${item.moq}`;

        const actions = document.createElement("div");
        actions.className = "pd-related-actions";

        const viewBtn = document.createElement("a");
        viewBtn.className = "bp-btn bp-btn-secondary bp-btn-sm";
        viewBtn.href = `product-detail.html?id=${encodeURIComponent(item.id)}`;
        viewBtn.textContent = "View Details";

        const quoteBtn = document.createElement("a");
        quoteBtn.className = "bp-btn bp-btn-primary bp-btn-sm";
        quoteBtn.href = buildQuoteUrl(item.id, "");
        quoteBtn.textContent = "Bulk Quote";

        actions.appendChild(viewBtn);
        actions.appendChild(quoteBtn);

        article.appendChild(topMeta);
        article.appendChild(media);
        article.appendChild(title);
        article.appendChild(desc);
        article.appendChild(moqNote);
        article.appendChild(actions);

        relatedContainer.appendChild(article);
      });
    }
  });
})();
