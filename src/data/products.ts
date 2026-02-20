export interface ProductVariant {
  name: string;
  price: number;
  compareAtPrice?: number;
  inStock: boolean;
}

export interface Product {
  slug: string;
  title: string;
  brand: string;
  brandSlug: string;
  price: number;
  compareAtPrice?: number;
  description: string;
  shortDescription: string;
  images: string[];
  category: "eat" | "move" | "mind" | "sleep";
  tags: string[];
  variants: ProductVariant[];
  ingredients?: string;
  suggestedUse?: string;
  inStock: boolean;
  rating: number;
  reviewCount: number;
  badge?: "bestseller" | "new" | "sale";
}

export interface Collection {
  slug: string;
  title: string;
  description: string;
  image?: string;
  category?: "eat" | "move" | "mind" | "sleep";
}

export const collections: Collection[] = [
  {
    slug: "eat",
    title: "Eat",
    description:
      "From food to supplements, EAT to enhance your wellbeing from the inside.",
    category: "eat",
  },
  {
    slug: "move",
    title: "Move",
    description:
      "Equipment, recovery tools, and supplements to fuel your movement practice.",
    category: "move",
  },
  {
    slug: "mind",
    title: "Mind",
    description:
      "Nootropics, adaptogens, and tools to sharpen focus and nurture mental clarity.",
    category: "mind",
  },
  {
    slug: "sleep",
    title: "Sleep",
    description:
      "Supplements, tech, and rituals to optimise your sleep and recovery.",
    category: "sleep",
  },
  {
    slug: "bestsellers",
    title: "Bestsellers",
    description:
      "Our best selling products among the world's best wellbeing brands.",
  },
  {
    slug: "gut-health",
    title: "Gut Health",
    description:
      "Nourish your digestion and nurture wellbeing from the inside.",
    category: "eat",
  },
  {
    slug: "electrolytes",
    title: "Electrolytes",
    description:
      "Stay hydrated and balanced with premium electrolyte formulations.",
    category: "move",
  },
  {
    slug: "immunity",
    title: "Immunity",
    description:
      "Support your body's natural defences with targeted nutrition.",
    category: "eat",
  },
  {
    slug: "longevity",
    title: "Longevity",
    description:
      "Science-backed supplements and tools for healthy ageing.",
  },
  {
    slug: "tech",
    title: "Tech",
    description:
      "Cutting-edge wellness technology for tracking and recovery.",
    category: "move",
  },
];

export const products: Product[] = [
  {
    slug: "pique-sun-goddess-matcha",
    title: "Sun Goddess Matcha",
    brand: "Pique",
    brandSlug: "pique",
    price: 49.99,
    description:
      "Organic ceremonial-grade matcha sourced from Kagoshima, Japan. Stone-ground using traditional methods, with a naturally smooth, umami flavour and a refined profile for daily matcha rituals. Rich in antioxidants, naturally occurring caffeine and L-theanine for calm, sustained energy without the jitters.",
    shortDescription:
      "Organic ceremonial-grade matcha sourced from Kagoshima, Japan. Stone-ground using traditional methods.",
    images: [
      "https://cdn.shopify.com/s/files/1/0405/7291/1765/files/1_21485d73-1b2d-4723-893f-58bc72ee2427.png?v=1770043362",
      "https://cdn.shopify.com/s/files/1/0405/7291/1765/files/2_e4dec4cc-4c60-4ffa-969e-caba11391f30.png?v=1770043363",
      "https://cdn.shopify.com/s/files/1/0405/7291/1765/files/3_12fc08dc-43e6-45d5-87b5-ea6e1d0974b5.png?v=1770043362",
    ],
    category: "eat",
    tags: ["matcha", "antioxidants", "energy", "bestsellers", "new"],
    variants: [{ name: "28ct", price: 49.99, inStock: true }],
    ingredients: "100% organic ceremonial grade matcha from Japan.",
    suggestedUse:
      "For cold matcha: add 1 sachet to 240ml of cold water and shake. For hot matcha: add 1 sachet to 60ml of hot water (80°C), whisk, then top with 180ml of hot water or milk.",
    inStock: true,
    rating: 4.8,
    reviewCount: 142,
    badge: "bestseller",
  },
  {
    slug: "lmnt-recharge-electrolytes-citrus-salt",
    title: "Recharge Electrolytes - Citrus Salt",
    brand: "LMNT",
    brandSlug: "lmnt",
    price: 44.99,
    description:
      "Stay refreshed with LMNT Recharge Electrolytes. A zero-sugar blend of sodium, magnesium, and potassium for everyday balance. Supports normal muscle function and helps maintain electrolyte balance with a crisp lemon and lime taste.",
    shortDescription:
      "Zero-sugar electrolyte blend of sodium, magnesium, and potassium for everyday balance.",
    images: [
      "https://cdn.shopify.com/s/files/1/0405/7291/1765/files/33.jpg?v=1760973642",
      "https://cdn.shopify.com/s/files/1/0405/7291/1765/files/download_609f19d3-161e-41e7-95c4-e7e8c8a1dbe5.jpg?v=1763380185",
      "https://cdn.shopify.com/s/files/1/0405/7291/1765/files/12_d3b46158-4a7c-4bf8-8773-e8dbba0f79e5.webp?v=1770392667",
    ],
    category: "move",
    tags: ["electrolytes", "hydration", "energy", "bestsellers"],
    variants: [{ name: "30 sachets", price: 44.99, inStock: true }],
    ingredients:
      "Salt, Citric Acid, Potassium Chloride, Magnesium Malate, Natural Lemon & Lime Flavours, Steviol Glycosides.",
    suggestedUse:
      "Mix 1 sachet with 450-500ml of water. Consume during or after exercise, or any time you need hydration support.",
    inStock: true,
    rating: 4.9,
    reviewCount: 287,
    badge: "bestseller",
  },
  {
    slug: "lmnt-recharge-electrolytes-watermelon-salt",
    title: "Recharge Electrolytes - Watermelon Salt",
    brand: "LMNT",
    brandSlug: "lmnt",
    price: 44.99,
    description:
      "LMNT Recharge Electrolytes in refreshing watermelon flavour. Zero sugar, zero artificial ingredients. Formulated with the perfect ratio of sodium, potassium, and magnesium.",
    shortDescription:
      "Zero-sugar watermelon electrolyte blend with sodium, potassium, and magnesium.",
    images: [
      "https://cdn.shopify.com/s/files/1/0405/7291/1765/files/33.jpg?v=1760973642",
    ],
    category: "move",
    tags: ["electrolytes", "hydration", "energy"],
    variants: [{ name: "30 sachets", price: 44.99, inStock: true }],
    inStock: true,
    rating: 4.8,
    reviewCount: 193,
  },
  {
    slug: "good-green-vitality",
    title: "Good Green Vitality",
    brand: "Nuzest",
    brandSlug: "nuzest",
    price: 68.49,
    description:
      "75+ ingredients for daily wellbeing in one scoop. Combines greens, fruits, and vegetables with 24 vitamins and minerals supporting immune function, energy levels, and cognitive performance. Hypoallergenic and gluten-free.",
    shortDescription:
      "75+ ingredients for daily wellbeing in one scoop. 24 vitamins and minerals.",
    images: [
      "https://cdn.shopify.com/s/files/1/0405/7291/1765/products/Frame317.jpg?v=1666234041",
    ],
    category: "eat",
    tags: ["greens", "immunity", "energy", "bestsellers"],
    variants: [
      { name: "300g", price: 68.49, inStock: true },
      { name: "750g", price: 135.99, inStock: true },
    ],
    suggestedUse:
      "Mix one scoop (10g) daily with 250ml of water or juice. Best taken with food.",
    inStock: true,
    rating: 5.0,
    reviewCount: 5,
    badge: "bestseller",
  },
  {
    slug: "infrared-sauna-blanket-v4",
    title: "Infrared Sauna Blanket V4",
    brand: "HigherDOSE",
    brandSlug: "higherdose",
    price: 696.49,
    description:
      "Bring the spa home with the HigherDOSE Infrared Sauna Blanket V4. Features non-toxic PU leather, industrial zipper, and layers of crystal, charcoal, and clay with PEMF technology. 9 adjustable heat settings, low EMF certified, with a one-year limited warranty.",
    shortDescription:
      "At-home infrared sauna blanket with PEMF technology and 9 heat settings.",
    images: [
      "https://cdn.shopify.com/s/files/1/0405/7291/1765/products/Frame158.png?v=1708443807",
    ],
    category: "sleep",
    tags: ["recovery", "tech", "sauna", "bestsellers"],
    variants: [{ name: "Default", price: 696.49, inStock: true }],
    inStock: true,
    rating: 4.96,
    reviewCount: 49,
  },
  {
    slug: "organifi-green-juice",
    title: "Green Juice",
    brand: "Organifi",
    brandSlug: "organifi",
    price: 55.99,
    description:
      "A refreshing daily green juice powder featuring ashwagandha, moringa, chlorella, matcha, spirulina, and more. Designed to support gentle detoxification, mental clarity, and sustained energy throughout the day.",
    shortDescription:
      "Daily green juice powder with ashwagandha, moringa, chlorella, and matcha.",
    images: [
      "https://cdn.shopify.com/s/files/1/0405/7291/1765/products/Frame317.jpg?v=1666234041",
    ],
    category: "eat",
    tags: ["greens", "detox", "energy", "immunity"],
    variants: [{ name: "270g", price: 55.99, inStock: true }],
    inStock: true,
    rating: 4.7,
    reviewCount: 31,
  },
  {
    slug: "organifi-red-juice",
    title: "Red Juice",
    brand: "Organifi",
    brandSlug: "organifi",
    price: 55.99,
    description:
      "A berry-flavoured superfood blend with acai, pomegranate, cordyceps, reishi, and rhodiola. Supports metabolism, energy, and cellular health with powerful antioxidants.",
    shortDescription:
      "Berry superfood blend with acai, pomegranate, cordyceps, and reishi.",
    images: [
      "https://cdn.shopify.com/s/files/1/0405/7291/1765/products/Frame317.jpg?v=1666234041",
    ],
    category: "eat",
    tags: ["antioxidants", "energy", "metabolism"],
    variants: [{ name: "270g", price: 55.99, inStock: true }],
    inStock: true,
    rating: 4.6,
    reviewCount: 18,
  },
  {
    slug: "pure-encapsulations-magnesium-glycinate",
    title: "Magnesium Glycinate",
    brand: "Pure Encapsulations",
    brandSlug: "pure-encapsulations",
    price: 38.99,
    description:
      "Highly bioavailable magnesium glycinate for enhanced absorption. Supports muscle relaxation, sleep quality, and nervous system function. Gentle on the stomach, suitable for sensitive individuals.",
    shortDescription:
      "Highly bioavailable magnesium glycinate for sleep, muscle, and nerve support.",
    images: [
      "https://cdn.shopify.com/s/files/1/0405/7291/1765/products/Frame317.jpg?v=1666234041",
    ],
    category: "sleep",
    tags: ["magnesium", "sleep", "recovery", "bestsellers"],
    variants: [
      { name: "90 caps", price: 38.99, inStock: true },
      { name: "180 caps", price: 64.99, inStock: true },
    ],
    inStock: true,
    rating: 4.9,
    reviewCount: 76,
    badge: "bestseller",
  },
  {
    slug: "kion-aminos-powder",
    title: "Aminos Powder",
    brand: "Kion",
    brandSlug: "kion",
    price: 52.99,
    description:
      "All nine essential amino acids in a convenient powder form. Vegan, gluten-free, non-GMO, and sugar-free. Designed to support muscle recovery, energy production, and overall performance.",
    shortDescription:
      "All nine essential amino acids. Vegan, gluten-free, and sugar-free.",
    images: [
      "https://cdn.shopify.com/s/files/1/0405/7291/1765/products/Frame317.jpg?v=1666234041",
    ],
    category: "move",
    tags: ["amino-acids", "recovery", "performance", "bestsellers"],
    variants: [
      { name: "Mixed Berry", price: 52.99, inStock: true },
      { name: "Cool Lime", price: 52.99, inStock: true },
    ],
    inStock: true,
    rating: 4.8,
    reviewCount: 63,
    badge: "bestseller",
  },
  {
    slug: "seed-ds-01-daily-synbiotic",
    title: "DS-01 Daily Synbiotic",
    brand: "Seed",
    brandSlug: "seed",
    price: 49.99,
    description:
      "A 2-in-1 probiotic and prebiotic featuring 24 clinically studied strains for broad microbial diversity. 53.6 billion AFU per serving in a dual-capsule system. Vegan, gluten-free, and low-FODMAP.",
    shortDescription:
      "24 clinically studied probiotic strains with prebiotic. 53.6 billion AFU.",
    images: [
      "https://cdn.shopify.com/s/files/1/0405/7291/1765/products/Frame317.jpg?v=1666234041",
    ],
    category: "eat",
    tags: ["probiotics", "gut-health", "immunity", "bestsellers"],
    variants: [{ name: "30 day supply", price: 49.99, inStock: true }],
    ingredients:
      "Proprietary Probiotic Blend (24 strains), Punicalagin (Indian Pomegranate), Pine Bark Extract.",
    inStock: true,
    rating: 4.7,
    reviewCount: 112,
    badge: "bestseller",
  },
  {
    slug: "rheal-superfoods-magic-matcha",
    title: "Magic Matcha",
    brand: "Rheal",
    brandSlug: "rheal",
    price: 29.99,
    description:
      "An organic matcha blend with lion's mane mushroom, ashwagandha, and ginger. Designed to support focus, calm energy, and cognitive function throughout the day.",
    shortDescription:
      "Organic matcha with lion's mane, ashwagandha, and ginger for focus.",
    images: [
      "https://cdn.shopify.com/s/files/1/0405/7291/1765/products/Frame317.jpg?v=1666234041",
    ],
    category: "mind",
    tags: ["matcha", "nootropics", "focus", "adaptogens"],
    variants: [{ name: "30 servings", price: 29.99, inStock: true }],
    inStock: true,
    rating: 4.6,
    reviewCount: 44,
    badge: "new",
  },
  {
    slug: "lions-mane-mushroom-extract",
    title: "Organic Lion's Mane Mushroom Extract",
    brand: "Kiki Health",
    brandSlug: "kiki-health",
    price: 32.99,
    description:
      "Pure organic lion's mane mushroom extract to support cognitive function, focus, and nerve health. Dual-extracted for maximum potency. 60 vegicaps per bottle.",
    shortDescription:
      "Pure organic lion's mane for cognitive function and focus.",
    images: [
      "https://cdn.shopify.com/s/files/1/0405/7291/1765/products/Frame317.jpg?v=1666234041",
    ],
    category: "mind",
    tags: ["mushrooms", "nootropics", "focus", "brain-health"],
    variants: [{ name: "60 caps", price: 32.99, inStock: true }],
    inStock: true,
    rating: 4.7,
    reviewCount: 28,
  },
  {
    slug: "theragun-mini-black",
    title: "Theragun Mini",
    brand: "Therabody",
    brandSlug: "therabody",
    price: 175.0,
    description:
      "Ultra-portable percussive therapy device for on-the-go muscle relief. Compact and lightweight with QuietForce Technology. Three speed settings and 150-minute battery life.",
    shortDescription:
      "Ultra-portable percussive therapy device with 3 speed settings.",
    images: [
      "https://cdn.shopify.com/s/files/1/0405/7291/1765/products/Frame158.png?v=1708443807",
    ],
    category: "move",
    tags: ["recovery", "tech", "muscle-relief"],
    variants: [{ name: "Black", price: 175.0, inStock: true }],
    inStock: true,
    rating: 4.8,
    reviewCount: 56,
  },
  {
    slug: "red-light-face-mask",
    title: "Red Light Face Mask",
    brand: "HigherDOSE",
    brandSlug: "higherdose",
    price: 299.0,
    description:
      "LED red light therapy face mask combining red and near-infrared light wavelengths. Designed to support collagen production, reduce fine lines, and promote skin radiance. 10-minute sessions.",
    shortDescription:
      "LED red light therapy mask for collagen production and skin radiance.",
    images: [
      "https://cdn.shopify.com/s/files/1/0405/7291/1765/products/Frame158.png?v=1708443807",
    ],
    category: "sleep",
    tags: ["tech", "skin", "recovery", "red-light"],
    variants: [{ name: "Default", price: 299.0, inStock: true }],
    inStock: true,
    rating: 4.5,
    reviewCount: 23,
    badge: "new",
  },
  {
    slug: "coco-dream",
    title: "Coco Dream",
    brand: "Rheal",
    brandSlug: "rheal",
    price: 27.99,
    description:
      "A rich cacao and reishi blend designed to support relaxation and restful sleep. Made with organic cacao, reishi mushroom, ashwagandha, and cinnamon.",
    shortDescription:
      "Cacao and reishi blend for relaxation and restful sleep.",
    images: [
      "https://cdn.shopify.com/s/files/1/0405/7291/1765/products/Frame317.jpg?v=1666234041",
    ],
    category: "sleep",
    tags: ["sleep", "cacao", "mushrooms", "relaxation"],
    variants: [{ name: "30 servings", price: 27.99, inStock: true }],
    inStock: true,
    rating: 4.8,
    reviewCount: 37,
  },
  {
    slug: "clean-greens",
    title: "Clean Greens",
    brand: "Rheal",
    brandSlug: "rheal",
    price: 29.99,
    description:
      "A nutrient-dense greens powder featuring spirulina, chlorella, wheatgrass, and baobab. Supports immune function, energy, and daily nutrition in one scoop.",
    shortDescription:
      "Nutrient-dense greens powder with spirulina, chlorella, and wheatgrass.",
    images: [
      "https://cdn.shopify.com/s/files/1/0405/7291/1765/products/Frame317.jpg?v=1666234041",
    ],
    category: "eat",
    tags: ["greens", "immunity", "energy"],
    variants: [{ name: "30 servings", price: 29.99, inStock: true }],
    inStock: true,
    rating: 4.7,
    reviewCount: 52,
  },
  {
    slug: "shroom-coffee",
    title: "Shroom Coffee",
    brand: "Rheal",
    brandSlug: "rheal",
    price: 29.99,
    description:
      "Organic mushroom coffee blend with lion's mane, chaga, and cordyceps. Delivers smooth, focused energy without the crash. A functional upgrade to your morning coffee ritual.",
    shortDescription:
      "Mushroom coffee with lion's mane, chaga, and cordyceps for smooth energy.",
    images: [
      "https://cdn.shopify.com/s/files/1/0405/7291/1765/products/Frame317.jpg?v=1666234041",
    ],
    category: "mind",
    tags: ["coffee", "mushrooms", "focus", "energy"],
    variants: [{ name: "30 servings", price: 29.99, inStock: true }],
    inStock: true,
    rating: 4.6,
    reviewCount: 41,
  },
  {
    slug: "performance-protein-chocolate-peanut",
    title: "Performance Protein - Chocolate Peanut",
    brand: "Form",
    brandSlug: "form",
    price: 39.99,
    description:
      "Plant-based protein powder with 30g protein per serving. Featuring pea and rice protein for a complete amino acid profile. Enriched with digestive enzymes and BCAAs.",
    shortDescription:
      "Plant-based protein with 30g protein per serving and digestive enzymes.",
    images: [
      "https://cdn.shopify.com/s/files/1/0405/7291/1765/products/Frame317.jpg?v=1666234041",
    ],
    category: "move",
    tags: ["protein", "performance", "plant-based"],
    variants: [
      { name: "520g", price: 39.99, inStock: true },
      { name: "1kg", price: 64.99, inStock: true },
    ],
    inStock: true,
    rating: 4.7,
    reviewCount: 88,
  },
  {
    slug: "quinton-hypertonic-ampoules",
    title: "Hypertonic Ampoules",
    brand: "Quinton",
    brandSlug: "quinton",
    price: 39.99,
    description:
      "Pure marine plasma harvested from protected oceanic plankton blooms. Contains 78 bioavailable minerals and trace elements. Supports energy, focus, and mineral replenishment.",
    shortDescription:
      "Pure marine plasma with 78 bioavailable minerals and trace elements.",
    images: [
      "https://cdn.shopify.com/s/files/1/0405/7291/1765/products/Frame317.jpg?v=1666234041",
    ],
    category: "eat",
    tags: ["minerals", "energy", "hydration", "bestsellers"],
    variants: [{ name: "30 ampoules", price: 39.99, inStock: true }],
    inStock: true,
    rating: 4.9,
    reviewCount: 94,
    badge: "bestseller",
  },
  {
    slug: "kion-creatine",
    title: "Creatine",
    brand: "Kion",
    brandSlug: "kion",
    price: 34.99,
    description:
      "Pure creatine monohydrate for strength, power, and cognitive performance. Micronized for superior mixability. Unflavoured and easy to add to any drink.",
    shortDescription:
      "Pure micronized creatine monohydrate for strength and cognition.",
    images: [
      "https://cdn.shopify.com/s/files/1/0405/7291/1765/products/Frame317.jpg?v=1666234041",
    ],
    category: "move",
    tags: ["creatine", "performance", "strength", "cognition"],
    variants: [{ name: "300g", price: 34.99, inStock: true }],
    inStock: true,
    rating: 4.8,
    reviewCount: 45,
  },
];

export const brands = [
  { name: "Pique", slug: "pique" },
  { name: "Cymbiotika", slug: "cymbiotika" },
  { name: "INORA", slug: "inora" },
  { name: "WHOOP", slug: "whoop" },
  { name: "Designs For Health", slug: "designs-for-health" },
  { name: "Kion", slug: "kion" },
  { name: "Seed", slug: "seed" },
  { name: "Nuzest", slug: "nuzest" },
  { name: "Quinton", slug: "quinton" },
  { name: "LMNT", slug: "lmnt" },
];

export function getProductsByCollection(slug: string): Product[] {
  if (slug === "bestsellers") {
    return products.filter((p) => p.tags.includes("bestsellers"));
  }
  if (slug === "all" || slug === "all-products") {
    return products;
  }
  const collection = collections.find((c) => c.slug === slug);
  if (collection?.category) {
    return products.filter((p) => p.category === collection.category);
  }
  return products.filter((p) => p.tags.includes(slug));
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter(
      (p) =>
        p.slug !== product.slug &&
        (p.category === product.category ||
          p.tags.some((t) => product.tags.includes(t)))
    )
    .slice(0, limit);
}
