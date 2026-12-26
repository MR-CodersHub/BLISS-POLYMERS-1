/* ==========================================================================
   BLISS POLYMERS — EDITABLE SAMPLE PRODUCT CATALOGUE DATA
   ==========================================================================
   HOW TO CUSTOMISE FOR PRODUCTION:
   1. Replace sample product names, SKUs, polymer grades, dimensions, and MOQs
      below with the official Bliss Polymers product catalogue data.
   2. Replace WHATSAPP_URL (https://wa.me/91XXXXXXXXXX) with the real number
      in digits with country code (e.g., https://wa.me/9198XXXXXXXX).
   3. Replace .svg artwork placeholders with product photography (.jpg / .webp)
      in assets/images/ when final plant photography is ready.
   ========================================================================== */

(function (global) {
  "use strict";

  const WHATSAPP_URL = "https://wa.me/91XXXXXXXXXX";

  const CATEGORIES = [
    {
      id: "all",
      label: "All Products",
      countLabel: "08 Sample Lines",
      description: "Complete wholesale sample lineup across crates, containers, pails, and OEM moulding."
    },
    {
      id: "crates",
      label: "Industrial Crates",
      countLabel: "02 Sample Lines",
      description: "Stackable ventilated and solid-wall HDPE crates for warehouse and logistics supply."
    },
    {
      id: "containers",
      label: "Storage Containers",
      countLabel: "02 Sample Lines",
      description: "Food-grade and utility modular containers designed for retail stockists and bulk buyers."
    },
    {
      id: "buckets",
      label: "Buckets & Drums",
      countLabel: "02 Sample Lines",
      description: "Tamper-evident industrial pails, chemical jerrycans, and blow-moulded HDPE drums."
    },
    {
      id: "custom",
      label: "Custom Moulding",
      countLabel: "02 Sample Lines",
      description: "Precision OEM injection-moulded components and heavy-duty warehouse pallets."
    }
  ];

  const PRODUCTS = [
    {
      id: "bp-101",
      sku: "BP-CRT-101 (Sample)",
      name: "Ventilated Logistics Crate",
      category: "crates",
      categoryLabel: "Industrial Crates",
      shortDesc: "Stackable perforated HDPE crate engineered for high-turn warehouse, cold-chain, and agricultural distribution.",
      fullDesc:
        "Sample product description — editable placeholder. Manufactured via high-tonnage injection moulding for uniform wall thickness and reliable cross-stack rigidity. Ventilated sidewalls promote airflow during transit while reinforced base ribs support heavy palletised loads across repeated wholesale cycles.",
      polymer: "Virgin / Industrial HDPE (Placeholder)",
      moq: "200 pcs (Sample MOQ)",
      leadTime: "7–10 business days (Placeholder)",
      packaging: "Nested / Stacked 20 pcs per pallet wrap (Placeholder)",
      primaryImage: "assets/images/prod-crates-main.svg",
      primaryAlt: "Ventilated stackable HDPE logistics crates in charcoal and matte sage green",
      gallery: [
        {
          src: "assets/images/prod-crates-main.svg",
          alt: "Ventilated stackable HDPE logistics crates — studio front three-quarter view",
          caption: "Primary View · Studio Sample"
        },
        {
          src: "assets/images/prod-crates-detail.svg",
          alt: "Reinforced ribbed corner and ergonomic handle profile on heavy-duty crate",
          caption: "Ribbed Corner & Lid System"
        },
        {
          src: "assets/images/prod-pallets-main.svg",
          alt: "Crate and tote load compatibility on warehouse HDPE pallet",
          caption: "Pallet Compatibility"
        },
        {
          src: "assets/images/factory-quality-lab.svg",
          alt: "Wall-thickness and dimensional tolerance check in QA lab",
          caption: "Lot Dimension Inspection"
        }
      ],
      variants: [
        {
          id: "22l-standard",
          label: "22 L Standard",
          dimensions: "400 × 300 × 220 mm (Placeholder)",
          weight: "1.15 kg ± 2% (Sample)",
          loadCapacity: "18 kg per crate (Sample)",
          moq: "250 pcs (Sample MOQ)"
        },
        {
          id: "52l-warehouse",
          label: "52 L Warehouse",
          dimensions: "600 × 400 × 280 mm (Placeholder)",
          weight: "2.10 kg ± 2% (Sample)",
          loadCapacity: "30 kg per crate (Sample)",
          moq: "200 pcs (Sample MOQ)"
        },
        {
          id: "62l-heavy",
          label: "62 L Heavy Duty",
          dimensions: "600 × 400 × 320 mm (Placeholder)",
          weight: "2.45 kg ± 2% (Sample)",
          loadCapacity: "35 kg per crate (Sample)",
          moq: "150 pcs (Sample MOQ)"
        }
      ],
      colors: ["Charcoal Grey", "Matte Sage", "Natural White", "Custom on Bulk MOQ"],
      specs: [
        { label: "Polymer Grade (Placeholder)", value: "Injection-grade Virgin or Stabilised Reprocessed HDPE" },
        { label: "Wall Thickness (Placeholder)", value: "2.8 mm – 3.4 mm reinforced rim profile" },
        { label: "Operating Temp (Placeholder)", value: "-15°C to +65°C continuous warehouse use" },
        { label: "Stacking Load (Placeholder)", value: "Up to 250 kg static bottom-crate load" },
        { label: "Handle Style", value: "Ergonomic closed / open grip slots (customisable)" },
        { label: "Custom Branding", value: "Hot-stamping or mould insert embossing on bulk orders" }
      ],
      supplyNotes: [
        "Available in full-truckload and mixed-SKU distributor dispatches.",
        "Colour matching and custom screen-print logo panels available above MOQ threshold.",
        "Batch inspection certificate provided with wholesale pallet shipments (placeholder)."
      ]
    },
    {
      id: "bp-102",
      sku: "BP-CRT-102 (Sample)",
      name: "Closed-Wall Stacking Crate",
      category: "crates",
      categoryLabel: "Industrial Crates",
      shortDesc: "Solid-wall injection-moulded bin with optional snap-on lid for dust-free component and retail logistics.",
      fullDesc:
        "Sample product description — editable placeholder. Built with smooth interior walls for easy wipe-down sanitation and snag-free transport of packaged retail stock, hardware components, and pharmaceutical or FMCG cartons.",
      polymer: "Copolymer PP / HDPE (Placeholder)",
      moq: "250 pcs (Sample MOQ)",
      leadTime: "7–12 business days (Placeholder)",
      packaging: "Shrink-wrapped pallet stacks of 18 units (Placeholder)",
      primaryImage: "assets/images/prod-crates-detail.svg",
      primaryAlt: "Closed-wall matte charcoal industrial stacking crate with sage lid",
      gallery: [
        {
          src: "assets/images/prod-crates-detail.svg",
          alt: "Closed-wall matte charcoal stacking crate with sage green lid",
          caption: "Primary View · Solid Wall + Lid"
        },
        {
          src: "assets/images/prod-crates-main.svg",
          alt: "Modular footprint matching ventilated crate series",
          caption: "Modular Footprint Family"
        },
        {
          src: "assets/images/hero-manufacturing.svg",
          alt: "Automated injection moulding line stacking crates",
          caption: "Automated Production Line"
        }
      ],
      variants: [
        {
          id: "35l-solid",
          label: "35 L Solid",
          dimensions: "500 × 350 × 250 mm (Placeholder)",
          weight: "1.65 kg ± 2% (Sample)",
          loadCapacity: "24 kg per crate (Sample)",
          moq: "250 pcs (Sample MOQ)"
        },
        {
          id: "58l-lidded",
          label: "58 L Lidded",
          dimensions: "600 × 400 × 300 mm (Placeholder)",
          weight: "2.60 kg ± 2% (Sample)",
          loadCapacity: "34 kg per crate (Sample)",
          moq: "200 pcs (Sample MOQ)"
        }
      ],
      colors: ["Charcoal Grey", "Sage + Charcoal", "Stone Grey", "Custom on Bulk MOQ"],
      specs: [
        { label: "Polymer Grade (Placeholder)", value: "High-Impact Copolymer Polypropylene / HDPE" },
        { label: "Wall Finish (Placeholder)", value: "Smooth matte interior, ribbed exterior corners" },
        { label: "Lid Option (Placeholder)", value: "Detachable snap-lock dust cover included on lidded SKU" },
        { label: "Label Holder", value: "Integrated front recessed barcode / card slot" },
        { label: "Pallet Fit", value: "Euro 1200 × 800 mm & Standard 1200 × 1000 mm compatible" },
        { label: "Custom Branding", value: "Side-wall mould plate or pad print on MOQ" }
      ],
      supplyNotes: [
        "Lids and bases can be ordered separately or as pre-paired bulk kits.",
        "Suitable for regional wholesale stockists serving hardware and electrical markets.",
        "Sample units available for dimensional verification prior to bulk PO."
      ]
    },
    {
      id: "bp-201",
      sku: "BP-CNT-201 (Sample)",
      name: "Modular Airtight Container",
      category: "containers",
      categoryLabel: "Storage Containers",
      shortDesc: "Food-grade virgin polypropylene retail and bulk storage containers with precision-fit sealing lids.",
      fullDesc:
        "Sample product description — editable placeholder. Designed for retail homeware stockists, commercial kitchens, and FMCG co-packers seeking uniform clarity, airtight rim geometry, and nestable shelf efficiency.",
      polymer: "Food-Grade Virgin PP (Placeholder)",
      moq: "500 pcs (Sample MOQ)",
      leadTime: "5–9 business days (Placeholder)",
      packaging: "Master corrugated cartons · 24 or 36 pcs/carton (Placeholder)",
      primaryImage: "assets/images/prod-containers-main.svg",
      primaryAlt: "Trio of modular food-grade matte polymer storage containers with airtight lids",
      gallery: [
        {
          src: "assets/images/prod-containers-main.svg",
          alt: "Modular food-grade storage containers in matte off-white, sage, and charcoal lids",
          caption: "Primary View · Retail & Bulk Trio"
        },
        {
          src: "assets/images/factory-quality-lab.svg",
          alt: "Quality inspection of rim flatness and seal integrity",
          caption: "Seal & Dimensional QA"
        },
        {
          src: "assets/images/hero-manufacturing.svg",
          alt: "Clean manufacturing facility for food-grade plastics",
          caption: "Precision Moulding Bay"
        }
      ],
      variants: [
        {
          id: "5l-compact",
          label: "5 L Compact",
          dimensions: "240 × 180 × 140 mm (Placeholder)",
          weight: "0.38 kg ± 2% (Sample)",
          loadCapacity: "5 kg dry / liquid seal (Sample)",
          moq: "600 pcs (Sample MOQ)"
        },
        {
          id: "12l-medium",
          label: "12 L Medium",
          dimensions: "320 × 230 × 195 mm (Placeholder)",
          weight: "0.68 kg ± 2% (Sample)",
          loadCapacity: "12 kg contents (Sample)",
          moq: "500 pcs (Sample MOQ)"
        },
        {
          id: "25l-bulk",
          label: "25 L Bulk Pack",
          dimensions: "410 × 290 × 245 mm (Placeholder)",
          weight: "1.12 kg ± 2% (Sample)",
          loadCapacity: "22 kg contents (Sample)",
          moq: "350 pcs (Sample MOQ)"
        }
      ],
      colors: ["Warm Off-White", "Matte Sage", "Charcoal Lid", "Natural Translucent (Custom)"],
      specs: [
        { label: "Polymer Grade (Placeholder)", value: "100% Virgin Food-Contact Polypropylene (BPA-Free)" },
        { label: "Seal Type (Placeholder)", value: "Silicone-gasket or snap-lip moisture barrier" },
        { label: "Nesting Ratio (Placeholder)", value: "Up to 65% empty space savings in master cartons" },
        { label: "Temperature Rating", value: "-10°C freezer safe to +95°C wash safe (Placeholder)" },
        { label: "Carton Pack", value: "Retail-ready polybagged sets or bulk nested sleeves" },
        { label: "Private Label", value: "Custom sleeve stickers or lid embossing for distributors" }
      ],
      supplyNotes: [
        "Supplied in master wholesale cartons ready for retail shelf distribution.",
        "Mixed capacity assortments available for regional shop supply.",
        "Material migration / food-contact declaration available on request (placeholder)."
      ]
    },
    {
      id: "bp-202",
      sku: "BP-CNT-202 (Sample)",
      name: "Heavy-Duty Nestable Tote",
      category: "containers",
      categoryLabel: "Storage Containers",
      shortDesc: "Tapered nest-and-stack distribution tote for reverse logistics, e-commerce sorting, and retail replenishment.",
      fullDesc:
        "Sample product description — editable placeholder. Tapered sidewall profile allows empty totes to nest compactly on return journeys while 180-degree rotation enables secure vertical stacking when loaded.",
      polymer: "Virgin / Recycled HDPE (Placeholder)",
      moq: "300 pcs (Sample MOQ)",
      leadTime: "7–10 business days (Placeholder)",
      packaging: "Nested stacks of 15 pcs per pallet column (Placeholder)",
      primaryImage: "assets/images/prod-pallets-main.svg",
      primaryAlt: "Heavy-duty nestable distribution tote paired with warehouse pallet",
      gallery: [
        {
          src: "assets/images/prod-pallets-main.svg",
          alt: "Nestable industrial tote sitting on matte charcoal warehouse pallet",
          caption: "Primary View · Pallet Pairing"
        },
        {
          src: "assets/images/prod-crates-main.svg",
          alt: "Industrial container and crate product family",
          caption: "Warehouse Tote Family"
        },
        {
          src: "assets/images/prod-crates-detail.svg",
          alt: "Reinforced tote rim and handgrip detail",
          caption: "Rim Reinforcement Detail"
        }
      ],
      variants: [
        {
          id: "35l-tote",
          label: "35 L Tote",
          dimensions: "520 × 360 × 240 mm (Placeholder)",
          weight: "1.50 kg ± 2% (Sample)",
          loadCapacity: "25 kg dynamic (Sample)",
          moq: "300 pcs (Sample MOQ)"
        },
        {
          id: "55l-tote",
          label: "55 L Warehouse",
          dimensions: "600 × 400 × 290 mm (Placeholder)",
          weight: "2.20 kg ± 2% (Sample)",
          loadCapacity: "32 kg dynamic (Sample)",
          moq: "250 pcs (Sample MOQ)"
        },
        {
          id: "80l-tote",
          label: "80 L Jumbo",
          dimensions: "650 × 450 × 340 mm (Placeholder)",
          weight: "2.95 kg ± 2% (Sample)",
          loadCapacity: "40 kg dynamic (Sample)",
          moq: "150 pcs (Sample MOQ)"
        }
      ],
      colors: ["Matte Sage", "Charcoal Grey", "Stone Grey", "Custom on Bulk MOQ"],
      specs: [
        { label: "Polymer Grade (Placeholder)", value: "High-Density Polyethylene (HDPE)" },
        { label: "Nesting Efficiency (Placeholder)", value: "70% volume reduction when empty" },
        { label: "Base Profile", value: "Textured anti-slip conveyor-compatible base" },
        { label: "Security Option", value: "Cable-tie / tamper seal holes on lid edges" },
        { label: "Wall Thickness", value: "3.0 mm nominal (Placeholder)" },
        { label: "MOQ Tier", value: "Volume slab discounts at 500+ and 1,000+ units" }
      ],
      supplyNotes: [
        "Engineered for multi-branch retail restocking and central distribution hubs.",
        "Available with optional hinged or detached dust lids.",
        "Serial numbering or barcode plates supported on bulk contracts."
      ]
    },
    {
      id: "bp-301",
      sku: "BP-BKT-301 (Sample)",
      name: "Tamper-Evident Utility Pail",
      category: "buckets",
      categoryLabel: "Buckets & Drums",
      shortDesc: "Industrial copolymer PP pails with tear-tab tamper-evident lids for paints, adhesives, food bulk, and hardware.",
      fullDesc:
        "Sample product description — editable placeholder. Precision-moulded cylindrical pails designed for liquid, paste, and dry granular packaging. Equipped with break-tab tamper-evident lids and heavy-gauge polymer or galvanised metal bail handles.",
      polymer: "Copolymer Polypropylene (Placeholder)",
      moq: "500 pcs (Sample MOQ)",
      leadTime: "6–10 business days (Placeholder)",
      packaging: "Polybagged nested stacks of 25 pails + separate lid cartons (Placeholder)",
      primaryImage: "assets/images/prod-buckets-main.svg",
      primaryAlt: "Wholesale polypropylene buckets and pails in matte off-white, sage, and charcoal",
      gallery: [
        {
          src: "assets/images/prod-buckets-main.svg",
          alt: "Trio of tamper-evident wholesale polypropylene utility pails",
          caption: "Primary View · 10L / 20L / 25L Line"
        },
        {
          src: "assets/images/factory-quality-lab.svg",
          alt: "Drop-impact and lid seal verification check",
          caption: "Seal & Rim Tolerance"
        },
        {
          src: "assets/images/prod-drums-main.svg",
          alt: "Complementary industrial drums and jerrycan range",
          caption: "Liquid Containment Range"
        }
      ],
      variants: [
        {
          id: "10l-pail",
          label: "10 L Pail",
          dimensions: "Ø 265 × 260 mm (Placeholder)",
          weight: "0.48 kg incl. lid (Sample)",
          loadCapacity: "15 kg gross fill (Sample)",
          moq: "600 pcs (Sample MOQ)"
        },
        {
          id: "20l-pail",
          label: "20 L Standard",
          dimensions: "Ø 315 × 365 mm (Placeholder)",
          weight: "0.86 kg incl. lid (Sample)",
          loadCapacity: "28 kg gross fill (Sample)",
          moq: "500 pcs (Sample MOQ)"
        },
        {
          id: "25l-heavy",
          label: "25 L Heavy Wall",
          dimensions: "Ø 335 × 395 mm (Placeholder)",
          weight: "1.08 kg incl. lid (Sample)",
          loadCapacity: "35 kg gross fill (Sample)",
          moq: "400 pcs (Sample MOQ)"
        }
      ],
      colors: ["Natural White", "Matte Sage", "Charcoal Grey", "Custom Pantone on MOQ"],
      specs: [
        { label: "Polymer Grade (Placeholder)", value: "High-Impact Copolymer PP (Food or Industrial Grade)" },
        { label: "Lid System (Placeholder)", value: "Tear-strip tamper-evident press-on seal" },
        { label: "Handle Option", value: "Moulded plastic grip or steel wire bail with roller" },
        { label: "Stackability", value: "3-high filled pallet stack rating (Placeholder)" },
        { label: "Decoration", value: "Screen printing or In-Mould Labelling (IML) on bulk runs" },
        { label: "Drop Test Target", value: "1.2 m filled drop test tolerance (Placeholder)" }
      ],
      supplyNotes: [
        "Supplied nested to optimise freight volume for outstation wholesale buyers.",
        "Gasketed lid variant available for low-viscosity liquids.",
        "Custom wall weights available to match specific density requirements."
      ]
    },
    {
      id: "bp-302",
      sku: "BP-DRM-302 (Sample)",
      name: "HDPE Drum & Jerrycan Range",
      category: "buckets",
      categoryLabel: "Buckets & Drums",
      shortDesc: "Blow-moulded HMW-HDPE chemical drums and stackable jerrycans built for safe industrial liquid handling.",
      fullDesc:
        "Sample product description — editable placeholder. Manufactured from high-molecular-weight HDPE with strong ESCR (Environmental Stress Crack Resistance) for lubricants, agro-inputs, cleaning formulations, and industrial solvents.",
      polymer: "HMW-HDPE (Placeholder)",
      moq: "100 pcs (Sample MOQ)",
      leadTime: "8–12 business days (Placeholder)",
      packaging: "Unitised pallet wraps or bagged container loads (Placeholder)",
      primaryImage: "assets/images/prod-drums-main.svg",
      primaryAlt: "Matte charcoal open-top HDPE drum paired with matte sage industrial jerrycan",
      gallery: [
        {
          src: "assets/images/prod-drums-main.svg",
          alt: "Charcoal open-top HDPE drum and sage green stackable jerrycan",
          caption: "Primary View · Drum & Jerrycan"
        },
        {
          src: "assets/images/prod-buckets-main.svg",
          alt: "Complementary polypropylene pail range",
          caption: "Utility Pail Companions"
        },
        {
          src: "assets/images/factory-quality-lab.svg",
          alt: "Wall-thickness and resin check in factory lab",
          caption: "HMW-HDPE Inspection"
        }
      ],
      variants: [
        {
          id: "35l-jerrycan",
          label: "35 L Jerrycan",
          dimensions: "380 × 295 × 465 mm (Placeholder)",
          weight: "1.60 kg ± 3% (Sample)",
          loadCapacity: "35 L liquid fill (Sample)",
          moq: "200 pcs (Sample MOQ)"
        },
        {
          id: "60l-opentop",
          label: "60 L Open-Top",
          dimensions: "Ø 400 × 610 mm (Placeholder)",
          weight: "3.10 kg ± 3% (Sample)",
          loadCapacity: "60 L liquid / powder (Sample)",
          moq: "120 pcs (Sample MOQ)"
        },
        {
          id: "120l-drum",
          label: "120 L Bulk Drum",
          dimensions: "Ø 495 × 790 mm (Placeholder)",
          weight: "5.20 kg ± 3% (Sample)",
          loadCapacity: "120 L bulk fill (Sample)",
          moq: "100 pcs (Sample MOQ)"
        }
      ],
      colors: ["Charcoal Black", "Matte Sage", "Stone Grey", "Natural Translucent"],
      specs: [
        { label: "Polymer Grade (Placeholder)", value: "Blow-Moulding High-Molecular-Weight HDPE" },
        { label: "Closure System (Placeholder)", value: "Vented screw cap (jerrycan) / Galvanised clamp ring (open-top)" },
        { label: "Chemical Compatibility", value: "Acids, alkalis, industrial surfactants (verify per MSDS)" },
        { label: "UV Stabilisation", value: "Optional UV-8 additive package for outdoor storage" },
        { label: "Stacking", value: "Interlocking top-base lugs on 35 L jerrycan model" },
        { label: "Testing Standard", value: "Leak pressure and drop check per batch (Placeholder)" }
      ],
      supplyNotes: [
        "Ideal for chemical formulators, agrochemical packers, and lubricant distributors.",
        "Available with tamper-evident induction or wadded screw caps.",
        "Full container load schedules supported for multi-state buyers."
      ]
    },
    {
      id: "bp-401",
      sku: "BP-CST-401 (Sample)",
      name: "Custom OEM Moulded Parts",
      category: "custom",
      categoryLabel: "Custom Moulding",
      shortDesc: "Contract injection moulding for industrial enclosures, technical trays, caps, and engineered polymer components.",
      fullDesc:
        "Sample product description — editable placeholder. End-to-end OEM manufacturing support covering DFM review, single or multi-cavity mould development, engineering polymer selection, and scheduled repeat production runs.",
      polymer: "ABS / PP / Nylon / HDPE (Custom)",
      moq: "1,000 pcs (Sample MOQ)",
      leadTime: "Tooling + 14–21 days run (Placeholder)",
      packaging: "Compartmentalised trays or poly-lined master cartons (Placeholder)",
      primaryImage: "assets/images/prod-custom-moulded.svg",
      primaryAlt: "Custom injection-moulded polymer enclosure housings, precision trays, and caps",
      gallery: [
        {
          src: "assets/images/prod-custom-moulded.svg",
          alt: "Custom injection-moulded polymer parts in charcoal, off-white, and sage",
          caption: "Primary View · OEM Sample Parts"
        },
        {
          src: "assets/images/hero-manufacturing.svg",
          alt: "Precision injection moulding machinery floor",
          caption: "Injection Press Floor"
        },
        {
          src: "assets/images/factory-quality-lab.svg",
          alt: "Digital vernier caliper dimensional verification",
          caption: "Tolerance Inspection"
        }
      ],
      variants: [
        {
          id: "housing-series",
          label: "Enclosure Spec",
          dimensions: "Custom per CAD / Drawing",
          weight: "50 g – 1,800 g shot capacity (Sample)",
          loadCapacity: "Per part engineering spec",
          moq: "1,000 pcs (Sample MOQ)"
        },
        {
          id: "tray-series",
          label: "Component Tray",
          dimensions: "Custom per CAD / Drawing",
          weight: "150 g – 2,200 g shot capacity (Sample)",
          loadCapacity: "Per part engineering spec",
          moq: "500 pcs (Sample MOQ)"
        }
      ],
      colors: ["Matte Charcoal", "Warm Stone", "Matte Sage", "Custom Masterbatch Match"],
      specs: [
        { label: "Process", value: "High-precision horizontal injection moulding" },
        { label: "Resins Supported", value: "PP, HDPE, LDPE, ABS, HIPS, Nylon (PA6/PA66) — Placeholder" },
        { label: "Tolerance Class (Placeholder)", value: "±0.15 mm to ±0.30 mm depending on geometry" },
        { label: "Surface Finishes", value: "EDM texture, matte bead-blast, or high-gloss polish" },
        { label: "Insert Moulding", value: "Brass thread inserts and over-moulded sub-assemblies" },
        { label: "Tooling Ownership", value: "Client-dedicated mould maintenance & storage protocol" }
      ],
      supplyNotes: [
        "Submit STEP/IGES CAD files or physical samples via the Bulk Quote form.",
        "First-article inspection samples supplied prior to mass production release.",
        "Flexible call-off scheduling for annual OEM supply agreements."
      ]
    },
    {
      id: "bp-402",
      sku: "BP-PLT-402 (Sample)",
      name: "Flat-Deck Warehouse Pallet",
      category: "custom",
      categoryLabel: "Custom Moulding",
      shortDesc: "One-piece structural HDPE logistics pallet built for forklift racking, export hygiene, and long service life.",
      fullDesc:
        "Sample product description — editable placeholder. Moisture-proof, splinter-free alternative to timber pallets engineered for clean warehouse storage, pharmaceutical/food dry goods, and multi-trip regional distribution.",
      polymer: "Structural HDPE (Placeholder)",
      moq: "100 pcs (Sample MOQ)",
      leadTime: "7–14 business days (Placeholder)",
      packaging: "Stacked 12 pallets per transport column (Placeholder)",
      primaryImage: "assets/images/prod-pallets-main.svg",
      primaryAlt: "Heavy-duty matte charcoal injection-moulded HDPE warehouse flat-deck pallet",
      gallery: [
        {
          src: "assets/images/prod-pallets-main.svg",
          alt: "Heavy-duty matte charcoal HDPE flat-deck pallet with distribution tote",
          caption: "Primary View · Structural Deck"
        },
        {
          src: "assets/images/prod-crates-main.svg",
          alt: "Compatible modular crate footprint for pallet loading",
          caption: "Crate Footprint Match"
        },
        {
          src: "assets/images/hero-manufacturing.svg",
          alt: "Large-tonnage injection moulding facility",
          caption: "Manufacturing Floor"
        }
      ],
      variants: [
        {
          id: "euro-1200x800",
          label: "Euro 1200×800",
          dimensions: "1200 × 800 × 150 mm (Placeholder)",
          weight: "14.5 kg ± 2% (Sample)",
          loadCapacity: "1,200 kg dynamic / 4,000 kg static (Sample)",
          moq: "100 pcs (Sample MOQ)"
        },
        {
          id: "ind-1200x1000",
          label: "Industrial 1200×1000",
          dimensions: "1200 × 1000 × 155 mm (Placeholder)",
          weight: "17.8 kg ± 2% (Sample)",
          loadCapacity: "1,500 kg dynamic / 5,000 kg static (Sample)",
          moq: "80 pcs (Sample MOQ)"
        }
      ],
      colors: ["Charcoal Black", "Industrial Grey", "Matte Sage Rim (Custom)"],
      specs: [
        { label: "Polymer Grade (Placeholder)", value: "UV-stabilised Virgin or Recycled Structural HDPE" },
        { label: "Forklift Entry", value: "4-way forklift & 2-way hand-pallet jack entry" },
        { label: "Deck Surface", value: "Anti-slip textured flat deck with perimeter retention lip" },
        { label: "Optional Steel Bars", value: "Galvanised steel reinforcement tubes for high-rack beams" },
        { label: "ISPM-15 Status", value: "Naturally exempt from fumigation for export shipments" },
        { label: "Washability", value: "Steam and pressure-washable non-porous surface" }
      ],
      supplyNotes: [
        "Direct replacement for wooden warehouse pallets with 5×+ service lifecycle.",
        "Custom embossed company name or asset ID plates available on bulk orders.",
        "Volume delivery pricing quoted per transport zone."
      ]
    }
  ];

  global.BLISS_CATALOG = {
    whatsappUrl: WHATSAPP_URL,
    categories: CATEGORIES,
    products: PRODUCTS,
    getProductById: function (id) {
      if (!id) return PRODUCTS[0];
      const normalized = String(id).trim().toLowerCase();
      return (
        PRODUCTS.find((item) => item.id.toLowerCase() === normalized) || PRODUCTS[0]
      );
    },
    getRelatedProducts: function (currentId, limit) {
      const current = this.getProductById(currentId);
      const max = typeof limit === "number" ? limit : 3;
      const sameCategory = PRODUCTS.filter(
        (p) => p.id !== current.id && p.category === current.category
      );
      const others = PRODUCTS.filter(
        (p) => p.id !== current.id && p.category !== current.category
      );
      return sameCategory.concat(others).slice(0, max);
    }
  };
})(window);
