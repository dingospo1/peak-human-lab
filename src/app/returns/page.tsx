import Link from "next/link";

export default function ReturnsPage() {
  return (
    <div className="max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-8 md:py-12">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs text-text-secondary mb-8">
        <Link href="/" className="hover:text-text-primary transition-colors">
          Home
        </Link>
        <span>/</span>
        <span className="text-text-primary">Returns &amp; Refunds</span>
      </nav>

      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4">
          Returns &amp; Refunds (USA)
        </h1>
        <p className="text-text-secondary leading-relaxed mb-10">
          We want you to be happy with your purchase. Here&apos;s how our return
          process works.
        </p>

        <div className="space-y-10">
          {/* General Policy */}
          <section>
            <h2 className="text-lg font-semibold mb-3">General Policy</h2>
            <p className="text-sm text-text-secondary leading-relaxed">
              30-day returns for eligible items (unused, original packaging, all
              accessories included).
            </p>
          </section>

          {/* Not Returnable */}
          <section>
            <h2 className="text-lg font-semibold mb-3">
              Not Returnable Unless Damaged / Defective
            </h2>
            <ul className="space-y-2 text-sm text-text-secondary leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-text-secondary mt-1.5 shrink-0" />
                Made-to-order / custom-configured items
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-text-secondary mt-1.5 shrink-0" />
                Used / opened hygiene-related items (where applicable)
              </li>
            </ul>
          </section>

          {/* Oversized Freight */}
          <section>
            <h2 className="text-lg font-semibold mb-3">
              Oversized / Freight Items
            </h2>
            <ul className="space-y-2 text-sm text-text-secondary leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-text-secondary mt-1.5 shrink-0" />
                Return shipping is typically paid by the customer.
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-text-secondary mt-1.5 shrink-0" />
                Restocking fees may apply if the supplier charges them
                (disclosed before return is processed).
              </li>
            </ul>
          </section>

          {/* Refund Timing */}
          <section>
            <h2 className="text-lg font-semibold mb-3">Refund Timing</h2>
            <ul className="space-y-2 text-sm text-text-secondary leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-text-secondary mt-1.5 shrink-0" />
                3&ndash;7 business days inspection after we receive the item.
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-text-secondary mt-1.5 shrink-0" />
                5&ndash;10 business days for bank processing.
              </li>
            </ul>
          </section>

          {/* Wrong / Defective / Damaged */}
          <section>
            <h2 className="text-lg font-semibold mb-3">
              Wrong, Defective, or Damaged Items
            </h2>
            <p className="text-sm text-text-secondary leading-relaxed">
              Report within 48 hours with photos / video; we&apos;ll arrange a
              resolution. Contact us at{" "}
              <a
                href="mailto:support@peakhumanlab.com"
                className="text-text-primary underline hover:text-text-secondary transition-colors"
              >
                support@peakhumanlab.com
              </a>
              .
            </p>
          </section>
        </div>

        {/* CTA */}
        <div className="mt-14 border-t border-border pt-8">
          <p className="text-sm text-text-secondary">
            Need to start a return?{" "}
            <Link
              href="/contact"
              className="text-text-primary underline hover:text-text-secondary transition-colors"
            >
              Contact our support team
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
