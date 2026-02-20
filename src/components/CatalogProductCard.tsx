import Image from "next/image";
import Link from "next/link";
import type { CatalogProduct } from "@/data/catalog";
import { catalogProductTypes } from "@/data/catalog";

interface CatalogProductCardProps {
  product: CatalogProduct;
  showAddToCart?: boolean;
  onAddToCart?: (product: CatalogProduct) => void;
}

export default function CatalogProductCard({
  product,
  showAddToCart,
  onAddToCart,
}: CatalogProductCardProps) {
  const productType = catalogProductTypes.find(
    (t) => t.slug === product.productType
  );

  const availabilityLabel =
    product.availability === "in_stock"
      ? "In Stock"
      : product.availability === "made_to_order"
        ? "Pre-order"
        : "Pre-order";

  const availabilityColor = "bg-zinc-950 text-white";

  return (
    <div className="group flex flex-col">
      <Link href={`/products/${product.slug}`} className="block flex-1">
        <div className="relative aspect-[4/5] bg-zinc-100 rounded-xl overflow-hidden mb-3">
          <Image
            src={product.images[0]}
            alt={product.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
          <span
            className={`absolute top-3 left-3 text-[10px] font-medium px-2.5 py-1 rounded-full ${availabilityColor}`}
          >
            {availabilityLabel}
          </span>
        </div>
        <div className="space-y-1">
          {productType && (
            <span className="text-[10px] uppercase tracking-wider text-text-secondary">
              {productType.title}
            </span>
          )}
          <h3 className="text-sm font-medium text-text-primary group-hover:text-text-secondary transition-colors leading-snug">
            {product.title}
          </h3>
          <p className="text-sm font-semibold">
            {product.priceMode === "from" && (
              <span className="text-text-secondary font-normal text-xs mr-1">
                From
              </span>
            )}
            ${product.price.toLocaleString("en-US")}
          </p>
        </div>
      </Link>
      {showAddToCart && onAddToCart && (
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onAddToCart(product);
          }}
          className="mt-3 w-full bg-bg-dark text-text-light py-2.5 rounded-full text-sm font-medium hover:bg-accent-hover transition-colors"
        >
          Add to Cart
        </button>
      )}
    </div>
  );
}
