import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-8 md:py-12">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs text-text-secondary mb-8">
        <Link href="/" className="hover:text-text-primary transition-colors">
          Home
        </Link>
        <span>/</span>
        <span className="text-text-primary">About</span>
      </nav>

      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4">
          About PeakHumanLab
        </h1>
        <p className="text-text-secondary leading-relaxed mb-10">
          Who we are and what we do.
        </p>

        <div className="space-y-8 text-sm text-text-secondary leading-relaxed">
          <div className="bg-bg-secondary rounded-2xl p-8 md:p-10">
            <h2 className="text-lg font-semibold text-text-primary mb-4">
              Our Mission
            </h2>
            <p className="mb-4">
              PeakHumanLab curates and supplies home optimization equipment.
            </p>
            <p className="mb-4">
              We work with vetted suppliers and provide concierge support to
              help you find the right products for your goals.
            </p>
            <p>
              We are not the manufacturer unless explicitly stated on the
              product page. All product specifications, images, and
              descriptions are provided by or on behalf of the original
              manufacturer or brand.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            <div className="bg-bg-secondary rounded-xl p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-bg-dark text-text-light flex items-center justify-center mx-auto mb-4 text-sm font-semibold">
                01
              </div>
              <h3 className="text-sm font-semibold text-text-primary mb-2">
                Curated Selection
              </h3>
              <p className="text-xs text-text-secondary">
                Every product is reviewed before it&apos;s listed. We focus on
                quality, utility, and value.
              </p>
            </div>
            <div className="bg-bg-secondary rounded-xl p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-bg-dark text-text-light flex items-center justify-center mx-auto mb-4 text-sm font-semibold">
                02
              </div>
              <h3 className="text-sm font-semibold text-text-primary mb-2">
                Vetted Suppliers
              </h3>
              <p className="text-xs text-text-secondary">
                We partner with trusted brands and distributors so you can buy
                with confidence.
              </p>
            </div>
            <div className="bg-bg-secondary rounded-xl p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-bg-dark text-text-light flex items-center justify-center mx-auto mb-4 text-sm font-semibold">
                03
              </div>
              <h3 className="text-sm font-semibold text-text-primary mb-2">
                Concierge Support
              </h3>
              <p className="text-xs text-text-secondary">
                Questions before or after your purchase? Our team is here to
                help via email or phone.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-14 border-t border-border pt-8">
          <p className="text-sm text-text-secondary">
            Want to learn more or have a question?{" "}
            <Link
              href="/contact"
              className="text-text-primary underline hover:text-text-secondary transition-colors"
            >
              Get in touch
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
