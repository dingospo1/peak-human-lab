"use client";

import { use, useState } from "react";
import {
  collections as legacyCollections,
  getProductsByCollection as getLegacyProducts,
} from "@/data/products";
import {
  getCollectionBySlug,
  getProductsByCollection as getCatalogCollectionProducts,
  getTypesForCollection,
  getProductsByType,
  getAllProducts,
  catalogProductTypes,
  type CollectionSlug,
  type ProductTypeSlug,
  type CatalogProduct,
} from "@/data/catalog";
import ProductGrid from "@/components/ProductGrid";
import CatalogProductGrid from "@/components/CatalogProductGrid";
import FilterSidebar from "@/components/FilterSidebar";
import Link from "next/link";

// Main 4 wellness collections
const catalogCollectionSlugs = [
  "performance",
  "recovery",
  "sleep",
  "longevity",
];

// Product-type subcategory slugs (map to productType field)
const productTypeSlugs: ProductTypeSlug[] = [
  "sauna",
  "red-light",
  "hbot",
  "ice-bath",
  "pemf",
  "accessories",
];

// Featured / virtual collections
const featuredSlugs = [
  "bestsellers",
  "bundles",
  "new",
  "under-500",
  "starter-kits",
  "recovery-essentials",
  "longevity-essentials",
  "wind-down-kit",
];

// Metadata for featured collections
const featuredMeta: Record<string, { title: string; description: string }> = {
  bestsellers: {
    title: "Bestsellers",
    description:
      "Our most popular products, chosen by customers across every category.",
  },
  bundles: {
    title: "Bundles",
    description:
      "Curated product sets at better value. Everything you need to get started.",
  },
  new: {
    title: "New Arrivals",
    description:
      "The latest additions to our catalog. Be the first to explore.",
  },
  "under-500": {
    title: "Under $500",
    description:
      "Quality wellness equipment at an accessible price point.",
  },
  "starter-kits": {
    title: "Starter Kits",
    description:
      "Beginner-friendly bundles to kickstart your performance routine.",
  },
  "recovery-essentials": {
    title: "Recovery Essentials",
    description:
      "Must-have products for a complete post-exercise recovery routine.",
  },
  "longevity-essentials": {
    title: "Longevity Essentials",
    description:
      "Core products for building a long-term wellness routine.",
  },
  "wind-down-kit": {
    title: "Wind-down Kit",
    description:
      "Relaxation products to support your evening wind-down routine.",
  },
};

const catalogGradients: Record<string, string> = {
  performance: "from-zinc-700 to-zinc-900",
  recovery: "from-zinc-600 to-zinc-800",
  sleep: "from-zinc-700 to-zinc-950",
  longevity: "from-zinc-600 to-zinc-900",
};

const legacyGradients: Record<string, string> = {
  eat: "from-green-800/80 to-green-950/90",
  move: "from-orange-800/80 to-orange-950/90",
  mind: "from-violet-800/80 to-violet-950/90",
  sleep: "from-indigo-800/80 to-indigo-950/90",
};

export default function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);

  // Route to the right view
  if (catalogCollectionSlugs.includes(slug)) {
    return <CatalogCollectionView slug={slug as CollectionSlug} />;
  }
  if (productTypeSlugs.includes(slug as ProductTypeSlug)) {
    return <ProductTypeCollectionView typeSlug={slug as ProductTypeSlug} />;
  }
  if (featuredSlugs.includes(slug)) {
    return <FeaturedCollectionView slug={slug} />;
  }
  return <LegacyCollectionView slug={slug} />;
}

// ── Catalog collection (Performance / Recovery / Sleep / Longevity) ────────

function CatalogCollectionView({ slug }: { slug: CollectionSlug }) {
  const [sortBy, setSortBy] = useState("featured");
  const [activeType, setActiveType] = useState<string | null>(null);

  const collection = getCollectionBySlug(slug);
  const types = getTypesForCollection(slug);
  const allProducts = getCatalogCollectionProducts(slug);

  const filtered = activeType
    ? allProducts.filter((p) => p.productType === activeType)
    : allProducts;

  const sorted = [...filtered].sort((a: CatalogProduct, b: CatalogProduct) => {
    switch (sortBy) {
      case "price_asc":
        return a.price - b.price;
      case "price_desc":
        return b.price - a.price;
      default:
        return 0;
    }
  });

  const title = collection?.title || slug;
  const description = collection?.description || "";
  const gradient = catalogGradients[slug] || "from-zinc-700 to-zinc-900";

  return (
    <>
      <CollectionHeader title={title} description={description} gradient={gradient} />
      <div className="max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-border">
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setActiveType(null)}
              className={`text-xs px-3.5 py-1.5 rounded-full border transition-colors ${
                activeType === null
                  ? "border-text-primary bg-bg-dark text-text-light"
                  : "border-border hover:border-text-secondary text-text-secondary"
              }`}
            >
              All
            </button>
            {types.map((type) => (
              <button
                key={type.slug}
                onClick={() =>
                  setActiveType(activeType === type.slug ? null : type.slug)
                }
                className={`text-xs px-3.5 py-1.5 rounded-full border transition-colors ${
                  activeType === type.slug
                    ? "border-text-primary bg-bg-dark text-text-light"
                    : "border-border hover:border-text-secondary text-text-secondary"
                }`}
              >
                {type.title}
              </button>
            ))}
            <span className="text-xs text-text-secondary ml-2">
              {sorted.length} {sorted.length === 1 ? "product" : "products"}
            </span>
          </div>
          <SortSelect value={sortBy} onChange={setSortBy} />
        </div>

        {sorted.length > 0 ? (
          <CatalogProductGrid products={sorted} />
        ) : (
          <EmptyState onClear={() => setActiveType(null)} />
        )}
      </div>
    </>
  );
}

// ── Product Type collection (Sauna / Red Light / HBOT / etc.) ─────────────

function ProductTypeCollectionView({ typeSlug }: { typeSlug: ProductTypeSlug }) {
  const [sortBy, setSortBy] = useState("featured");

  const typeInfo = catalogProductTypes.find((t) => t.slug === typeSlug);
  const allProducts = getProductsByType(typeSlug);

  const sorted = [...allProducts].sort((a: CatalogProduct, b: CatalogProduct) => {
    switch (sortBy) {
      case "price_asc":
        return a.price - b.price;
      case "price_desc":
        return b.price - a.price;
      default:
        return 0;
    }
  });

  const title = typeInfo?.title || typeSlug.charAt(0).toUpperCase() + typeSlug.slice(1).replace(/-/g, " ");
  const description = typeInfo?.shortDescription || "";

  return (
    <>
      <CollectionHeader title={title} description={description} gradient="from-zinc-700 to-zinc-900" />
      <div className="max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-10">
        <div className="flex items-center justify-between gap-4 mb-8 pb-4 border-b border-border">
          <span className="text-xs text-text-secondary">
            {sorted.length} {sorted.length === 1 ? "product" : "products"}
          </span>
          <SortSelect value={sortBy} onChange={setSortBy} />
        </div>

        {sorted.length > 0 ? (
          <CatalogProductGrid products={sorted} />
        ) : (
          <div className="text-center py-20">
            <p className="text-text-secondary mb-4">
              No products found in this category yet.
            </p>
            <Link
              href="/products"
              className="text-sm font-medium underline hover:text-text-secondary transition-colors"
            >
              Browse All Products
            </Link>
          </div>
        )}
      </div>
    </>
  );
}

// ── Featured / virtual collection ─────────────────────────────────────────

function FeaturedCollectionView({ slug }: { slug: string }) {
  const [sortBy, setSortBy] = useState("featured");

  const meta = featuredMeta[slug] || {
    title: slug.charAt(0).toUpperCase() + slug.slice(1).replace(/-/g, " "),
    description: "",
  };

  // Build product list based on the virtual collection type
  let allProducts: CatalogProduct[];
  switch (slug) {
    case "under-500":
      allProducts = getAllProducts().filter((p) => p.price < 500);
      break;
    case "bestsellers":
      // Show all in-stock items as "bestsellers" for demo
      allProducts = getAllProducts().filter((p) => p.availability === "in_stock");
      break;
    case "new":
      // Show last 6 added products (by array order) for demo
      allProducts = getAllProducts().slice(-6);
      break;
    case "recovery-essentials":
      allProducts = getCatalogCollectionProducts("recovery");
      break;
    case "longevity-essentials":
      allProducts = getCatalogCollectionProducts("longevity");
      break;
    case "wind-down-kit":
      allProducts = getCatalogCollectionProducts("sleep");
      break;
    case "starter-kits":
      // Show performance collection as starter kits for demo
      allProducts = getCatalogCollectionProducts("performance");
      break;
    case "bundles":
    default:
      // Show all products for demo bundles page
      allProducts = getAllProducts();
      break;
  }

  const sorted = [...allProducts].sort((a: CatalogProduct, b: CatalogProduct) => {
    switch (sortBy) {
      case "price_asc":
        return a.price - b.price;
      case "price_desc":
        return b.price - a.price;
      default:
        return 0;
    }
  });

  return (
    <>
      <CollectionHeader
        title={meta.title}
        description={meta.description}
        gradient="from-zinc-700 to-zinc-900"
      />
      <div className="max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-10">
        <div className="flex items-center justify-between gap-4 mb-8 pb-4 border-b border-border">
          <span className="text-xs text-text-secondary">
            {sorted.length} {sorted.length === 1 ? "product" : "products"}
          </span>
          <SortSelect value={sortBy} onChange={setSortBy} />
        </div>

        {sorted.length > 0 ? (
          <CatalogProductGrid products={sorted} />
        ) : (
          <div className="text-center py-20">
            <p className="text-text-secondary mb-4">
              No products found in this collection yet.
            </p>
            <Link
              href="/products"
              className="text-sm font-medium underline hover:text-text-secondary transition-colors"
            >
              Browse All Products
            </Link>
          </div>
        )}
      </div>
    </>
  );
}

// ── Legacy collection (Eat / Move / Mind / Sleep / Bestsellers etc.) ───────

function LegacyCollectionView({ slug }: { slug: string }) {
  const [filtersOpen, setFiltersOpen] = useState(true);
  const [sortBy, setSortBy] = useState("relevancy");

  const collection = legacyCollections.find((c) => c.slug === slug);
  const allProducts = getLegacyProducts(slug);

  const products = [...allProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-asc":
        return a.price - b.price;
      case "price-desc":
        return b.price - a.price;
      default:
        return 0;
    }
  });

  const title =
    collection?.title ||
    slug.charAt(0).toUpperCase() + slug.slice(1).replace(/-/g, " ");
  const description = collection?.description || "";
  const gradient = collection?.category
    ? legacyGradients[collection.category]
    : "from-stone-700 to-stone-900";

  return (
    <>
      <div
        className={`relative bg-gradient-to-br ${gradient} py-10 md:py-12`}
      >
        <div className="max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 text-center text-white relative z-10">
          <nav className="flex items-center justify-center gap-2 text-xs text-white/60 mb-4">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-white">{title}</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight mb-3">
            {title}
          </h1>
          {description && (
            <p className="text-lg text-white/70 max-w-xl mx-auto">
              {description}
            </p>
          )}
        </div>
      </div>

      <div className="max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-10">
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-border">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className="hidden md:flex items-center gap-2 text-sm font-medium hover:text-text-secondary transition-colors"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                />
              </svg>
              {filtersOpen ? "Hide Filters" : "Show Filters"}
            </button>
            <span className="text-sm text-text-secondary">
              {products.length}{" "}
              {products.length === 1 ? "result" : "results"}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm text-text-secondary">Sort by:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-sm border border-border rounded-lg px-3 py-2 bg-bg-primary focus:outline-none focus:border-text-secondary"
            >
              <option value="relevancy">Relevancy</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="newest">Newest</option>
            </select>
          </div>
        </div>

        <div className="flex gap-0">
          <FilterSidebar
            isOpen={filtersOpen}
            onClose={() => setFiltersOpen(false)}
          />
          <div className="flex-1">
            {products.length > 0 ? (
              <ProductGrid
                products={products}
                columns={filtersOpen ? 3 : 4}
              />
            ) : (
              <div className="text-center py-20">
                <p className="text-text-secondary mb-4">
                  No products found in this collection.
                </p>
                <Link
                  href="/collections/bestsellers"
                  className="text-sm font-medium underline hover:text-text-secondary transition-colors"
                >
                  Explore Bestsellers
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

// ── Shared Components ─────────────────────────────────────────────────────

function CollectionHeader({
  title,
  description,
  gradient,
}: {
  title: string;
  description: string;
  gradient: string;
}) {
  return (
    <div className={`relative bg-gradient-to-br ${gradient} py-10 md:py-12`}>
      <div className="max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 text-center text-white relative z-10">
        <nav className="flex items-center justify-center gap-2 text-xs text-white/60 mb-4">
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link
            href="/products"
            className="hover:text-white transition-colors"
          >
            Shop
          </Link>
          <span>/</span>
          <span className="text-white">{title}</span>
        </nav>
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight mb-3">
          {title}
        </h1>
        {description && (
          <p className="text-lg text-white/70 max-w-xl mx-auto">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}

function SortSelect({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <label className="text-sm text-text-secondary">Sort:</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="text-sm border border-border rounded-lg px-3 py-2 bg-bg-primary focus:outline-none focus:border-text-secondary"
      >
        <option value="featured">Featured</option>
        <option value="price_asc">Price: Low to High</option>
        <option value="price_desc">Price: High to Low</option>
      </select>
    </div>
  );
}

function EmptyState({ onClear }: { onClear: () => void }) {
  return (
    <div className="text-center py-20">
      <p className="text-text-secondary mb-4">
        No products found for this filter.
      </p>
      <button
        onClick={onClear}
        className="text-sm font-medium underline hover:text-text-secondary transition-colors"
      >
        Clear filters
      </button>
    </div>
  );
}
