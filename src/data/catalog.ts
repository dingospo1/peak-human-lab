// ── Types ──────────────────────────────────────────────────────────────────

export type CollectionSlug =
  | "performance"
  | "recovery"
  | "sleep"
  | "longevity";

export type ProductTypeSlug =
  | "sauna"
  | "red-light"
  | "hbot"
  | "ice-bath"
  | "pemf"
  | "accessories";

export interface CatalogCollection {
  slug: CollectionSlug;
  title: string;
  description: string;
}

export interface CatalogProductType {
  slug: ProductTypeSlug;
  title: string;
  shortDescription: string;
}

export interface CatalogProduct {
  id: string;
  slug: string;
  title: string;
  brand: string;
  productType: ProductTypeSlug;
  collections: CollectionSlug[];
  shortDescription: string;
  longDescription: string[];
  specs: Record<string, string>;
  priceMode: "from" | "fixed";
  price: number;
  currency: "USD";
  images: string[];
  availability: "in_stock" | "made_to_order" | "preorder";
  shippingEstimate: string;
  returnsSummary: string;
  warrantySummary: string;
  supplierUrl: string;
  tags: string[];
}

// ── Collection → Product Type mapping ──────────────────────────────────────

export const collectionTypeMap: Record<CollectionSlug, ProductTypeSlug[]> = {
  performance: ["ice-bath", "hbot"],
  recovery: ["sauna", "red-light", "pemf"],
  sleep: ["red-light", "pemf"],
  longevity: ["hbot", "sauna"],
};

// ── Collections ────────────────────────────────────────────────────────────

export const catalogCollections: CatalogCollection[] = [
  {
    slug: "performance",
    title: "Performance",
    description:
      "Equipment designed to support peak physical output and endurance training routines.",
  },
  {
    slug: "recovery",
    title: "Recovery",
    description:
      "Tools that support post-exercise recovery, relaxation, and muscle comfort.",
  },
  {
    slug: "sleep",
    title: "Sleep",
    description:
      "Products designed to support your evening wind-down routine and restful sleep environment.",
  },
  {
    slug: "longevity",
    title: "Longevity",
    description:
      "Equipment that supports holistic wellness routines for long-term wellbeing.",
  },
];

// ── Product Types ──────────────────────────────────────────────────────────

export const catalogProductTypes: CatalogProductType[] = [
  {
    slug: "sauna",
    title: "Sauna",
    shortDescription:
      "Indoor sauna cabins and infrared units for home use.",
  },
  {
    slug: "red-light",
    title: "Red Light",
    shortDescription:
      "Red and near-infrared light panels and devices for home routines.",
  },
  {
    slug: "hbot",
    title: "HBOT",
    shortDescription:
      "Hyperbaric oxygen chambers for controlled pressurised environments.",
  },
  {
    slug: "ice-bath",
    title: "Ice Bath",
    shortDescription:
      "Cold plunge tubs and chiller systems for cold-water routines.",
  },
  {
    slug: "pemf",
    title: "PEMF",
    shortDescription:
      "Pulsed electromagnetic field mats and devices for relaxation routines.",
  },
  {
    slug: "accessories",
    title: "Accessories",
    shortDescription:
      "Add-ons, replacement parts, and companion products.",
  },
];

// ── Products (16 total) ────────────────────────────────────────────────────

export const catalogProducts: CatalogProduct[] = [
  // ── Sauna (3) ────────────────────────────────────────────────────────────
  {
    id: "sauna-001",
    slug: "luxury-indoor-infrared-sauna-cabin",
    title: "Luxury Indoor Infrared Sauna Cabin",
    brand: "PeakHumanLab",
    productType: "sauna",
    collections: ["recovery", "longevity"],
    shortDescription:
      "Full-spectrum infrared sauna cabin for 2 persons. Supports relaxation and a soothing post-exercise routine.",
    longDescription: [
      "The Luxury Indoor Infrared Sauna Cabin is a 2-person home sauna built with Canadian hemlock wood and equipped with full-spectrum infrared heating panels.",
      "Features low-EMF carbon fibre heaters that provide even heat distribution across the cabin interior. Digital control panel allows precise temperature and timer adjustments.",
      "Integrated Bluetooth speaker system, chromotherapy lighting, and tempered glass door create a comfortable environment for daily relaxation routines.",
      "Designed for standard household installation with a dedicated 120V or 240V outlet. Assembly typically takes 45\u201360 minutes with two people.",
    ],
    specs: {
      "Dimensions (exterior)": "48\"W x 42\"D x 75\"H",
      "Dimensions (interior)": "44\"W x 38\"D x 68\"H",
      Capacity: "2 persons",
      "Heat Source": "Full-spectrum infrared (carbon fibre panels)",
      "EMF Level": "Low-EMF (<2 mG at seating position)",
      "Temperature Range": "100\u00b0F \u2013 150\u00b0F",
      "Warm-Up Time": "Approximately 15\u201320 minutes",
      "Power Requirement": "120V / 20A or 240V / 15A",
      "Wood Type": "Canadian hemlock",
      "Control Panel": "Digital with timer and temperature display",
      Extras: "Bluetooth speakers, chromotherapy LED lighting",
      Weight: "Approximately 280 lbs",
    },
    priceMode: "from",
    price: 2899,
    currency: "USD",
    images: ["/products/placeholders/sauna.svg"],
    availability: "made_to_order",
    shippingEstimate:
      "Processing: 3\u201310 business days. Delivery: 10\u201325 business days (freight, curbside).",
    returnsSummary:
      "30-day returns on eligible unused items. Custom configurations are non-returnable unless defective.",
    warrantySummary:
      "1-year limited warranty covering manufacturing defects in materials and workmanship. Heating elements covered for 2 years. Does not cover normal wear, misuse, or improper installation.",
    supplierUrl:
      "https://www.alibaba.com/product-detail/dry-sauna-room-luxury-indoor-infrared_1601068659121.html",
    tags: ["infrared", "full-spectrum", "2-person"],
  },
  {
    id: "sauna-002",
    slug: "ozone-home-sauna-house",
    title: "Ozone Home Sauna House",
    brand: "PeakHumanLab",
    productType: "sauna",
    collections: ["recovery", "longevity"],
    shortDescription:
      "Premium ozone-compatible home sauna with cedar construction. Supports a warm, relaxing environment.",
    longDescription: [
      "The Ozone Home Sauna House combines traditional sauna craftsmanship with ozone compatibility. Built from aromatic red cedar for natural moisture and heat resilience.",
      "Dual heating system supports both dry sauna sessions and optional ozone use. Interior includes an adjustable bench, footrest, and built-in towel hooks.",
      "The thick double-wall insulation retains heat efficiently, reducing energy consumption during longer sessions. Tempered glass panels on the door provide natural light.",
      "Fits standard residential rooms with 8-foot or higher ceilings. Professional installation recommended for ozone plumbing connections.",
    ],
    specs: {
      "Dimensions (exterior)": "52\"W x 48\"D x 80\"H",
      "Dimensions (interior)": "48\"W x 44\"D x 73\"H",
      Capacity: "2\u20133 persons",
      "Heat Source": "Traditional electric + ozone-compatible inlet",
      "Temperature Range": "110\u00b0F \u2013 185\u00b0F",
      "Warm-Up Time": "Approximately 20\u201330 minutes",
      "Power Requirement": "240V / 30A (dedicated circuit)",
      "Wood Type": "Red cedar",
      Insulation: "Double-wall with foil-backed insulation",
      "Control Panel": "Digital with timer, temperature, and safety shutoff",
      "Door Material": "8mm tempered glass",
      Weight: "Approximately 350 lbs",
    },
    priceMode: "from",
    price: 3499,
    currency: "USD",
    images: ["/products/placeholders/sauna.svg"],
    availability: "made_to_order",
    shippingEstimate:
      "Processing: 3\u201310 business days. Delivery: 10\u201325 business days (freight, curbside).",
    returnsSummary:
      "30-day returns on eligible unused items. Custom configurations are non-returnable unless defective.",
    warrantySummary:
      "1-year limited warranty covering manufacturing defects. Cedar wood and structural components covered for 3 years. Heater elements covered for 2 years. Does not cover cosmetic wear or ozone equipment.",
    supplierUrl:
      "https://www.alibaba.com/product-introduction/Creativity-Luxury-Ozone-Home-Sauna-House_1601249659635.html",
    tags: ["ozone", "cedar", "premium"],
  },
  {
    id: "sauna-003",
    slug: "compact-one-person-infrared-sauna",
    title: "Compact One-Person Infrared Sauna",
    brand: "PeakHumanLab",
    productType: "sauna",
    collections: ["recovery", "longevity"],
    shortDescription:
      "Space-efficient single-person infrared sauna. Low-EMF carbon fibre heating panels for a gentle, even warmth.",
    longDescription: [
      "The Compact One-Person Infrared Sauna is designed for smaller spaces without compromising on the sauna experience. Made from Canadian hemlock with a natural grain finish.",
      "Six low-EMF carbon fibre heating panels surround the user for 360-degree warmth. The compact footprint fits comfortably in a spare room, garage, or basement corner.",
      "Includes a built-in reading light, towel hooks, and an integrated control panel with digital temperature display. Assembly requires no special tools and takes approximately 30 minutes.",
      "Operates on a standard 120V household outlet, making it one of the most accessible home saunas available.",
    ],
    specs: {
      "Dimensions (exterior)": "36\"W x 36\"D x 72\"H",
      "Dimensions (interior)": "33\"W x 33\"D x 66\"H",
      Capacity: "1 person",
      "Heat Source": "Low-EMF carbon fibre infrared panels (x6)",
      "EMF Level": "Low-EMF (<1 mG at seating position)",
      "Temperature Range": "100\u00b0F \u2013 140\u00b0F",
      "Warm-Up Time": "Approximately 10\u201315 minutes",
      "Power Requirement": "120V / 15A (standard outlet)",
      "Wood Type": "Canadian hemlock",
      "Control Panel": "Digital with timer and temperature display",
      "Assembly Time": "Approximately 30 minutes, no special tools needed",
      Weight: "Approximately 165 lbs",
    },
    priceMode: "fixed",
    price: 1899,
    currency: "USD",
    images: ["/products/placeholders/sauna.svg"],
    availability: "in_stock",
    shippingEstimate:
      "Processing: 3\u201310 business days. Delivery: 10\u201325 business days (freight, curbside).",
    returnsSummary:
      "30-day returns on eligible unused items in original packaging.",
    warrantySummary:
      "1-year limited warranty covering manufacturing defects. Heating elements covered for 2 years. Standard household outlet required; does not cover damage from incorrect wiring.",
    supplierUrl:
      "https://www.alibaba.com/showroom/luxury-sauna.html",
    tags: ["compact", "1-person", "low-emf"],
  },

  // ── Red Light (3) ────────────────────────────────────────────────────────
  {
    id: "redlight-001",
    slug: "full-body-red-light-therapy-panel",
    title: "Full-Body Red Light Therapy Panel",
    brand: "PeakHumanLab",
    productType: "red-light",
    collections: ["recovery", "sleep"],
    shortDescription:
      "Professional-grade LED panel with red (660 nm) and near-infrared (850 nm) wavelengths. Supports a calming evening routine.",
    longDescription: [
      "The Full-Body Red Light Therapy Panel delivers dual-wavelength LED light across a large treatment area. The 660 nm (red) and 850 nm (near-infrared) wavelengths are among the most widely studied in photobiomodulation research.",
      "300 medical-grade LEDs are arranged in a precision array to provide even light distribution. Adjustable intensity lets you customise each session, from a gentle glow to full power output.",
      "The modular mounting system works with our floor stand (sold separately) or can be door-mounted with the included hanging kit. A built-in timer with auto-shutoff supports consistent session lengths.",
      "Suitable for use in any room. Low heat output and near-silent fan design make it comfortable for extended evening wind-down routines.",
    ],
    specs: {
      "Dimensions": "36\"H x 8.5\"W x 3\"D",
      "LED Count": "300 dual-chip LEDs",
      "Wavelengths": "660 nm (red) + 850 nm (near-infrared)",
      "Irradiance": ">100 mW/cm\u00b2 at 6 inches",
      "Beam Angle": "60 degrees",
      "Lifespan": "50,000+ hours",
      "Power Consumption": "300W",
      "Power Requirement": "110\u2013240V AC (universal)",
      "Cooling": "Built-in dual-fan cooling system",
      "Timer": "Built-in with auto-shutoff (up to 30 min)",
      "Mounting": "Door-hanging kit included; floor stand compatible",
      "Weight": "15 lbs",
    },
    priceMode: "fixed",
    price: 1299,
    currency: "USD",
    images: ["/products/placeholders/red-light.svg"],
    availability: "in_stock",
    shippingEstimate:
      "Processing: 1\u20133 business days. Delivery: 3\u20138 business days.",
    returnsSummary:
      "30-day returns on eligible unused items in original packaging.",
    warrantySummary:
      "2-year limited warranty covering LED array and electronics. LEDs rated for 50,000+ hours. Does not cover physical damage, water exposure, or use with incompatible power sources.",
    supplierUrl:
      "https://www.alibaba.com/product-detail/Redfy-Modular-Design-RT1000-PDT-Machine_1600655193556.html",
    tags: ["660nm", "850nm", "full-body"],
  },
  {
    id: "redlight-002",
    slug: "tabletop-red-light-panel",
    title: "Tabletop Red Light Panel",
    brand: "PeakHumanLab",
    productType: "red-light",
    collections: ["recovery", "sleep"],
    shortDescription:
      "Compact desktop red light panel for targeted use. Dual-wavelength design for face and upper body.",
    longDescription: [
      "The Tabletop Red Light Panel is a compact, desktop-friendly device that delivers the same dual-wavelength technology as our full-body panels in a smaller form factor.",
      "60 medical-grade LEDs emit at 660 nm (red) and 850 nm (near-infrared). The adjustable kickstand allows you to angle the panel for comfortable face, neck, or upper body exposure.",
      "Lightweight and portable, this panel is ideal for travel or small living spaces. Connects via a standard power cable with a simple on/off switch and intensity dial.",
      "Low heat output with passive cooling means zero fan noise, making it well-suited for quiet evening routines or office use.",
    ],
    specs: {
      "Dimensions": "12\"H x 8\"W x 2.5\"D",
      "LED Count": "60 dual-chip LEDs",
      "Wavelengths": "660 nm (red) + 850 nm (near-infrared)",
      "Irradiance": ">80 mW/cm\u00b2 at 6 inches",
      "Beam Angle": "60 degrees",
      "Lifespan": "50,000+ hours",
      "Power Consumption": "60W",
      "Power Requirement": "110\u2013240V AC (universal)",
      "Cooling": "Passive (fanless)",
      "Timer": "Manual on/off with intensity dial",
      "Mounting": "Built-in adjustable kickstand",
      "Weight": "3.5 lbs",
    },
    priceMode: "fixed",
    price: 399,
    currency: "USD",
    images: ["/products/placeholders/red-light.svg"],
    availability: "in_stock",
    shippingEstimate:
      "Processing: 1\u20133 business days. Delivery: 3\u20138 business days.",
    returnsSummary:
      "30-day returns on eligible unused items in original packaging.",
    warrantySummary:
      "2-year limited warranty covering LED array and electronics. Does not cover physical damage or cosmetic wear.",
    supplierUrl:
      "https://www.alibaba.com/product-detail/High-Quality-Top-Seller-Therapy-Panel_1601418364560.html",
    tags: ["compact", "desktop", "dual-wavelength"],
  },
  {
    id: "redlight-003",
    slug: "red-light-floor-stand",
    title: "Red Light Panel Floor Stand",
    brand: "PeakHumanLab",
    productType: "red-light",
    collections: ["recovery", "sleep"],
    shortDescription:
      "Adjustable-height steel floor stand for red light panels. Supports hands-free positioning at any angle.",
    longDescription: [
      "The Red Light Panel Floor Stand is a sturdy, adjustable-height steel stand designed to hold our full-body red light panels for hands-free use.",
      "Height adjusts from 30 inches to 78 inches, allowing seated or standing positioning. The pivoting bracket lets you angle the panel to target different body areas.",
      "Heavy-duty steel construction with a weighted base provides stability even with larger panels. Anti-slip rubber feet protect flooring and prevent movement during use.",
      "Assembly takes approximately 10 minutes with the included Allen key. Compatible with all PeakHumanLab red light panels and most third-party panels with standard mounting holes.",
    ],
    specs: {
      "Height Range": "30\" \u2013 78\" (adjustable)",
      "Base Dimensions": "18\" x 18\"",
      "Material": "Powder-coated steel",
      "Max Panel Weight": "25 lbs",
      "Panel Compatibility": "Universal mounting holes (standard spacing)",
      "Angle Adjustment": "180-degree pivot bracket",
      "Feet": "Anti-slip rubber pads",
      "Assembly": "Approximately 10 minutes, Allen key included",
      "Weight": "12 lbs",
    },
    priceMode: "fixed",
    price: 189,
    currency: "USD",
    images: ["/products/placeholders/accessories.svg"],
    availability: "in_stock",
    shippingEstimate:
      "Processing: 1\u20133 business days. Delivery: 3\u20138 business days.",
    returnsSummary:
      "30-day returns on eligible unused items in original packaging.",
    warrantySummary:
      "1-year limited warranty covering manufacturing defects in materials. Does not cover cosmetic scratches or damage from overloading beyond max panel weight.",
    supplierUrl:
      "https://www.alibaba.com/showroom/red-light-therapy-stand.html",
    tags: ["stand", "adjustable", "steel"],
  },

  // ── HBOT (2) ─────────────────────────────────────────────────────────────
  {
    id: "hbot-001",
    slug: "hard-shell-sitting-hyperbaric-chamber",
    title: "Hard-Shell Sitting Hyperbaric Chamber",
    brand: "PeakHumanLab",
    productType: "hbot",
    collections: ["performance", "longevity"],
    shortDescription:
      "Sitting-style hard-shell hyperbaric chamber with digital pressure controls. Designed for controlled pressurised wellness routines.",
    longDescription: [
      "The Hard-Shell Sitting Hyperbaric Chamber is a residential-grade pressurised chamber designed for seated use. The rigid acrylic and steel construction provides consistent internal pressure.",
      "Digital pressure controller allows precise adjustments between 1.3 and 1.5 ATA. Built-in pressure relief valve and emergency release handle ensure safe operation at all times.",
      "Interior features include a comfortable padded seat, reading light, intercom system, and a transparent viewing window for natural light and reduced claustrophobia.",
      "Requires a dedicated room or garage space. The integrated oxygen concentrator (included) connects directly to the chamber. Professional installation and initial calibration included with purchase.",
    ],
    specs: {
      "Dimensions (exterior)": "42\"W x 42\"D x 68\"H",
      "Dimensions (interior)": "36\" diameter x 60\"H (seated clearance)",
      "Chamber Type": "Hard-shell (steel + acrylic)",
      "Pressure Range": "1.3 \u2013 1.5 ATA",
      "Pressurisation Time": "Approximately 8\u201312 minutes to target pressure",
      "Oxygen Concentrator": "Included (10L/min)",
      "Safety Features": "Pressure relief valve, emergency release handle, intercom",
      "Viewing Window": "Transparent acrylic panel",
      "Power Requirement": "120V / 20A (dedicated circuit)",
      "Noise Level": "< 55 dB during operation",
      "Certification": "CE marked",
      "Weight": "Approximately 450 lbs",
    },
    priceMode: "from",
    price: 7999,
    currency: "USD",
    images: ["/products/placeholders/hbot.svg"],
    availability: "made_to_order",
    shippingEstimate:
      "Processing: 3\u201310 business days. Delivery: 10\u201325 business days (freight, curbside).",
    returnsSummary:
      "30-day returns on eligible unused items. Custom configurations are non-returnable unless defective.",
    warrantySummary:
      "2-year limited warranty covering chamber shell, seals, and pressure system components. Oxygen concentrator covered for 1 year. Professional installation and initial calibration included. Does not cover wear items (seals, filters) after warranty period.",
    supplierUrl:
      "https://www.alibaba.com/product-detail/HBOT-Chamber-Hard-Shell-Sitting-Hyperbaric_1601685909505.html",
    tags: ["hard-shell", "sitting", "digital-controls"],
  },
  {
    id: "hbot-002",
    slug: "lying-hyperbaric-oxygen-chamber",
    title: "Lying Hyperbaric Oxygen Chamber",
    brand: "PeakHumanLab",
    productType: "hbot",
    collections: ["performance", "longevity"],
    shortDescription:
      "Full-length lying hyperbaric chamber with transparent viewing window. Supports comfortable, extended pressurised sessions.",
    longDescription: [
      "The Lying Hyperbaric Oxygen Chamber provides a full-length reclined position for maximum comfort during pressurised sessions. The steel and acrylic construction supports consistent pressure delivery.",
      "Adjustable pressure from 1.3 to 2.0 ATA with a precision digital controller. Dual pressure relief valves and an emergency depressurisation system provide redundant safety.",
      "The full-length transparent canopy reduces the enclosed feeling and allows natural light into the chamber. Interior includes a memory foam mattress, pillow, intercom, and interior lighting.",
      "This is a made-to-order item with professional delivery, installation, and calibration included. Requires a dedicated space of at least 8 feet x 4 feet and a 240V dedicated circuit.",
    ],
    specs: {
      "Dimensions (exterior)": "90\"L x 36\"W x 42\"H",
      "Dimensions (interior)": "84\"L x 30\"W x 36\"H",
      "Chamber Type": "Hard-shell (steel frame + acrylic canopy)",
      "Pressure Range": "1.3 \u2013 2.0 ATA",
      "Pressurisation Time": "Approximately 10\u201315 minutes to target pressure",
      "Oxygen Concentrator": "Included (10L/min dual-output)",
      "Safety Features": "Dual pressure relief valves, emergency depressurisation, intercom",
      "Canopy": "Full-length transparent acrylic",
      "Interior": "Memory foam mattress, pillow, LED interior lighting",
      "Power Requirement": "240V / 30A (dedicated circuit)",
      "Noise Level": "< 55 dB during operation",
      "Certification": "CE marked",
      "Weight": "Approximately 650 lbs",
    },
    priceMode: "from",
    price: 11499,
    currency: "USD",
    images: ["/products/placeholders/hbot.svg"],
    availability: "made_to_order",
    shippingEstimate:
      "Processing: 3\u201310 business days. Delivery: 15\u201335 business days (custom/made-to-order).",
    returnsSummary:
      "Custom/made-to-order item. Non-returnable unless damaged or defective on arrival.",
    warrantySummary:
      "3-year limited warranty covering chamber shell, canopy, seals, and pressure system. Oxygen concentrator covered for 1 year. Professional installation and calibration included. Does not cover wear items or damage from improper use.",
    supplierUrl:
      "https://www.alibaba.com/product-detail/Hard-Shell-Hyperbaric-Oxygen-Chamber-CE_1601683845584.html",
    tags: ["lying", "full-length", "viewing-window"],
  },

  // ── Ice Bath (3) ─────────────────────────────────────────────────────────
  {
    id: "icebath-001",
    slug: "all-in-one-cold-plunge-with-chiller",
    title: "All-in-One Cold Plunge with Chiller",
    brand: "PeakHumanLab",
    productType: "ice-bath",
    collections: ["performance"],
    shortDescription:
      "Self-contained cold plunge tub with integrated chiller unit. Maintains consistent water temperature for cold-water routines.",
    longDescription: [
      "The All-in-One Cold Plunge with Chiller is a self-contained cold water immersion system. The integrated chiller maintains water temperature between 37\u00b0F and 60\u00b0F without the need for ice.",
      "Built from double-walled insulated acrylic with a stainless-steel frame. The filtration and sanitation system keeps water clean between uses, reducing the need for frequent water changes.",
      "Digital control panel provides precise temperature setting, session timer, and filter status alerts. Quiet compressor design keeps noise levels comfortable for indoor or outdoor placement.",
      "Fits through standard doorways and can be placed on any level, reinforced floor surface. Includes a fitted insulated cover to maintain temperature when not in use.",
    ],
    specs: {
      "Dimensions (exterior)": "60\"L x 30\"W x 28\"H",
      "Dimensions (interior)": "55\"L x 26\"W x 24\"H",
      "Water Capacity": "Approximately 80 gallons",
      "Temperature Range": "37\u00b0F \u2013 60\u00b0F",
      "Chiller Type": "Integrated compressor chiller",
      "Cooling Time": "Approximately 3\u20134 hours to reach 37\u00b0F from ambient",
      "Filtration": "Built-in ozone + mechanical filter",
      "Insulation": "Double-wall with foam core",
      "Power Requirement": "120V / 15A (standard outlet)",
      "Noise Level": "< 50 dB at 3 feet",
      "Cover": "Insulated cover included",
      "Weight (empty)": "Approximately 180 lbs",
    },
    priceMode: "from",
    price: 3299,
    currency: "USD",
    images: ["/products/placeholders/ice-bath.svg"],
    availability: "made_to_order",
    shippingEstimate:
      "Processing: 3\u201310 business days. Delivery: 10\u201325 business days (freight, curbside).",
    returnsSummary:
      "30-day returns on eligible unused items. Return shipping paid by customer for oversized freight.",
    warrantySummary:
      "2-year limited warranty covering tub shell, chiller compressor, and filtration system. Does not cover cosmetic damage, water damage from improper drainage, or filter replacement cartridges.",
    supplierUrl:
      "https://www.alibaba.com/product-detail/TOPTION-All-One-Tubs-Chiller-Machine_1601331679905.html",
    tags: ["integrated-chiller", "self-contained"],
  },
  {
    id: "icebath-002",
    slug: "luxury-cold-plunge-tub",
    title: "Luxury Cold Plunge Tub",
    brand: "PeakHumanLab",
    productType: "ice-bath",
    collections: ["performance"],
    shortDescription:
      "Premium insulated cold plunge tub with stainless-steel interior. Pairs with an external chiller for precise temperature control.",
    longDescription: [
      "The Luxury Cold Plunge Tub is a premium cold water immersion tub featuring a hand-finished stainless-steel interior and an insulated hardwood exterior shell.",
      "Designed to pair with an external chiller (sold separately or bundled) for precise temperature control down to 37\u00b0F. Plumbing connections are pre-installed for quick chiller hookup.",
      "The deep-soak design allows full shoulder immersion. Ergonomic interior contours support a comfortable seated position. Built-in overflow drain and easy-access drain valve simplify water management.",
      "Suitable for indoor or covered outdoor placement. The hardwood exterior is treated with marine-grade sealant for weather resilience. Insulated cover included to maintain temperature.",
    ],
    specs: {
      "Dimensions (exterior)": "65\"L x 32\"W x 30\"H",
      "Dimensions (interior)": "60\"L x 28\"W x 26\"H",
      "Water Capacity": "Approximately 100 gallons",
      "Temperature Range": "37\u00b0F \u2013 ambient (with external chiller)",
      "Shell Material": "304 stainless steel interior",
      "Exterior": "Insulated hardwood with marine-grade sealant",
      "Insulation": "Closed-cell foam, R-value 10+",
      "Plumbing": "Pre-installed connections for external chiller",
      "Drain": "Built-in overflow + bottom drain valve",
      "Cover": "Insulated cover included",
      "Weight (empty)": "Approximately 220 lbs",
    },
    priceMode: "from",
    price: 4499,
    currency: "USD",
    images: ["/products/placeholders/ice-bath.svg"],
    availability: "made_to_order",
    shippingEstimate:
      "Processing: 3\u201310 business days. Delivery: 10\u201325 business days (freight, curbside).",
    returnsSummary:
      "30-day returns on eligible unused items. Return shipping paid by customer for oversized freight.",
    warrantySummary:
      "3-year limited warranty covering stainless-steel shell and structural components. Hardwood exterior covered for 1 year against material defects. Does not cover external chiller (covered separately) or cosmetic wear.",
    supplierUrl:
      "https://www.alibaba.com/showroom/luxury-cold-plunge-tub-chiller.html",
    tags: ["stainless-steel", "insulated", "premium"],
  },
  {
    id: "icebath-003",
    slug: "portable-ice-bath-tub",
    title: "Portable Ice Bath Tub",
    brand: "PeakHumanLab",
    productType: "ice-bath",
    collections: ["performance"],
    shortDescription:
      "Foldable, portable cold plunge tub for indoor or outdoor use. Quick setup with insulated walls to maintain temperature.",
    longDescription: [
      "The Portable Ice Bath Tub is a foldable cold plunge solution for athletes and wellness enthusiasts who want cold water immersion without a permanent installation.",
      "Triple-layer insulated walls (PVC outer, foam core, waterproof inner) maintain water temperature for extended sessions. The reinforced frame supports the full weight of water and user.",
      "Sets up in under 2 minutes with no tools required. Folds flat for compact storage or travel. Includes a fitted thermal cover and drain hose for easy water removal.",
      "Use with ice for traditional cold plunges or connect to a portable chiller for hands-free temperature control. Suitable for indoor bathrooms, patios, garages, or outdoor decks.",
    ],
    specs: {
      "Dimensions (set up)": "45\"L x 26\"W x 26\"H",
      "Dimensions (folded)": "26\" x 18\" x 6\" (flat pack)",
      "Water Capacity": "Approximately 60 gallons",
      "Wall Construction": "Triple-layer (PVC + foam + waterproof liner)",
      "Frame": "Reinforced steel frame",
      "Max User Weight": "300 lbs",
      "Cover": "Fitted thermal cover included",
      "Drain": "Drain hose included",
      "Setup Time": "Under 2 minutes, no tools required",
      "Chiller Compatible": "Yes (external chiller sold separately)",
      "Weight": "18 lbs",
    },
    priceMode: "fixed",
    price: 899,
    currency: "USD",
    images: ["/products/placeholders/ice-bath.svg"],
    availability: "in_stock",
    shippingEstimate:
      "Processing: 1\u20133 business days. Delivery: 3\u20138 business days.",
    returnsSummary:
      "30-day returns on eligible unused items in original packaging.",
    warrantySummary:
      "1-year limited warranty covering frame, seams, and insulation. Does not cover punctures, misuse, or exposure to temperatures above the rated limit.",
    supplierUrl:
      "https://www.alibaba.com/product-introduction/Luxury-Chiller-For-Ice-Ice-Bath_1600826027233.html",
    tags: ["portable", "foldable", "indoor-outdoor"],
  },

  // ── PEMF (3) ─────────────────────────────────────────────────────────────
  {
    id: "pemf-001",
    slug: "full-body-pemf-therapy-mat",
    title: "Full-Body PEMF Therapy Mat",
    brand: "PeakHumanLab",
    productType: "pemf",
    collections: ["recovery", "sleep"],
    shortDescription:
      "Full-length PEMF mat with adjustable intensity and timer. Supports a calming relaxation routine before sleep.",
    longDescription: [
      "The Full-Body PEMF Therapy Mat delivers pulsed electromagnetic field stimulation across a full-length mat surface. Designed for daily relaxation routines as part of a wellness regimen.",
      "10 copper coils are distributed evenly along the mat to provide consistent field coverage from head to toe. Adjustable intensity from 1 to 10 allows you to customise each session.",
      "The digital controller includes pre-set programmes for relaxation, sleep preparation, and general wellness. Built-in timer with auto-shutoff supports session lengths from 10 to 60 minutes.",
      "The mat surface is made from durable, easy-to-clean vegan leather. Rolls up for storage and includes a carrying bag for portability.",
    ],
    specs: {
      "Dimensions": "72\"L x 24\"W x 1\"H",
      "Coils": "10 copper coils (evenly distributed)",
      "Frequency Range": "1 \u2013 30 Hz",
      "Intensity Levels": "10 levels (adjustable)",
      "Programmes": "3 pre-set + manual mode",
      "Timer": "10 \u2013 60 minutes with auto-shutoff",
      "Power Requirement": "110\u2013240V AC (universal adapter included)",
      "Surface Material": "Vegan leather, easy-clean",
      "Storage": "Rolls up; carrying bag included",
      "Certifications": "FCC, CE",
      "Weight": "8 lbs",
    },
    priceMode: "fixed",
    price: 1499,
    currency: "USD",
    images: ["/products/placeholders/pemf.svg"],
    availability: "in_stock",
    shippingEstimate:
      "Processing: 1\u20133 business days. Delivery: 3\u20138 business days.",
    returnsSummary:
      "30-day returns on eligible unused items in original packaging.",
    warrantySummary:
      "2-year limited warranty covering coils, controller, and electronics. Does not cover surface wear, tears, or damage from liquids.",
    supplierUrl:
      "https://www.alibaba.com/showroom/pemf-therapy-mat.html",
    tags: ["full-body", "adjustable", "timer"],
  },
  {
    id: "pemf-002",
    slug: "pemf-infrared-combo-mat",
    title: "PEMF + Infrared Combo Mat",
    brand: "PeakHumanLab",
    productType: "pemf",
    collections: ["recovery", "sleep"],
    shortDescription:
      "Dual-function mat combining PEMF and far-infrared heat. Supports a soothing wind-down routine with gentle warmth.",
    longDescription: [
      "The PEMF + Infrared Combo Mat combines pulsed electromagnetic field stimulation with far-infrared heating in a single full-body mat. Two modalities can be used independently or together.",
      "Far-infrared heating elements warm the mat surface up to 150\u00b0F, providing gentle radiant heat that complements the PEMF stimulation. Temperature is precisely controlled via the digital remote.",
      "12 PEMF copper coils and carbon fibre far-infrared elements are layered within the mat for even energy distribution. Adjustable intensity and temperature let you fine-tune each session.",
      "The mat surface features durable vegan leather with an embedded EMF-shielding layer. Includes a digital controller with pre-set programmes and a premium carrying case.",
    ],
    specs: {
      "Dimensions": "72\"L x 24\"W x 1.5\"H",
      "PEMF Coils": "12 copper coils",
      "PEMF Frequency Range": "1 \u2013 30 Hz",
      "Infrared Type": "Far-infrared (carbon fibre elements)",
      "Temperature Range": "85\u00b0F \u2013 150\u00b0F",
      "Intensity Levels": "10 levels (PEMF) + precise temperature control (IR)",
      "Programmes": "5 pre-set + manual mode",
      "Timer": "10 \u2013 90 minutes with auto-shutoff",
      "Power Requirement": "110\u2013240V AC (universal adapter included)",
      "Surface Material": "Vegan leather with EMF-shielding layer",
      "Certifications": "FCC, CE",
      "Weight": "12 lbs",
    },
    priceMode: "fixed",
    price: 1899,
    currency: "USD",
    images: ["/products/placeholders/pemf.svg"],
    availability: "in_stock",
    shippingEstimate:
      "Processing: 1\u20133 business days. Delivery: 3\u20138 business days.",
    returnsSummary:
      "30-day returns on eligible unused items in original packaging.",
    warrantySummary:
      "2-year limited warranty covering PEMF coils, infrared elements, controller, and electronics. Does not cover surface wear, tears, or damage from liquids.",
    supplierUrl:
      "https://www.alibaba.com/showroom/higherdose-infrared-pemf-mat.html",
    tags: ["combo", "infrared", "dual-function"],
  },
  {
    id: "pemf-003",
    slug: "pemf-wellness-bed",
    title: "PEMF Wellness Bed",
    brand: "PeakHumanLab",
    productType: "pemf",
    collections: ["recovery", "sleep"],
    shortDescription:
      "Professional-grade PEMF bed with multiple programme modes. Supports deep relaxation as part of a daily wellness routine.",
    longDescription: [
      "The PEMF Wellness Bed is a professional-grade pulsed electromagnetic field system built into a full-size treatment bed. Designed for dedicated wellness spaces, home gyms, or treatment rooms.",
      "24 high-output copper coils are arranged in 6 independently controlled zones (head, shoulders, upper back, lower back, hips, legs). Each zone can be set to a different intensity and frequency.",
      "The integrated digital controller offers 10 pre-set programmes and full manual mode. Session timer supports up to 120 minutes with auto-shutoff. Built-in memory saves your preferred settings.",
      "The bed frame is constructed from powder-coated steel with a cushioned, washable vinyl surface. Adjustable bed height and an optional tilting headrest adapt to different body types and preferences.",
    ],
    specs: {
      "Dimensions": "78\"L x 30\"W x 24\"H (adjustable height)",
      "PEMF Coils": "24 high-output copper coils",
      "Zones": "6 independently controlled zones",
      "Frequency Range": "1 \u2013 50 Hz",
      "Intensity Levels": "15 levels per zone",
      "Programmes": "10 pre-set + manual mode with memory",
      "Timer": "10 \u2013 120 minutes with auto-shutoff",
      "Power Requirement": "120V / 15A (dedicated outlet recommended)",
      "Frame": "Powder-coated steel",
      "Surface Material": "Cushioned washable vinyl",
      "Certifications": "FCC, CE",
      "Weight": "95 lbs",
    },
    priceMode: "from",
    price: 4999,
    currency: "USD",
    images: ["/products/placeholders/pemf.svg"],
    availability: "made_to_order",
    shippingEstimate:
      "Processing: 3\u201310 business days. Delivery: 10\u201325 business days (freight, curbside).",
    returnsSummary:
      "30-day returns on eligible unused items. Custom configurations are non-returnable unless defective.",
    warrantySummary:
      "3-year limited warranty covering PEMF coils, controller, electronics, and bed frame. Surface material covered for 1 year. Does not cover normal wear, tears, or damage from liquids or misuse.",
    supplierUrl:
      "https://www.alibaba.com/showroom/pemf-bed.html",
    tags: ["professional", "multi-programme", "bed"],
  },

  // ── Accessories (2) ──────────────────────────────────────────────────────
  {
    id: "acc-001",
    slug: "sauna-bucket-and-ladle-set",
    title: "Sauna Bucket & Ladle Set",
    brand: "PeakHumanLab",
    productType: "accessories",
    collections: [],
    shortDescription:
      "Handcrafted cedar bucket and ladle set for traditional sauna use. Complements any home sauna setup.",
    longDescription: [
      "The Sauna Bucket & Ladle Set is handcrafted from aromatic red cedar, providing a traditional sauna accessory that complements any home sauna environment.",
      "The 1-gallon bucket features a liner insert for easy cleaning and a rope handle for comfortable carrying. The matching ladle has a long handle for safe water pouring onto sauna stones.",
      "Cedar naturally resists moisture, mildew, and warping, making it ideal for the high-humidity sauna environment. The warm cedar aroma adds to the overall sauna experience.",
      "A simple, well-made accessory that enhances any home sauna ritual.",
    ],
    specs: {
      "Bucket Dimensions": "8\" diameter x 9\"H",
      "Bucket Capacity": "1 gallon",
      "Ladle Length": "18\"",
      "Material": "Red cedar with stainless-steel liner",
      "Handle": "Rope handle (bucket), wood handle (ladle)",
      "Care": "Rinse after use, air dry",
      "Weight": "2 lbs (set)",
    },
    priceMode: "fixed",
    price: 59,
    currency: "USD",
    images: ["/products/placeholders/accessories.svg"],
    availability: "in_stock",
    shippingEstimate:
      "Processing: 1\u20133 business days. Delivery: 3\u20138 business days.",
    returnsSummary:
      "30-day returns on eligible unused items in original packaging.",
    warrantySummary:
      "90-day warranty covering manufacturing defects. Does not cover normal wear, warping from prolonged water exposure, or cosmetic changes to wood grain.",
    supplierUrl: "",
    tags: ["cedar", "sauna-accessory"],
  },
  {
    id: "acc-002",
    slug: "cold-plunge-water-treatment-kit",
    title: "Cold Plunge Water Treatment Kit",
    brand: "PeakHumanLab",
    productType: "accessories",
    collections: [],
    shortDescription:
      "Non-toxic water treatment tablets and test strips to keep cold plunge water clean between changes.",
    longDescription: [
      "The Cold Plunge Water Treatment Kit provides everything you need to maintain clean, fresh water in your cold plunge tub between full water changes.",
      "Includes 60 non-toxic water treatment tablets and 50 test strips for monitoring pH and sanitiser levels. Each tablet treats up to 100 gallons of water.",
      "The treatment formula is designed specifically for cold water environments where traditional pool chemicals may be less effective. No harsh chlorine smell or skin irritation.",
      "Simple instructions and a treatment schedule card are included for easy maintenance. One kit provides approximately 2\u20133 months of treatment depending on usage frequency.",
    ],
    specs: {
      "Tablets": "60 non-toxic water treatment tablets",
      "Test Strips": "50 pH + sanitiser test strips",
      "Treatment Capacity": "Up to 100 gallons per tablet",
      "Supply Duration": "Approximately 2\u20133 months",
      "Chemical Type": "Non-chlorine, non-toxic",
      "Compatibility": "All cold plunge tubs, ice baths, and cold water vessels",
      "Storage": "Store in cool, dry place",
      "Weight": "0.5 lbs",
    },
    priceMode: "fixed",
    price: 34,
    currency: "USD",
    images: ["/products/placeholders/accessories.svg"],
    availability: "in_stock",
    shippingEstimate:
      "Processing: 1\u20133 business days. Delivery: 3\u20138 business days.",
    returnsSummary:
      "30-day returns on eligible unused items in original packaging.",
    warrantySummary:
      "Consumable product. No warranty. Satisfaction guarantee: contact us within 30 days if the product does not perform as described.",
    supplierUrl: "",
    tags: ["water-treatment", "ice-bath-accessory"],
  },
];

// ── Helper functions ───────────────────────────────────────────────────────

export function getCatalogProductBySlug(
  slug: string
): CatalogProduct | undefined {
  return catalogProducts.find((p) => p.slug === slug);
}

export function getProductsByCollection(
  collectionSlug: CollectionSlug
): CatalogProduct[] {
  return catalogProducts.filter((p) =>
    p.collections.includes(collectionSlug)
  );
}

export function getProductsByType(
  typeSlug: ProductTypeSlug
): CatalogProduct[] {
  return catalogProducts.filter((p) => p.productType === typeSlug);
}

export function getAllProducts(): CatalogProduct[] {
  return catalogProducts;
}

export function getCollectionBySlug(
  slug: string
): CatalogCollection | undefined {
  return catalogCollections.find((c) => c.slug === slug);
}

export function getProductTypeBySlug(
  slug: string
): CatalogProductType | undefined {
  return catalogProductTypes.find((t) => t.slug === slug);
}

export function getTypesForCollection(
  collectionSlug: CollectionSlug
): CatalogProductType[] {
  const typeSlugs = collectionTypeMap[collectionSlug] || [];
  return catalogProductTypes.filter((t) =>
    typeSlugs.includes(t.slug)
  );
}

export function getRelatedCatalogProducts(
  product: CatalogProduct,
  limit = 4
): CatalogProduct[] {
  return catalogProducts
    .filter(
      (p) =>
        p.id !== product.id &&
        (p.productType === product.productType ||
          p.collections.some((c) => product.collections.includes(c)))
    )
    .slice(0, limit);
}
