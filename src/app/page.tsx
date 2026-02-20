import HeroSection from "@/components/HeroSection";
import MethodSection from "@/components/MethodSection";
import FourPillars from "@/components/FourPillars";
import CatalogProductGrid from "@/components/CatalogProductGrid";
import { getAllProducts } from "@/data/catalog";
import Link from "next/link";

export default function Home() {
  const allProducts = getAllProducts();
  const bestsellers = allProducts.slice(0, 8);

  return (
    <>
      <HeroSection />
      <MethodSection />
      <FourPillars />

      {/* Bestsellers Section */}
      <section className="py-16 md:py-20">
        <div className="max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs uppercase tracking-widest text-text-secondary mb-3">
                Most Popular
              </p>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
                Bestsellers
              </h2>
            </div>
            <Link
              href="/products"
              className="text-sm text-text-secondary hover:text-text-primary transition-colors hidden sm:block"
            >
              View All &rarr;
            </Link>
          </div>
          {bestsellers.length > 0 ? (
            <CatalogProductGrid products={bestsellers} />
          ) : (
            <div className="text-center py-16">
              <p className="text-text-secondary">No products available.</p>
            </div>
          )}
          <div className="mt-8 text-center sm:hidden">
            <Link
              href="/products"
              className="text-sm text-text-secondary hover:text-text-primary transition-colors"
            >
              View All &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Wellbeing Zone CTA */}
      <section className="py-16 md:py-20">
        <div className="max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="bg-zinc-100 rounded-2xl p-10 md:p-16 text-center">
            <p className="text-xs uppercase tracking-widest text-text-secondary mb-3">
              Personalised Wellbeing
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4">
              Translate your body&apos;s data into a personalised plan
            </h2>
            <p className="text-text-secondary max-w-xl mx-auto mb-8">
              Take our wellbeing quiz and get personalised product
              recommendations tailored to your unique biology and goals.
            </p>
            <button className="bg-bg-dark text-text-light px-8 py-3.5 rounded-full text-sm font-medium hover:bg-accent-hover transition-colors">
              Take the Quiz
            </button>
          </div>
        </div>
      </section>

    </>
  );
}
