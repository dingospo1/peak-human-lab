import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block"
    >
      <div className="relative aspect-square bg-zinc-100 rounded-xl overflow-hidden mb-3">
        <Image
          src={product.images[0]}
          alt={product.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        {product.badge && (
          <span className="absolute top-3 left-3 bg-bg-dark text-text-light text-[10px] font-medium uppercase tracking-wider px-2.5 py-1 rounded-full">
            {product.badge}
          </span>
        )}
      </div>
      <div className="space-y-1">
        <p className="text-xs text-text-secondary">{product.brand}</p>
        <h3 className="text-sm font-medium text-text-primary group-hover:text-text-secondary transition-colors leading-snug">
          {product.title}
        </h3>
        <div className="flex items-center gap-1.5">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className={`w-3 h-3 ${
                  i < Math.floor(product.rating)
                    ? "text-zinc-900"
                    : "text-zinc-200"
                }`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="text-[11px] text-text-secondary">
            ({product.reviewCount})
          </span>
        </div>
        <p className="text-sm font-semibold">
          £{product.price.toFixed(2)}
          {product.variants.length > 1 && (
            <span className="text-text-secondary font-normal text-xs ml-1">
              from
            </span>
          )}
        </p>
      </div>
    </Link>
  );
}
