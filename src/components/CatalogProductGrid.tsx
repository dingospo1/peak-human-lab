import type { CatalogProduct } from "@/data/catalog";
import CatalogProductCard from "./CatalogProductCard";

interface CatalogProductGridProps {
  products: CatalogProduct[];
  columns?: 2 | 3 | 4;
  showAddToCart?: boolean;
  onAddToCart?: (product: CatalogProduct) => void;
}

export default function CatalogProductGrid({
  products,
  columns = 4,
  showAddToCart,
  onAddToCart,
}: CatalogProductGridProps) {
  const gridClass =
    columns === 2
      ? "grid-cols-2"
      : columns === 3
        ? "grid-cols-2 md:grid-cols-3"
        : "grid-cols-2 md:grid-cols-4";

  return (
    <div className={`grid ${gridClass} gap-3.5 md:gap-5 lg:gap-6`}>
      {products.map((product) => (
        <CatalogProductCard
          key={product.id}
          product={product}
          showAddToCart={showAddToCart}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}
