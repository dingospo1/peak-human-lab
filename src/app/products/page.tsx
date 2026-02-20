"use client";

import { Suspense, useState, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
  getAllProducts,
  catalogCollections,
  catalogProductTypes,
  type CollectionSlug,
  type ProductTypeSlug,
  type CatalogProduct,
} from "@/data/catalog";
import CatalogProductGrid from "@/components/CatalogProductGrid";
import Link from "next/link";

export default function AllProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-20 text-center">
          <p className="text-text-secondary">Loading products...</p>
        </div>
      }
    >
      <AllProductsContent />
    </Suspense>
  );
}

function AllProductsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialCollection = searchParams.get("collection") || "";
  const initialType = searchParams.get("type") || "";
  const initialSort = searchParams.get("sort") || "featured";

  const [activeCollection, setActiveCollection] = useState(initialCollection);
  const [activeType, setActiveType] = useState(initialType);
  const [sortBy, setSortBy] = useState(initialSort);

  const allProducts = getAllProducts();

  const filtered = useMemo(() => {
    let result = [...allProducts];
    if (activeCollection) {
      result = result.filter((p) =>
        p.collections.includes(activeCollection as CollectionSlug)
      );
    }
    if (activeType) {
      result = result.filter(
        (p) => p.productType === (activeType as ProductTypeSlug)
      );
    }
    return result;
  }, [allProducts, activeCollection, activeType]);

  const sorted = useMemo(() => {
    return [...filtered].sort((a: CatalogProduct, b: CatalogProduct) => {
      switch (sortBy) {
        case "price_asc":
          return a.price - b.price;
        case "price_desc":
          return b.price - a.price;
        default:
          return 0;
      }
    });
  }, [filtered, sortBy]);

  const updateParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.replace(`/products?${params.toString()}`, { scroll: false });
  };

  const handleCollectionChange = (slug: string) => {
    const next = activeCollection === slug ? "" : slug;
    setActiveCollection(next);
    updateParam("collection", next);
  };

  const handleTypeChange = (slug: string) => {
    const next = activeType === slug ? "" : slug;
    setActiveType(next);
    updateParam("type", next);
  };

  const handleSortChange = (value: string) => {
    setSortBy(value);
    updateParam("sort", value === "featured" ? "" : value);
  };

  const clearAll = () => {
    setActiveCollection("");
    setActiveType("");
    setSortBy("featured");
    router.replace("/products", { scroll: false });
  };

  const hasFilters = activeCollection || activeType;

  return (
    <>
      {/* Header */}
      <div className="relative bg-gradient-to-br from-stone-700 to-stone-900 py-10 md:py-12">
        <div className="max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 text-center text-white relative z-10">
          <nav className="flex items-center justify-center gap-2 text-xs text-white/60 mb-4">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-white">Shop All</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight mb-3">
            All Products
          </h1>
          <p className="text-lg text-white/70 max-w-xl mx-auto">
            Browse our full range of home optimization equipment.
          </p>
        </div>
      </div>

      <div className="max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-10">
        {/* Filters row */}
        <div className="space-y-4 mb-8 pb-4 border-b border-border">
          {/* Collection chips */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-text-primary mr-1">
              Collection:
            </span>
            {catalogCollections.map((col) => (
              <button
                key={col.slug}
                onClick={() => handleCollectionChange(col.slug)}
                className={`text-xs px-3.5 py-1.5 rounded-full border transition-colors ${
                  activeCollection === col.slug
                    ? "border-text-primary bg-bg-dark text-text-light"
                    : "border-border hover:border-text-secondary text-text-secondary"
                }`}
              >
                {col.title}
              </button>
            ))}
          </div>

          {/* Type chips */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-text-primary mr-1">
              Type:
            </span>
            {catalogProductTypes.map((type) => (
              <button
                key={type.slug}
                onClick={() => handleTypeChange(type.slug)}
                className={`text-xs px-3.5 py-1.5 rounded-full border transition-colors ${
                  activeType === type.slug
                    ? "border-text-primary bg-bg-dark text-text-light"
                    : "border-border hover:border-text-secondary text-text-secondary"
                }`}
              >
                {type.title}
              </button>
            ))}
          </div>

          {/* Sort + result count + clear */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-xs text-text-secondary">
                {sorted.length}{" "}
                {sorted.length === 1 ? "product" : "products"}
              </span>
              {hasFilters && (
                <button
                  onClick={clearAll}
                  className="text-xs text-text-secondary underline hover:text-text-primary transition-colors"
                >
                  Clear all
                </button>
              )}
            </div>
            <div className="flex items-center gap-2">
              <label className="text-sm text-text-secondary">Sort:</label>
              <select
                value={sortBy}
                onChange={(e) => handleSortChange(e.target.value)}
                className="text-sm border border-border rounded-lg px-3 py-2 bg-bg-primary focus:outline-none focus:border-text-secondary"
              >
                <option value="featured">Featured</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product grid */}
        {sorted.length > 0 ? (
          <CatalogProductGrid products={sorted} />
        ) : (
          <div className="text-center py-20">
            <p className="text-text-secondary mb-4">
              No products match your filters.
            </p>
            <button
              onClick={clearAll}
              className="text-sm font-medium underline hover:text-text-secondary transition-colors"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </>
  );
}
