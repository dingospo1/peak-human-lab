import Link from "next/link";
import { brands } from "@/data/products";

export default function BrandShowcase() {
  return (
    <section className="py-16 md:py-20 bg-bg-secondary">
      <div className="max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-widest text-text-secondary mb-3">
            Trusted Partners
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
            Bestselling Brands
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
          {brands.map((brand) => (
            <Link
              key={brand.slug}
              href={`/collections/bestsellers`}
              className="group bg-bg-primary rounded-xl p-6 flex items-center justify-center h-24 hover:shadow-md transition-shadow"
            >
              <span className="text-base font-semibold text-text-primary group-hover:text-text-secondary transition-colors">
                {brand.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
