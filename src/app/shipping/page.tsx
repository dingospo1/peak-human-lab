import Link from "next/link";

export default function ShippingPage() {
  return (
    <div className="max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-8 md:py-12">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs text-text-secondary mb-8">
        <Link href="/" className="hover:text-text-primary transition-colors">
          Home
        </Link>
        <span>/</span>
        <span className="text-text-primary">Shipping</span>
      </nav>

      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4">
          Shipping (USA)
        </h1>
        <p className="text-text-secondary leading-relaxed mb-10">
          Everything you need to know about how your order gets to you.
        </p>

        <div className="space-y-10">
          {/* Where We Ship */}
          <section>
            <h2 className="text-lg font-semibold mb-3">Where We Ship</h2>
            <p className="text-sm text-text-secondary leading-relaxed">
              United States.
            </p>
          </section>

          {/* Processing Time */}
          <section>
            <h2 className="text-lg font-semibold mb-3">Processing Time</h2>
            <ul className="space-y-2 text-sm text-text-secondary leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-text-secondary mt-1.5 shrink-0" />
                <span>
                  <strong className="text-text-primary">Small parcels:</strong>{" "}
                  1&ndash;3 business days
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-text-secondary mt-1.5 shrink-0" />
                <span>
                  <strong className="text-text-primary">
                    Oversized / configured items:
                  </strong>{" "}
                  3&ndash;10 business days (may be longer for custom
                  configurations)
                </span>
              </li>
            </ul>
          </section>

          {/* Delivery Time */}
          <section>
            <h2 className="text-lg font-semibold mb-3">
              Delivery Time After Processing
            </h2>
            <ul className="space-y-2 text-sm text-text-secondary leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-text-secondary mt-1.5 shrink-0" />
                <span>
                  <strong className="text-text-primary">Small parcels:</strong>{" "}
                  3&ndash;8 business days
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-text-secondary mt-1.5 shrink-0" />
                <span>
                  <strong className="text-text-primary">
                    Large / oversized freight:
                  </strong>{" "}
                  10&ndash;25 business days
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-text-secondary mt-1.5 shrink-0" />
                <span>
                  <strong className="text-text-primary">
                    Custom / made-to-order:
                  </strong>{" "}
                  15&ndash;35 business days
                </span>
              </li>
            </ul>
          </section>

          {/* Method */}
          <section>
            <h2 className="text-lg font-semibold mb-3">Shipping Method</h2>
            <ul className="space-y-2 text-sm text-text-secondary leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-text-secondary mt-1.5 shrink-0" />
                Small parcels ship via standard carriers.
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-text-secondary mt-1.5 shrink-0" />
                Oversized items ship by freight, curbside delivery unless
                otherwise stated.
              </li>
            </ul>
          </section>

          {/* Damage */}
          <section>
            <h2 className="text-lg font-semibold mb-3">Damage on Arrival</h2>
            <p className="text-sm text-text-secondary leading-relaxed">
              Inspect on arrival; report within 48 hours with photos to{" "}
              <a
                href="mailto:support@peakhumanlab.com"
                className="text-text-primary underline hover:text-text-secondary transition-colors"
              >
                support@peakhumanlab.com
              </a>
              .
            </p>
          </section>

          {/* Delays */}
          <section>
            <h2 className="text-lg font-semibold mb-3">Delays</h2>
            <p className="text-sm text-text-secondary leading-relaxed">
              Carrier, weather, and peak-season delays can happen; all
              timeframes listed above are estimates.
            </p>
          </section>
        </div>

        {/* CTA */}
        <div className="mt-14 border-t border-border pt-8">
          <p className="text-sm text-text-secondary">
            Have a question about your shipment?{" "}
            <Link
              href="/contact"
              className="text-text-primary underline hover:text-text-secondary transition-colors"
            >
              Contact us
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
