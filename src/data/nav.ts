export interface NavLinkItem {
  label: string;
  href: string;
}

export interface NavGroup {
  heading: string;
  items: NavLinkItem[];
}

export interface NavPromo {
  title: string;
  subtitle: string;
  href: string;
  imageSrc: string;
}

export interface NavEntry {
  title: string;
  href: string;
  groups: NavGroup[];
  promos: NavPromo[];
}

export const navEntries: NavEntry[] = [
  {
    title: "Shop",
    href: "/products",
    groups: [
      {
        heading: "Shop by category",
        items: [
          { label: "Sauna", href: "/collections/sauna" },
          { label: "Red Light", href: "/collections/red-light" },
          { label: "HBOT", href: "/collections/hbot" },
          { label: "Ice Bath", href: "/collections/ice-bath" },
          { label: "PEMF", href: "/collections/pemf" },
          { label: "Accessories", href: "/collections/accessories" },
        ],
      },
      {
        heading: "Featured",
        items: [
          { label: "Bestsellers", href: "/collections/bestsellers" },
          { label: "Bundles", href: "/collections/bundles" },
          { label: "New Arrivals", href: "/collections/new" },
          { label: "Under $500", href: "/collections/under-500" },
        ],
      },
    ],
    promos: [
      {
        title: "Bestsellers",
        subtitle: "The most popular picks right now.",
        href: "/collections/bestsellers",
        imageSrc: "/nav/bestsellers.svg",
      },
      {
        title: "Bundles",
        subtitle: "Better value, curated sets.",
        href: "/collections/bundles",
        imageSrc: "/nav/bundles.svg",
      },
    ],
  },
  {
    title: "Performance",
    href: "/collections/performance",
    groups: [
      {
        heading: "Shop by category",
        items: [
          { label: "Ice Bath", href: "/collections/ice-bath" },
          { label: "HBOT", href: "/collections/hbot" },
          { label: "Accessories", href: "/collections/accessories" },
        ],
      },
      {
        heading: "Featured",
        items: [
          { label: "Bestsellers", href: "/collections/bestsellers" },
          { label: "Bundles", href: "/collections/bundles" },
          { label: "Starter Kits", href: "/collections/starter-kits" },
        ],
      },
    ],
    promos: [
      {
        title: "Bestsellers",
        subtitle: "The most popular picks right now.",
        href: "/collections/bestsellers",
        imageSrc: "/nav/bestsellers.svg",
      },
      {
        title: "Bundles",
        subtitle: "Better value, curated sets.",
        href: "/collections/bundles",
        imageSrc: "/nav/bundles.svg",
      },
    ],
  },
  {
    title: "Recovery",
    href: "/collections/recovery",
    groups: [
      {
        heading: "Shop by category",
        items: [
          { label: "Sauna", href: "/collections/sauna" },
          { label: "Red Light", href: "/collections/red-light" },
          { label: "PEMF", href: "/collections/pemf" },
          { label: "Accessories", href: "/collections/accessories" },
        ],
      },
      {
        heading: "Featured",
        items: [
          { label: "Bestsellers", href: "/collections/bestsellers" },
          { label: "Bundles", href: "/collections/bundles" },
          { label: "Recovery Essentials", href: "/collections/recovery-essentials" },
        ],
      },
    ],
    promos: [
      {
        title: "Bestsellers",
        subtitle: "The most popular picks right now.",
        href: "/collections/bestsellers",
        imageSrc: "/nav/bestsellers.svg",
      },
      {
        title: "Bundles",
        subtitle: "Better value, curated sets.",
        href: "/collections/bundles",
        imageSrc: "/nav/bundles.svg",
      },
    ],
  },
  {
    title: "Sleep",
    href: "/collections/sleep",
    groups: [
      {
        heading: "Shop by category",
        items: [
          { label: "Red Light", href: "/collections/red-light" },
          { label: "PEMF", href: "/collections/pemf" },
          { label: "Accessories", href: "/collections/accessories" },
        ],
      },
      {
        heading: "Featured",
        items: [
          { label: "Bestsellers", href: "/collections/bestsellers" },
          { label: "Bundles", href: "/collections/bundles" },
          { label: "Wind-down Kit", href: "/collections/wind-down-kit" },
        ],
      },
    ],
    promos: [
      {
        title: "Bestsellers",
        subtitle: "The most popular picks right now.",
        href: "/collections/bestsellers",
        imageSrc: "/nav/bestsellers.svg",
      },
      {
        title: "Bundles",
        subtitle: "Better value, curated sets.",
        href: "/collections/bundles",
        imageSrc: "/nav/bundles.svg",
      },
    ],
  },
  {
    title: "Longevity",
    href: "/collections/longevity",
    groups: [
      {
        heading: "Shop by category",
        items: [
          { label: "HBOT", href: "/collections/hbot" },
          { label: "Sauna", href: "/collections/sauna" },
          { label: "Red Light", href: "/collections/red-light" },
          { label: "Accessories", href: "/collections/accessories" },
        ],
      },
      {
        heading: "Featured",
        items: [
          { label: "Bestsellers", href: "/collections/bestsellers" },
          { label: "Bundles", href: "/collections/bundles" },
          { label: "Longevity Essentials", href: "/collections/longevity-essentials" },
        ],
      },
    ],
    promos: [
      {
        title: "Bestsellers",
        subtitle: "The most popular picks right now.",
        href: "/collections/bestsellers",
        imageSrc: "/nav/bestsellers.svg",
      },
      {
        title: "Bundles",
        subtitle: "Better value, curated sets.",
        href: "/collections/bundles",
        imageSrc: "/nav/bundles.svg",
      },
    ],
  },
];
