"use client";

import { use, useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { getProductBySlug, getRelatedProducts } from "@/data/products";
import {
  getCatalogProductBySlug,
  getRelatedCatalogProducts,
  catalogProductTypes,
  catalogCollections,
  type CatalogProduct,
} from "@/data/catalog";
import ProductGrid from "@/components/ProductGrid";
import CatalogProductGrid from "@/components/CatalogProductGrid";
import ProductGallery from "@/components/ProductGallery";
import PolicySnippets from "@/components/PolicySnippets";
import ImageTileCard from "@/components/ImageTileCard";
import { useCart } from "@/context/CartContext";

export default function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const product = getProductBySlug(slug);
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [purchaseType, setPurchaseType] = useState<"onetime" | "subscribe">(
    "onetime"
  );
  const [quantity, setQuantity] = useState(1);
  const [expandedSection, setExpandedSection] = useState<string | null>(
    "description"
  );

  // Sticky bar refs + state for legacy products
  const buyBoxRef = useRef<HTMLDivElement>(null);
  const relatedSectionRef = useRef<HTMLElement>(null);
  const [showStickyBar, setShowStickyBar] = useState(false);

  useEffect(() => {
    let buyBoxVisible = true;
    let relatedVisible = false;

    const update = () => {
      setShowStickyBar(!buyBoxVisible && !relatedVisible);
    };

    const buyBoxObserver = new IntersectionObserver(
      ([entry]) => {
        buyBoxVisible = entry.isIntersecting;
        update();
      },
      { threshold: 0 }
    );

    const relatedObserver = new IntersectionObserver(
      ([entry]) => {
        relatedVisible = entry.isIntersecting;
        update();
      },
      { threshold: 0 }
    );

    if (buyBoxRef.current) buyBoxObserver.observe(buyBoxRef.current);
    if (relatedSectionRef.current) relatedObserver.observe(relatedSectionRef.current);

    return () => {
      buyBoxObserver.disconnect();
      relatedObserver.disconnect();
    };
  }, []);

  // Check catalog products if not found in legacy data
  const catalogProduct = !product ? getCatalogProductBySlug(slug) : null;

  if (!product && catalogProduct) {
    return <CatalogProductView product={catalogProduct} />;
  }

  if (!product) {
    return (
      <div className="max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-20 text-center">
        <h1 className="text-2xl font-semibold mb-4">Product Not Found</h1>
        <p className="text-text-secondary mb-6">
          The product you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link href="/products" className="text-sm font-medium underline">
          Browse All Products
        </Link>
      </div>
    );
  }

  const relatedProducts = getRelatedProducts(product);
  const currentVariant = product.variants[selectedVariant];
  const subscribePrice = (currentVariant.price * 0.9).toFixed(2);

  const toggleSection = (section: string) => {
    setExpandedSection((prev) => (prev === section ? null : section));
  };

  return (
    <>
      <div className="max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-8">
        <nav className="flex items-center gap-2 text-xs text-text-secondary mb-8">
          <Link href="/" className="hover:text-text-primary transition-colors">Home</Link>
          <span>/</span>
          <Link href={`/collections/${product.category}`} className="hover:text-text-primary transition-colors capitalize">{product.category}</Link>
          <span>/</span>
          <span className="text-text-primary">{product.title}</span>
        </nav>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
          {/* Media — sticky on desktop */}
          <div className="md:self-start md:sticky md:top-28">
            <ProductGallery
              images={product.images}
              title={product.title}
              badge={product.badge}
            />
          </div>

          <div>
            <h1 className="text-3xl md:text-4xl font-semibold tracking-tight mb-3">{product.title}</h1>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? "text-zinc-900" : "text-zinc-200"}`} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-sm text-text-secondary">{product.rating} ({product.reviewCount} reviews)</span>
            </div>
            <p className="text-text-secondary leading-relaxed mb-6">{product.shortDescription}</p>

            {product.variants.length > 1 && (
              <div className="mb-6">
                <label className="text-sm font-medium mb-2 block">Size</label>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant, i) => (
                    <button key={variant.name} onClick={() => setSelectedVariant(i)} className={`px-4 py-2 rounded-full border text-sm transition-colors ${selectedVariant === i ? "border-text-primary bg-bg-dark text-text-light" : "border-border hover:border-text-secondary"}`}>{variant.name}</button>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-3 mb-6">
              <button onClick={() => setPurchaseType("subscribe")} className={`w-full flex items-center justify-between p-4 rounded-xl border transition-colors ${purchaseType === "subscribe" ? "border-text-primary bg-bg-secondary" : "border-border hover:border-text-secondary"}`}>
                <div className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${purchaseType === "subscribe" ? "border-text-primary" : "border-border"}`}>
                    {purchaseType === "subscribe" && <div className="w-2.5 h-2.5 rounded-full bg-bg-dark" />}
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-medium">Subscribe & save 10%</p>
                    <p className="text-xs text-text-secondary">Free delivery, cancel anytime</p>
                  </div>
                </div>
                <p className="text-sm font-semibold">&pound;{subscribePrice}</p>
              </button>
              <button onClick={() => setPurchaseType("onetime")} className={`w-full flex items-center justify-between p-4 rounded-xl border transition-colors ${purchaseType === "onetime" ? "border-text-primary bg-bg-secondary" : "border-border hover:border-text-secondary"}`}>
                <div className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${purchaseType === "onetime" ? "border-text-primary" : "border-border"}`}>
                    {purchaseType === "onetime" && <div className="w-2.5 h-2.5 rounded-full bg-bg-dark" />}
                  </div>
                  <p className="text-sm font-medium">One-time purchase</p>
                </div>
                <p className="text-sm font-semibold">&pound;{currentVariant.price.toFixed(2)}</p>
              </button>
            </div>

            <div ref={buyBoxRef}>
              <div className="flex gap-3 mb-6">
                <div className="flex items-center border border-border rounded-full">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-3 py-3 text-text-secondary hover:text-text-primary transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 12H4" /></svg>
                  </button>
                  <span className="w-10 text-center text-sm font-medium">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="px-3 py-3 text-text-secondary hover:text-text-primary transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" /></svg>
                  </button>
                </div>
                <button className="flex-1 bg-bg-dark text-text-light py-3.5 rounded-full text-sm font-medium hover:bg-accent-hover transition-colors">
                  {product.inStock ? "Add to Cart" : "Pre-order"}
                </button>
              </div>
            </div>

            <div className="mb-8"><PolicySnippets /></div>

            <div className="border-t border-border">
              <div className="border-b border-border">
                <button onClick={() => toggleSection("description")} className="flex items-center justify-between w-full py-4 text-sm font-medium">
                  Description
                  <svg className={`w-4 h-4 transition-transform ${expandedSection === "description" ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" /></svg>
                </button>
                {expandedSection === "description" && <div className="pb-4 text-sm text-text-secondary leading-relaxed">{product.description}</div>}
              </div>
              {product.ingredients && (
                <div className="border-b border-border">
                  <button onClick={() => toggleSection("ingredients")} className="flex items-center justify-between w-full py-4 text-sm font-medium">
                    Ingredients
                    <svg className={`w-4 h-4 transition-transform ${expandedSection === "ingredients" ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" /></svg>
                  </button>
                  {expandedSection === "ingredients" && <div className="pb-4 text-sm text-text-secondary leading-relaxed">{product.ingredients}</div>}
                </div>
              )}
              {product.suggestedUse && (
                <div className="border-b border-border">
                  <button onClick={() => toggleSection("usage")} className="flex items-center justify-between w-full py-4 text-sm font-medium">
                    Suggested Use
                    <svg className={`w-4 h-4 transition-transform ${expandedSection === "usage" ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" /></svg>
                  </button>
                  {expandedSection === "usage" && <div className="pb-4 text-sm text-text-secondary leading-relaxed">{product.suggestedUse}</div>}
                </div>
              )}
              <div className="border-b border-border">
                <button onClick={() => toggleSection("shipping")} className="flex items-center justify-between w-full py-4 text-sm font-medium">
                  Shipping & Returns
                  <svg className={`w-4 h-4 transition-transform ${expandedSection === "shipping" ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" /></svg>
                </button>
                {expandedSection === "shipping" && (
                  <div className="pb-4 text-sm text-text-secondary leading-relaxed space-y-2">
                    <p>Free UK delivery on orders over &pound;50.</p>
                    <p>Standard UK delivery: 2-3 business days.</p>
                    <p>365-day returns policy. Return any product within 365 days for a full refund.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section ref={relatedSectionRef} className="py-16 md:py-20 bg-bg-secondary">
          <div className="max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-10">You May Also Like</h2>
            <ProductGrid products={relatedProducts} />
          </div>
        </section>
      )}

      {/* Shop by Collection */}
      <ShopByCollection />

      <div className="pb-20">
        <ProductFAQ />
      </div>

      {/* ── Sticky Add to Cart bar ─────────────────────────────────────── */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-zinc-200 shadow-[0_-2px_10px_rgba(0,0,0,0.06)] transition-transform duration-300 ${
          showStickyBar ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="max-w-[1650px] mx-auto px-4 py-3 flex items-center gap-3">
          {/* Thumbnail */}
          <div className="relative w-11 h-11 bg-zinc-50 rounded-xl overflow-hidden shrink-0">
            <Image src={product.images[0]} alt={product.title} fill className="object-cover" sizes="44px" />
          </div>
          {/* Title + Price */}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-zinc-900 truncate">{product.title}</p>
            <p className="text-xs text-text-secondary">
              &pound;{currentVariant.price.toFixed(2)}
            </p>
          </div>
          {/* Add to cart button */}
          <button
            className="shrink-0 bg-bg-dark text-text-light px-6 py-2.5 rounded-full text-sm font-medium hover:bg-accent-hover transition-colors"
          >
            {product.inStock ? "Add to Cart" : "Pre-order"}
          </button>
        </div>
      </div>
    </>
  );
}

// ── Catalog Product View (equipment) ──────────────────────────────────────

function CatalogProductView({ product }: { product: CatalogProduct }) {
  const [quantity, setQuantity] = useState(1);
  const [expandedSection, setExpandedSection] = useState<string | null>("overview");
  const { addItem } = useCart();

  // Refs for IntersectionObserver
  const mainCtaRef = useRef<HTMLDivElement>(null);
  const relatedRef = useRef<HTMLElement>(null);
  const [showStickyBar, setShowStickyBar] = useState(false);

  useEffect(() => {
    let ctaVisible = true;
    let relatedVisible = false;

    const update = () => {
      setShowStickyBar(!ctaVisible && !relatedVisible);
    };

    const ctaObserver = new IntersectionObserver(
      ([entry]) => {
        ctaVisible = entry.isIntersecting;
        update();
      },
      { threshold: 0 }
    );

    const relatedObserver = new IntersectionObserver(
      ([entry]) => {
        relatedVisible = entry.isIntersecting;
        update();
      },
      { threshold: 0 }
    );

    if (mainCtaRef.current) ctaObserver.observe(mainCtaRef.current);
    if (relatedRef.current) relatedObserver.observe(relatedRef.current);

    return () => {
      ctaObserver.disconnect();
      relatedObserver.disconnect();
    };
  }, []);

  const productType = catalogProductTypes.find((t) => t.slug === product.productType);
  const relatedProducts = getRelatedCatalogProducts(product);

  const availabilityLabel =
    product.availability === "in_stock" ? "In Stock"
    : product.availability === "made_to_order" ? "Pre-order"
    : "Pre-order";

  const availabilityColor = "bg-zinc-950 text-white";

  const collectionLink = product.collections.length > 0 ? `/collections/${product.collections[0]}` : "/products";
  const collectionLabel = product.collections.length > 0
    ? product.collections[0].charAt(0).toUpperCase() + product.collections[0].slice(1)
    : "Shop";

  const collectionNames = product.collections.map((slug) => {
    const col = catalogCollections.find((c) => c.slug === slug);
    return col?.title || slug;
  });

  const toggleSection = (section: string) => {
    setExpandedSection((prev) => (prev === section ? null : section));
  };

  const specsEntries = Object.entries(product.specs);

  const handleAddToCart = () => {
    addItem(product, quantity);
  };

  return (
    <>
      <div className="max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-8 pb-8 lg:pb-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs text-text-secondary mb-8">
          <Link href="/" className="hover:text-text-primary transition-colors">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-text-primary transition-colors">Shop</Link>
          <span>/</span>
          <Link href={collectionLink} className="hover:text-text-primary transition-colors">{collectionLabel}</Link>
          <span>/</span>
          <span className="text-text-primary">{product.title}</span>
        </nav>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
          {/* Media — sticky on desktop */}
          <div className="md:self-start md:sticky md:top-28">
            <ProductGallery
              images={product.images}
              title={product.title}
            />
          </div>

          {/* Info */}
          <div>
            {productType && (
              <span className="text-[10px] uppercase tracking-wider text-text-secondary">{productType.title}</span>
            )}
            <h1 className="text-3xl md:text-4xl font-semibold tracking-tight mt-1 mb-3">{product.title}</h1>
            <div className="flex items-center gap-3 mb-4">
              <p className="text-2xl font-semibold">
                {product.priceMode === "from" && <span className="text-text-secondary font-normal text-sm mr-1">From</span>}
                ${product.price.toLocaleString("en-US")}
              </p>
              <span className={`text-[10px] font-medium px-2.5 py-1 rounded-full ${availabilityColor}`}>{availabilityLabel}</span>
            </div>

            {/* What it supports */}
            {collectionNames.length > 0 && (
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs text-text-secondary">Supports:</span>
                {collectionNames.map((name) => (
                  <span key={name} className="text-[10px] font-medium px-2.5 py-1 rounded-full border border-border text-text-secondary">{name}</span>
                ))}
              </div>
            )}

            <p className="text-text-secondary leading-relaxed mb-6">{product.shortDescription}</p>

            {/* Quantity + Add to Cart — this is the observed CTA */}
            <div ref={mainCtaRef}>
              <div className="flex gap-3 mb-6">
                <div className="flex items-center border border-border rounded-full">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-3 py-3 text-text-secondary hover:text-text-primary transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 12H4" /></svg>
                  </button>
                  <span className="w-10 text-center text-sm font-medium">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="px-3 py-3 text-text-secondary hover:text-text-primary transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" /></svg>
                  </button>
                </div>
                <button onClick={handleAddToCart} className="flex-1 bg-bg-dark text-text-light py-3.5 rounded-full text-sm font-medium hover:bg-accent-hover transition-colors">
                  Add to Cart
                </button>
              </div>
            </div>

            <div className="mb-8"><PolicySnippets /></div>

            {/* Accordion sections */}
            <div className="border-t border-border">
              {/* Overview */}
              <div className="border-b border-border">
                <button onClick={() => toggleSection("overview")} className="flex items-center justify-between w-full py-4 text-sm font-medium">
                  Overview
                  <svg className={`w-4 h-4 transition-transform ${expandedSection === "overview" ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" /></svg>
                </button>
                {expandedSection === "overview" && (
                  <div className="pb-4 space-y-3">
                    {product.longDescription.map((para, i) => (
                      <p key={i} className="text-sm text-text-secondary leading-relaxed">{para}</p>
                    ))}
                  </div>
                )}
              </div>

              {/* Specifications */}
              {specsEntries.length > 0 && (
                <div className="border-b border-border">
                  <button onClick={() => toggleSection("specs")} className="flex items-center justify-between w-full py-4 text-sm font-medium">
                    Specifications
                    <svg className={`w-4 h-4 transition-transform ${expandedSection === "specs" ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" /></svg>
                  </button>
                  {expandedSection === "specs" && (
                    <div className="pb-4">
                      <table className="w-full text-sm">
                        <tbody>
                          {specsEntries.map(([key, val], i) => (
                            <tr key={key} className={i % 2 === 0 ? "bg-bg-secondary/50" : ""}>
                              <td className="py-2 px-3 font-medium text-text-primary w-2/5">{key}</td>
                              <td className="py-2 px-3 text-text-secondary">{val}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}

              {/* Shipping */}
              <div className="border-b border-border">
                <button onClick={() => toggleSection("shipping")} className="flex items-center justify-between w-full py-4 text-sm font-medium">
                  Shipping & Delivery
                  <svg className={`w-4 h-4 transition-transform ${expandedSection === "shipping" ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" /></svg>
                </button>
                {expandedSection === "shipping" && (
                  <div className="pb-4 text-sm text-text-secondary leading-relaxed space-y-2">
                    <p>{product.shippingEstimate}</p>
                    <p>Ships to the contiguous United States. <Link href="/shipping" className="underline hover:text-text-primary transition-colors">Full shipping policy</Link></p>
                  </div>
                )}
              </div>

              {/* Returns & Warranty */}
              <div className="border-b border-border">
                <button onClick={() => toggleSection("returns")} className="flex items-center justify-between w-full py-4 text-sm font-medium">
                  Returns & Warranty
                  <svg className={`w-4 h-4 transition-transform ${expandedSection === "returns" ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" /></svg>
                </button>
                {expandedSection === "returns" && (
                  <div className="pb-4 text-sm text-text-secondary leading-relaxed space-y-2">
                    <p><strong className="text-text-primary">Returns:</strong> {product.returnsSummary}</p>
                    <p><strong className="text-text-primary">Warranty:</strong> {product.warrantySummary}</p>
                    <p><Link href="/returns" className="underline hover:text-text-primary transition-colors">Full returns policy</Link></p>
                  </div>
                )}
              </div>
            </div>

            <p className="text-[11px] text-text-secondary mt-6 leading-relaxed">
              Content is for informational purposes and not medical advice. We are not the manufacturer unless explicitly stated. All specifications are provided by or on behalf of the original manufacturer.
            </p>
          </div>
        </div>
      </div>

      {/* Related products — OUTSIDE the sticky parent so sticky image stops here */}
      {relatedProducts.length > 0 && (
        <section ref={relatedRef} className="py-16 md:py-20 bg-bg-secondary">
          <div className="max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-10">You May Also Like</h2>
            <CatalogProductGrid
              products={relatedProducts}
              showAddToCart
              onAddToCart={(p) => addItem(p, 1)}
            />
          </div>
        </section>
      )}

      {/* Shop by Collection */}
      <ShopByCollection />

      <div className="pb-20">
        <ProductFAQ />
      </div>

      {/* ── Sticky Add to Cart bar ─────────────────────────────────────── */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-zinc-200 shadow-[0_-2px_10px_rgba(0,0,0,0.06)] transition-transform duration-300 ${
          showStickyBar ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="max-w-[1650px] mx-auto px-4 py-3 flex items-center gap-3">
          {/* Thumbnail */}
          <div className="relative w-11 h-11 bg-zinc-50 rounded-xl overflow-hidden shrink-0">
            <Image src={product.images[0]} alt={product.title} fill className="object-cover" sizes="44px" />
          </div>
          {/* Title + Price */}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-zinc-900 truncate">{product.title}</p>
            <p className="text-xs text-text-secondary">
              {product.priceMode === "from" && "From "}${product.price.toLocaleString("en-US")}
            </p>
          </div>
          {/* Add to cart button */}
          <button
            onClick={handleAddToCart}
            className="shrink-0 bg-bg-dark text-text-light px-6 py-2.5 rounded-full text-sm font-medium hover:bg-accent-hover transition-colors"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </>
  );
}

// ── Shop by Collection ────────────────────────────────────────────────────

const collectionTiles = [
  {
    slug: "performance",
    title: "Performance",
    description: "Push your limits with cold plunge and HBOT equipment.",
    image: "/collections/performance.svg",
  },
  {
    slug: "recovery",
    title: "Recovery",
    description: "Saunas, red light, and PEMF for post-exercise routines.",
    image: "/collections/recovery.svg",
  },
  {
    slug: "sleep",
    title: "Sleep",
    description: "Wind-down tools for a restful evening routine.",
    image: "/collections/sleep.svg",
  },
  {
    slug: "longevity",
    title: "Longevity",
    description: "Long-term wellness with sauna and hyperbaric equipment.",
    image: "/collections/longevity.svg",
  },
];

function ShopByCollection() {
  return (
    <section className="py-16 md:py-20">
      <div className="max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-10">
          Shop by Collection
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
          {collectionTiles.map((col) => (
            <ImageTileCard
              key={col.slug}
              title={col.title}
              subtitle={col.description}
              href={`/collections/${col.slug}`}
              imageSrc={col.image}
              sizes="(max-width: 640px) 50vw, 25vw"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// ── FAQ Section ───────────────────────────────────────────────────────────

const faqItems: { question: string; answer: React.ReactNode }[] = [
  {
    question: "Do you ship within the United States?",
    answer: (
      <p>
        Yes. We currently ship within the United States only. See our{" "}
        <Link href="/shipping" className="underline hover:text-text-primary transition-colors">
          Shipping Policy
        </Link>{" "}
        for details.
      </p>
    ),
  },
  {
    question: "How long does shipping take?",
    answer: (
      <p>
        Processing is typically 1&ndash;3 business days for small parcels and 3&ndash;10 business
        days for oversized items. Delivery is typically 3&ndash;8 business days (small parcels) or
        10&ndash;25 business days (freight). Timeframes are estimates and can vary. See our{" "}
        <Link href="/shipping" className="underline hover:text-text-primary transition-colors">
          Shipping Policy
        </Link>{" "}
        for more information.
      </p>
    ),
  },
  {
    question: "Are returns accepted?",
    answer: (
      <p>
        Eligible items can be returned within 30 days if unused and in original packaging.
        Made-to-order or custom-configured items are not returnable unless damaged or defective. See
        our{" "}
        <Link href="/returns" className="underline hover:text-text-primary transition-colors">
          Returns Policy
        </Link>{" "}
        for details.
      </p>
    ),
  },
  {
    question: "What if my order arrives damaged?",
    answer: (
      <p>
        Inspect your shipment on arrival and{" "}
        <Link href="/contact" className="underline hover:text-text-primary transition-colors">
          contact us
        </Link>{" "}
        within 48 hours with photos. We&apos;ll work with you to resolve the issue.
      </p>
    ),
  },
  {
    question: "Is this medical advice?",
    answer: (
      <p>
        No. Product information is for general informational purposes only and is not medical advice.
      </p>
    ),
  },
  {
    question: "How do I choose the right model?",
    answer: (
      <p>
        If you&apos;re unsure,{" "}
        <Link href="/contact" className="underline hover:text-text-primary transition-colors">
          contact support
        </Link>{" "}
        and we&apos;ll help you choose based on your space, goals, and budget.
      </p>
    ),
  },
];

function ProductFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-16 md:py-20">
      <div className="max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-10">FAQ</h2>
        <div className="border-t border-zinc-200">
          {faqItems.map((item, i) => {
            const isOpen = openIndex === i;
            const panelId = `faq-panel-${i}`;
            const buttonId = `faq-button-${i}`;
            return (
              <div key={i} className="border-b border-zinc-200">
                <button
                  id={buttonId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex items-center justify-between w-full py-6 text-left text-sm font-medium text-text-primary hover:bg-zinc-50 transition-colors px-1 -mx-1 rounded"
                >
                  {item.question}
                  <svg
                    className={`w-4 h-4 shrink-0 ml-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`overflow-hidden transition-all duration-200 ${isOpen ? "max-h-96 pb-6" : "max-h-0"}`}
                >
                  <div className="text-sm text-text-secondary leading-relaxed px-1">
                    {item.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
