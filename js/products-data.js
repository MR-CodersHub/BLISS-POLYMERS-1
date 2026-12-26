/* ==========================================================================
   BLISS POLYMERS — EDITABLE SAMPLE PRODUCT CATALOGUE DATA
   ==========================================================================
   HOW TO CUSTOMISE FOR PRODUCTION:
   1. Replace sample product names, SKUs, polymer grades, dimensions, and MOQs
      below with the official Bliss Polymers product catalogue data.
   2. Replace WHATSAPP_URL (https://wa.me/91XXXXXXXXXX) with the company's
      official WhatsApp number (digits with country code, no "+" or spaces).
   3. Replace image files in assets/images/ anytime using the same paths.
   ========================================================================== */

(function (global) {
  "use strict";

  const WHATSAPP_URL = "https://wa.me/91XXXXXXXXXX";

  const CATEGORIES = [
    {
      id: "all",
      label: "All Products",
      countLabel: "09 Sample Lines",
      description: "Complete wholesale sample lineup across crates, containers, bottles, pails, and OEM moulding.",
      thumb: "assets/images/prod-crate-stack.png"
    },
    {
      id: "crates",
      label: "Industrial Crates",
      countLabel: "02 Sample Lines",
      description: "Ventilated folding and attached-lid HDPE crates built for high-turn warehouse logistics.",
      thumb: "assets/images/prod-crate-ventilated.png"
    },
    {
      id: "containers",
      label: "Containers & Bottles",
      countLabel: "03 Sample Lines",
      description: "Nestable distribution totes, HDPE dispenser packs, and food-grade polymer water bottles.",
      thumb: "assets/images/prod-crate-stack.png"
    },
    {
      id: "buckets",
      label: "Buckets & Drums",
      countLabel: "02 Sample Lines",
      description: "Tamper-evident industrial PP pails and bulk HDPE drums for chemical, paint, and food supply.",
      thumb: "assets/images/prod-bucket-pail.png"
    },
    {
      id: "custom",
      label: "Custom Moulding",
      countLabel: "02 Sample Lines",
      description: "Precision OEM injection-moulded components and heavy-duty flat-deck warehouse pallets.",
      thumb: "assets/images/prod-pallet-single.png"
    }
  ];

  const PRODUCTS = [
    {
      id: "bp-101",
      sku: "BP-CRT-101 (Sample)",
      name: "Ventilated Folding Crate",
      category: "crates",
      categoryLabel: "Industrial Crates",
      isCutout: true,
      shortDesc: "Collapsible perforated HDPE crate engineered for cold-chain, agri-supply, and space-saving return logistics.",
      fullDesc:
        "Sample product description — editable placeholder. Precision injection-moulded ventilated crate featuring reinforced latch hinges and slotted airflow walls. Folds flat when empty to reduce reverse-freight storage volume by up to 75% across wholesale depot networks.",
      polymer: "Virgin / Industrial HDPE (Placeholder)",
      moq: "200 pcs (Sample MOQ)",
      leadTime: "7–10 business days (Placeholder)",
      packaging: "Folded pallet stacks · 40 units per pallet (Placeholder)",
      primaryImage: "assets/images/prod-crate-ventilated.png",
      primaryAlt: "Ventilated folding perforated HDPE industrial plastic crate",
      gallery: [
        {
          src: "assets/images/prod-crate-ventilated.png",
          alt: "Ventilated folding perforated HDPE crate — assembled open view",
          caption: "Assembled View · Perforated Walls",
          isCutout: true
        },
        {
          src: "assets/images/prod-crate-folded.png",
          alt: "Collapsed flat-folded HDPE crate profile for compact return transit",
          caption: "Collapsed Flat Profile",
          isCutout: true
        },
        {
          src: "assets/images/prod-pallet-single.png",
          alt: "Compatible flat-deck warehouse HDPE pallet base",
          caption: "Euro Pallet Compatibility",
          isCutout: true
        },
        {
          src: "assets/images/factory-qa-caliper.jpg",
          alt: "Digital vernier caliper wall-thickness tolerance inspection",
          caption: "Lot Tolerance Verification",
          isCutout: false
        }
      ],
      variants: [
        {
          id: "22l-standard",
          label: "22 L Standard",
          dimensions: "400 × 300 × 220 mm (Placeholder)",
          weight: "1.25 kg ± 2% (Sample)",
          loadCapacity: "18 kg per crate (Sample)",
          moq: "250 pcs (Sample MOQ)"
        },
        {
          id: "52l-warehouse",
          label: "52 L Warehouse",
          dimensions: "600 × 400 × 280 mm (Placeholder)",
          weight: "2.15 kg ± 2% (Sample)",
          loadCapacity: "30 kg per crate (Sample)",
          moq: "200 pcs (Sample MOQ)"
        },
        {
          id: "62l-heavy",
          label: "62 L Heavy Duty",
          dimensions: "600 × 400 × 320 mm (Placeholder)",
          weight: "2.50 kg ± 2% (Sample)",
          loadCapacity: "35 kg per crate (Sample)",
          moq: "150 pcs (Sample MOQ)"
        }
      ],
      colors: ["Industrial Cobalt", "Slate Grey", "Charcoal Black", "Custom on Bulk MOQ"],
      specs: [
        { label: "Polymer Grade (Placeholder)", value: "Injection-grade Virgin or Stabilised HDPE" },
        { label: "Folded Height (Placeholder)", value: "58 mm collapsed profile for return logistics" },
        { label: "Operating Temp (Placeholder)", value: "-15°C to +65°C continuous warehouse use" },
        { label: "Stacking Load (Placeholder)", value: "Up to 250 kg static bottom-crate load" },
        { label: "Handle Style", value: "Integrated reinforced pass-through handgrips" },
        { label: "Custom Branding", value: "Hot-stamping or mould insert embossing on bulk orders" }
      ],
      supplyNotes: [
        "Available in full-truckload and mixed-SKU distributor dispatches.",
        "Colour matching and custom screen-print panels available above MOQ threshold.",
        "Batch dimensional inspection record provided with wholesale pallet shipments (placeholder)."
      ]
    },
    {
      id: "bp-102",
      sku: "BP-CRT-102 (Sample)",
      name: "Attached-Lid Distribution Crate",
      category: "crates",
      categoryLabel: "Industrial Crates",
      isCutout: true,
      shortDesc: "Solid-wall tamper-ready tote with interlocking hinged lid for secure pharmacy, retail, and e-commerce transport.",
      fullDesc:
        "Sample product description — editable placeholder. Built with smooth wipe-clean interior walls and heavy-duty interlocking alligator lids that protect contents from dust, moisture, and transit pilferage across multi-stop retail delivery routes.",
      polymer: "High-Impact Copolymer PP / HDPE (Placeholder)",
      moq: "250 pcs (Sample MOQ)",
      leadTime: "7–12 business days (Placeholder)",
      packaging: "Nested open-lid stacks of 18 units per pallet (Placeholder)",
      primaryImage: "assets/images/prod-crate-lidded.png",
      primaryAlt: "Slate grey attached-lid solid-wall plastic logistics crate",
      gallery: [
        {
          src: "assets/images/prod-crate-lidded.png",
          alt: "Attached-lid solid-wall tote — closed interlocked view",
          caption: "Closed Interlocked Lid",
          isCutout: true
        },
        {
          src: "assets/images/prod-crate-open.png",
          alt: "Attached-lid tote — open lid showing ribbed interior hinge",
          caption: "Open Hinged Lid & Rim",
          isCutout: true
        },
        {
          src: "assets/images/prod-crate-tower.png",
          alt: "Stacked wholesale distribution crate tower on wheeled dolly",
          caption: "Multi-Tier Dispatch Stack",
          isCutout: true
        },
        {
          src: "assets/images/hero-factory.jpg",
          alt: "Automated robotic injection moulding line producing trays and totes",
          caption: "Automated Moulding Line",
          isCutout: false
        }
      ],
      variants: [
        {
          id: "35l-solid",
          label: "35 L Solid",
          dimensions: "500 × 350 × 250 mm (Placeholder)",
          weight: "1.80 kg ± 2% (Sample)",
          loadCapacity: "25 kg per crate (Sample)",
          moq: "250 pcs (Sample MOQ)"
        },
        {
          id: "58l-lidded",
          label: "58 L Heavy Tote",
          dimensions: "600 × 400 × 315 mm (Placeholder)",
          weight: "2.75 kg ± 2% (Sample)",
          loadCapacity: "35 kg per crate (Sample)",
          moq: "200 pcs (Sample MOQ)"
        }
      ],
      colors: ["Slate Grey", "Industrial Blue", "Charcoal Black", "Custom on Bulk MOQ"],
      specs: [
        { label: "Polymer Grade (Placeholder)", value: "High-Impact Copolymer Polypropylene / HDPE" },
        { label: "Lid Mechanism (Placeholder)", value: "Twin integrated hinged flaps with security seal holes" },
        { label: "Nesting Ratio (Placeholder)", value: "Up to 68% empty nesting savings with lids open" },
        { label: "Label Pocket", value: "Recessed barcode / shipping slip holder on front wall" },
        { label: "Pallet Fit", value: "Euro 1200 × 800 mm & Standard 1200 × 1000 mm compatible" },
        { label: "Custom Branding", value: "Side-wall mould plate or pad print on MOQ" }
      ],
      supplyNotes: [
        "Compatible with security cable ties for sealed high-value retail transfers.",
        "Ideal for wholesale hardware, electronics, and pharmaceutical distributors.",
        "Pre-production sample units available for rack & conveyor verification."
      ]
    },
    {
      id: "bp-201",
      sku: "BP-CNT-201 (Sample)",
      name: "Heavy-Duty Stack & Nest Tote",
      category: "containers",
      categoryLabel: "Containers & Bottles",
      isCutout: true,
      shortDesc: "Industrial 180-degree stack-and-nest tote boxes for warehouse picking, food processing, and bulk storage.",
      fullDesc:
        "Sample product description — editable placeholder. Tapered ergonomic sidewalls allow empty bins to nest compactly while 180-degree rotation locks upper totes securely onto reinforced rim ledges when filled.",
      polymer: "Virgin / Food-Safe HDPE (Placeholder)",
      moq: "300 pcs (Sample MOQ)",
      leadTime: "6–10 business days (Placeholder)",
      packaging: "Nested columns of 16 pcs per pallet (Placeholder)",
      primaryImage: "assets/images/prod-crate-stack.png",
      primaryAlt: "Pair of stacked heavy-duty warm grey HDPE industrial tote boxes",
      gallery: [
        {
          src: "assets/images/prod-crate-stack.png",
          alt: "Heavy-duty grey stack-and-nest HDPE totes stacked securely",
          caption: "Stacked Mode · 180° Lock",
          isCutout: true
        },
        {
          src: "assets/images/prod-crate-folding.png",
          alt: "Alternative rigid solid-wall modular storage box",
          caption: "Modular Wall Variant",
          isCutout: true
        },
        {
          src: "assets/images/prod-storage-bins.jpg",
          alt: "Translucent modular stackable drawer and bin units",
          caption: "Retail Shelf Bins",
          isCutout: false
        }
      ],
      variants: [
        {
          id: "35l-tote",
          label: "35 L Standard",
          dimensions: "520 × 360 × 240 mm (Placeholder)",
          weight: "1.55 kg ± 2% (Sample)",
          loadCapacity: "25 kg dynamic (Sample)",
          moq: "300 pcs (Sample MOQ)"
        },
        {
          id: "55l-warehouse",
          label: "55 L Warehouse",
          dimensions: "600 × 400 × 290 mm (Placeholder)",
          weight: "2.25 kg ± 2% (Sample)",
          loadCapacity: "32 kg dynamic (Sample)",
          moq: "250 pcs (Sample MOQ)"
        },
        {
          id: "80l-jumbo",
          label: "80 L Jumbo",
          dimensions: "650 × 450 × 340 mm (Placeholder)",
          weight: "2.95 kg ± 2% (Sample)",
          loadCapacity: "40 kg dynamic (Sample)",
          moq: "150 pcs (Sample MOQ)"
        }
      ],
      colors: ["Warm Stone Grey", "Slate Blue", "Natural Off-White", "Custom on Bulk MOQ"],
      specs: [
        { label: "Polymer Grade (Placeholder)", value: "100% Virgin or Stabilised Food-Contact HDPE" },
        { label: "Nesting Efficiency (Placeholder)", value: "70% volume reduction when empty" },
        { label: "Base Profile", value: "Textured anti-slip conveyor-compatible base" },
        { label: "Temperature Rating", value: "-20°C cold-room safe to +75°C wash safe (Placeholder)" },
        { label: "Wall Thickness", value: "3.0 mm nominal reinforced rim (Placeholder)" },
        { label: "MOQ Tier", value: "Volume slab discounts at 500+ and 1,000+ units" }
      ],
      supplyNotes: [
        "Engineered for central wholesale warehouses and multi-branch shop supply.",
        "Available with optional snap-on dust covers.",
        "Serial numbering or embossed asset plates supported on bulk contracts."
      ]
    },
    {
      id: "bp-202",
      sku: "BP-CNT-202 (Sample)",
      name: "Square HDPE Dispenser & Pack",
      category: "containers",
      categoryLabel: "Containers & Bottles",
      isCutout: true,
      shortDesc: "Clean-profile matte HDPE square bottles and modular retail containers for liquid, hygiene, and FMCG packing.",
      fullDesc:
        "Sample product description — editable placeholder. Blow-moulded square-section HDPE containers designed to maximise carton packing density and clean retail label presentation. Compatible with ribbed screw caps, flip tops, and pump dispensers.",
      polymer: "Virgin Blow-Grade HDPE (Placeholder)",
      moq: "1,000 pcs (Sample MOQ)",
      leadTime: "5–9 business days (Placeholder)",
      packaging: "Poly-lined master cartons · 100 pcs/carton (Placeholder)",
      primaryImage: "assets/images/prod-container-hdpe.png",
      primaryAlt: "Matte white square-profile blow-moulded HDPE dispenser container",
      gallery: [
        {
          src: "assets/images/prod-container-hdpe.png",
          alt: "Matte white square HDPE dispenser bottle container",
          caption: "Matte Square HDPE Body",
          isCutout: true
        },
        {
          src: "assets/images/prod-storage-bins.jpg",
          alt: "Retail modular storage drawer and bin assortment",
          caption: "Modular Retail Packaging",
          isCutout: false
        },
        {
          src: "assets/images/resin-compounding.jpg",
          alt: "Extruded uniform polymer pellets during compounding",
          caption: "Compounded Resin Grade",
          isCutout: false
        }
      ],
      variants: [
        {
          id: "250ml-pack",
          label: "250 ml Square",
          dimensions: "62 × 62 × 135 mm (Placeholder)",
          weight: "34 g ± 1.5 g (Sample)",
          loadCapacity: "250 ml liquid fill (Sample)",
          moq: "2,000 pcs (Sample MOQ)"
        },
        {
          id: "500ml-pack",
          label: "500 ml Standard",
          dimensions: "74 × 74 × 172 mm (Placeholder)",
          weight: "52 g ± 2 g (Sample)",
          loadCapacity: "500 ml liquid fill (Sample)",
          moq: "1,000 pcs (Sample MOQ)"
        },
        {
          id: "1l-bulk",
          label: "1 L Refill Pack",
          dimensions: "90 × 90 × 218 mm (Placeholder)",
          weight: "78 g ± 2 g (Sample)",
          loadCapacity: "1,000 ml liquid fill (Sample)",
          moq: "1,000 pcs (Sample MOQ)"
        }
      ],
      colors: ["Matte White", "Natural Translucent", "Charcoal", "Custom Pantone on MOQ"],
      specs: [
        { label: "Polymer Grade (Placeholder)", value: "100% Virgin Blow-Moulding HDPE (BPA-Free)" },
        { label: "Neck Finish (Placeholder)", value: "24/410 or 28/410 standard threaded neck" },
        { label: "Closure Options", value: "Lotion pump, flip-top cap, or tamper-evident screw cap" },
        { label: "Wall Finish", value: "Low-glare matte frosted surface ideal for direct labelling" },
        { label: "Leak Check", value: "Inline vacuum / pressure test sample per lot (Placeholder)" },
        { label: "Private Label", value: "Custom colour masterbatch & neck embossing available" }
      ],
      supplyNotes: [
        "Supplied with matched dispensers or sealed screw closures packed separately.",
        "Efficient square footprint lowers shipping volume for regional distributors.",
        "Food & cosmetic contact material declaration available on request (placeholder)."
      ]
    },
    {
      id: "bp-203",
      sku: "BP-BTL-203 (Sample)",
      name: "Drinking Water Bottle",
      category: "containers",
      categoryLabel: "Containers & Bottles",
      isCutout: true,
      shortDesc: "Clear and ice-tinted food-grade PET / BPA-free polymer drinking water bottle engineered for bottling plants, distributors, and wholesale retail.",
      fullDesc:
        "Sample product description — editable placeholder. Stretch blow-moulded drinking water bottle featuring a balanced waist grip groove, standard 28 mm tamper-evident screw neck finish, and stable petaloid base. Suitable for packaged drinking water lines, retail hydration multipacks, hospitality, and institutional bulk orders.",
      polymer: "Virgin Food-Grade PET / BPA-Free Polymer (Placeholder)",
      moq: "2,000 pcs (Sample MOQ)",
      leadTime: "5–8 business days (Placeholder)",
      packaging: "Hygienic shrink-wrapped poly sleeves · 120 pcs/bag (Placeholder)",
      primaryImage: "assets/images/prod-water-bottle.png",
      primaryAlt: "Clear polymer drinking water bottle with ribbed tamper-evident white screw cap",
      gallery: [
        {
          src: "assets/images/prod-water-bottle.png",
          alt: "Clear PET polymer drinking water bottle with ribbed white screw cap",
          caption: "Primary View · Tamper-Evident Cap",
          isCutout: true
        },
        {
          src: "assets/images/prod-water-bottle-studio.jpg",
          alt: "Studio profile of clear ridged PET drinking water bottle on grey seamless surface",
          caption: "Studio Profile · Ridged Grip Wall",
          isCutout: false
        },
        {
          src: "assets/images/factory-qa-caliper.jpg",
          alt: "Digital vernier caliper checking moulded neck and wall tolerances",
          caption: "Neck & Wall Tolerance Check",
          isCutout: false
        },
        {
          src: "assets/images/resin-compounding.jpg",
          alt: "Uniform virgin polymer pellets staged before stretch blow moulding",
          caption: "Virgin Polymer Grade Input",
          isCutout: false
        }
      ],
      variants: [
        {
          id: "500ml-bottle",
          label: "500 ml Standard",
          dimensions: "Ø 64 × 205 mm (Placeholder)",
          weight: "16 g ± 1 g (Sample)",
          loadCapacity: "500 ml liquid fill (Sample)",
          moq: "5,000 pcs (Sample MOQ)"
        },
        {
          id: "1l-bottle",
          label: "1 L Hydration",
          dimensions: "Ø 78 × 268 mm (Placeholder)",
          weight: "24 g ± 1.5 g (Sample)",
          loadCapacity: "1,000 ml liquid fill (Sample)",
          moq: "2,000 pcs (Sample MOQ)"
        },
        {
          id: "2l-bottle",
          label: "2 L Family Pack",
          dimensions: "Ø 96 × 318 mm (Placeholder)",
          weight: "42 g ± 2 g (Sample)",
          loadCapacity: "2,000 ml liquid fill (Sample)",
          moq: "1,000 pcs (Sample MOQ)"
        }
      ],
      colors: ["Crystal Clear", "Ice Blue Tint", "White Cap", "Blue Cap", "Custom Shade on MOQ"],
      specs: [
        { label: "Polymer Grade (Placeholder)", value: "100% Virgin Food-Contact PET / BPA-Free Copolymer" },
        { label: "Neck Finish (Placeholder)", value: "28 mm PCO 1810 / 1881 standard threaded neck" },
        { label: "Closure Type", value: "Ribbed HDPE tamper-evident break-band screw cap" },
        { label: "Optical Finish", value: "High-clarity crystal gloss or custom lightly frosted surface" },
        { label: "Drop & Leak Screening", value: "Batch-level seam & pressure check prior to packing (Placeholder)" },
        { label: "Label Area", value: "Smooth cylindrical wrap band for BOPP / shrink-sleeve labels" }
      ],
      supplyNotes: [
        "Supplied bagged and dust-sealed with matching tamper-evident screw caps.",
        "Available as blown ready-to-fill bottles or wholesale preforms on request.",
        "Custom gram weight tolerances and embossed brand rings quoted on bulk MOQ."
      ]
    },
    {
      id: "bp-301",
      sku: "BP-BKT-301 (Sample)",
      name: "Tamper-Evident Utility Pail",
      category: "buckets",
      categoryLabel: "Buckets & Drums",
      isCutout: true,
      shortDesc: "Industrial copolymer PP pails with tear-strip tamper-evident lids for paints, coatings, food bulk, and adhesives.",
      fullDesc:
        "Sample product description — editable placeholder. Precision-moulded cylindrical buckets engineered for liquid, paste, and dry granular packaging. Equipped with break-tab tamper-evident snap lids and heavy-gauge galvanised wire or polymer bail handles.",
      polymer: "Copolymer Polypropylene (Placeholder)",
      moq: "500 pcs (Sample MOQ)",
      leadTime: "6–10 business days (Placeholder)",
      packaging: "Nested stacks of 25 pails + separate lid cartons (Placeholder)",
      primaryImage: "assets/images/prod-bucket-pail.png",
      primaryAlt: "Unbranded 20L industrial polypropylene tamper-evident utility bucket with dark lid",
      gallery: [
        {
          src: "assets/images/prod-bucket-pail.png",
          alt: "Industrial polypropylene 20L tamper-evident pail with dark sealed lid",
          caption: "Primary View · Tamper-Evident Seal",
          isCutout: true
        },
        {
          src: "assets/images/factory-qa-caliper.jpg",
          alt: "Wall-thickness and lid rim tolerance check with digital caliper",
          caption: "Rim & Wall Inspection",
          isCutout: false
        },
        {
          src: "assets/images/prod-drums-bulk.jpg",
          alt: "Complementary heavy industrial HDPE drum and IBC range",
          caption: "Bulk Liquid Containment",
          isCutout: false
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
      colors: ["Natural White", "Satin Silver Grey", "Charcoal Black", "Custom Lid/Body Colors"],
      specs: [
        { label: "Polymer Grade (Placeholder)", value: "High-Impact Copolymer PP (Food or Industrial Grade)" },
        { label: "Lid System (Placeholder)", value: "Tear-strip tamper-evident press-on seal" },
        { label: "Handle Option", value: "Galvanised steel bail handle or heavy polymer grip" },
        { label: "Stackability", value: "3-high filled pallet stack rating (Placeholder)" },
        { label: "Decoration", value: "Screen printing or In-Mould Labelling (IML) on bulk runs" },
        { label: "Drop Test Target", value: "1.2 m filled drop test tolerance (Placeholder)" }
      ],
      supplyNotes: [
        "Supplied nested to optimise freight volume for outstation wholesale buyers.",
        "Gasketed lid variant available for low-viscosity liquids.",
        "Custom wall weights available to match specific product density."
      ]
    },
    {
      id: "bp-302",
      sku: "BP-DRM-302 (Sample)",
      name: "Bulk HDPE Drums & IBC Tanks",
      category: "buckets",
      categoryLabel: "Buckets & Drums",
      isCutout: false,
      shortDesc: "High-molecular-weight HDPE vertical drums and steel-caged IBC tanks built for industrial liquid storage and transit.",
      fullDesc:
        "Sample product description — editable placeholder. Manufactured from blow-moulding HMW-HDPE resin with strong ESCR (Environmental Stress Crack Resistance) for lubricants, agro-inputs, water treatment chemicals, and bulk liquid transport.",
      polymer: "HMW-HDPE (Placeholder)",
      moq: "50 – 100 pcs (Sample MOQ)",
      leadTime: "8–12 business days (Placeholder)",
      packaging: "Unitised pallet wraps or container-load stacks (Placeholder)",
      primaryImage: "assets/images/prod-drums-bulk.jpg",
      primaryAlt: "Industrial vertical HDPE storage drums and caged intermediate bulk containers",
      gallery: [
        {
          src: "assets/images/prod-drums-bulk.jpg",
          alt: "Industrial vertical HDPE drums and caged IBC tanks at distribution yard",
          caption: "Bulk Drums & IBC Yard",
          isCutout: false
        },
        {
          src: "assets/images/prod-bucket-pail.png",
          alt: "Complementary 20L tamper-evident polypropylene utility pail",
          caption: "20L Utility Pail Companion",
          isCutout: true
        },
        {
          src: "assets/images/resin-compounding.jpg",
          alt: "Uniform polymer compounding pellets for chemical-resistant blow moulding",
          caption: "Compounded Resin Feed",
          isCutout: false
        }
      ],
      variants: [
        {
          id: "120l-drum",
          label: "120 L Drum",
          dimensions: "Ø 495 × 790 mm (Placeholder)",
          weight: "5.20 kg ± 3% (Sample)",
          loadCapacity: "120 L bulk fill (Sample)",
          moq: "100 pcs (Sample MOQ)"
        },
        {
          id: "210l-ribbed",
          label: "210 L Heavy Drum",
          dimensions: "Ø 585 × 930 mm (Placeholder)",
          weight: "8.80 kg ± 3% (Sample)",
          loadCapacity: "210 L industrial fill (Sample)",
          moq: "50 pcs (Sample MOQ)"
        },
        {
          id: "1000l-ibc",
          label: "1000 L Caged IBC",
          dimensions: "1200 × 1000 × 1160 mm (Placeholder)",
          weight: "56.0 kg incl. steel cage (Sample)",
          loadCapacity: "1,000 L bulk liquid (Sample)",
          moq: "10 units (Sample MOQ)"
        }
      ],
      colors: ["Industrial Teal / Blue", "Charcoal Black", "Natural Translucent"],
      specs: [
        { label: "Polymer Grade (Placeholder)", value: "Blow-Moulding High-Molecular-Weight HDPE" },
        { label: "Closure System (Placeholder)", value: "2-inch buttress bung caps or steel clamp-ring lid" },
        { label: "Chemical Compatibility", value: "Acids, alkalis, industrial surfactants (verify per MSDS)" },
        { label: "UV Stabilisation", value: "UV-8 outdoor additive package included" },
        { label: "IBC Valve (1000L)", value: "DN50 butterfly discharge valve with pallet base" },
        { label: "Testing Standard", value: "Hydrostatic leak pressure & drop check per batch (Placeholder)" }
      ],
      supplyNotes: [
        "Ideal for chemical formulators, agrochemical packers, and industrial plants.",
        "Available in food-grade virgin or industrial recycled outer layers.",
        "Full truckload scheduling supported for multi-state trade buyers."
      ]
    },
    {
      id: "bp-401",
      sku: "BP-CST-401 (Sample)",
      name: "Custom OEM Moulded Parts",
      category: "custom",
      categoryLabel: "Custom Moulding",
      isCutout: true,
      shortDesc: "Multi-cavity contract injection moulding for industrial housings, precision racks, technical trays, and OEM parts.",
      fullDesc:
        "Sample product description — editable placeholder. End-to-end contract manufacturing covering DFM review, single or multi-cavity steel mould fabrication, engineering resin selection, and automated robotic pick-and-place production runs.",
      polymer: "ABS / PP / Nylon / HDPE (Custom)",
      moq: "1,000 pcs (Sample MOQ)",
      leadTime: "Tooling + 14–21 days run (Placeholder)",
      packaging: "Compartmentalised trays or poly-lined master cartons (Placeholder)",
      primaryImage: "assets/images/prod-moulded-parts.png",
      primaryAlt: "Twin black multi-cavity injection-moulded OEM polymer components on runner",
      gallery: [
        {
          src: "assets/images/prod-moulded-parts.png",
          alt: "Twin glossy black injection-moulded OEM parts joined by sprue gate",
          caption: "Multi-Cavity OEM Shot",
          isCutout: true
        },
        {
          src: "assets/images/prod-moulded-rack.png",
          alt: "Precision injection-moulded modular grid rack component",
          caption: "Precision Grid Tooling",
          isCutout: true
        },
        {
          src: "assets/images/hero-factory.jpg",
          alt: "Robotic injection moulding press picking moulded trays onto conveyor",
          caption: "Automated Press Cell",
          isCutout: false
        },
        {
          src: "assets/images/factory-qa-caliper.jpg",
          alt: "Digital caliper first-article tolerance measurement",
          caption: "First-Article Inspection",
          isCutout: false
        }
      ],
      variants: [
        {
          id: "housing-series",
          label: "OEM Housing Spec",
          dimensions: "Custom per CAD / Drawing",
          weight: "50 g – 1,800 g shot capacity (Sample)",
          loadCapacity: "Per part engineering spec",
          moq: "1,000 pcs (Sample MOQ)"
        },
        {
          id: "tray-series",
          label: "Precision Rack / Tray",
          dimensions: "Custom per CAD / Drawing",
          weight: "150 g – 2,200 g shot capacity (Sample)",
          loadCapacity: "Per part engineering spec",
          moq: "500 pcs (Sample MOQ)"
        }
      ],
      colors: ["Matte Charcoal", "Gloss Black", "Industrial Red / Blue", "Custom Masterbatch Match"],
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
        "T1 first-article inspection samples supplied prior to mass production release.",
        "Flexible call-off scheduling for annual OEM supply contracts."
      ]
    },
    {
      id: "bp-402",
      sku: "BP-PLT-402 (Sample)",
      name: "Flat-Deck Warehouse Pallet",
      category: "custom",
      categoryLabel: "Custom Moulding",
      isCutout: true,
      shortDesc: "Structural injection-moulded HDPE warehouse pallet engineered for heavy racking, hygiene, and export logistics.",
      fullDesc:
        "Sample product description — editable placeholder. Moisture-proof, splinter-free alternative to timber pallets built for automated warehousing, clean-room dry storage, and multi-year regional freight circulation.",
      polymer: "Structural HDPE (Placeholder)",
      moq: "100 pcs (Sample MOQ)",
      leadTime: "7–14 business days (Placeholder)",
      packaging: "Stacked 12 pallets per transport column (Placeholder)",
      primaryImage: "assets/images/prod-pallet-single.png",
      primaryAlt: "Heavy-duty charcoal and blue structural HDPE 4-way entry warehouse pallet",
      gallery: [
        {
          src: "assets/images/prod-pallet-single.png",
          alt: "Heavy-duty charcoal and blue injection-moulded HDPE warehouse pallet",
          caption: "Single Structural Pallet",
          isCutout: true
        },
        {
          src: "assets/images/prod-pallet-family.png",
          alt: "Full range of solid-deck and ventilated-deck industrial plastic pallets",
          caption: "Full Pallet Lineup",
          isCutout: true
        },
        {
          src: "assets/images/factory-hall.jpg",
          alt: "Bliss Polymers injection manufacturing bay and stacked stock",
          caption: "Manufacturing Floor",
          isCutout: false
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
      colors: ["Charcoal + Cobalt Deck", "Full Charcoal Black", "Industrial Grey", "Custom Fleet Colour"],
      specs: [
        { label: "Polymer Grade (Placeholder)", value: "UV-stabilised Virgin or Recycled Structural HDPE" },
        { label: "Forklift Entry", value: "4-way forklift & 2-way hand-pallet jack entry" },
        { label: "Deck Surface", value: "Anti-slip textured deck inserts with retention rim" },
        { label: "Steel Reinforcement", value: "Optional galvanised steel bars for high-rack beams" },
        { label: "ISPM-15 Status", value: "Naturally exempt from fumigation for export shipments" },
        { label: "Washability", value: "Steam and pressure-washable non-porous surface" }
      ],
      supplyNotes: [
        "Direct long-life replacement for wooden warehouse pallets.",
        "Custom embossed company name or asset ID plates available on bulk orders.",
        "Zone-based wholesale transport rates quoted per truckload."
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
