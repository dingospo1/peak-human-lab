import Link from "next/link";

export default function TermsPage() {
  return (
    <div className="max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-8 md:py-12">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs text-text-secondary mb-8">
        <Link href="/" className="hover:text-text-primary transition-colors">
          Home
        </Link>
        <span>/</span>
        <span className="text-text-primary">Terms of Service</span>
      </nav>

      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4">
          Terms of Service
        </h1>
        <p className="text-text-secondary text-sm mb-10">
          Last updated: February 2026
        </p>

        <div className="space-y-10 text-sm text-text-secondary leading-relaxed">
          {/* Intro */}
          <section>
            <p>
              Welcome to PeakHumanLab. By accessing or using our website and
              services, you agree to be bound by these Terms of Service. If you
              do not agree, please do not use our site.
            </p>
          </section>

          {/* Use of Site */}
          <section>
            <h2 className="text-lg font-semibold text-text-primary mb-3">
              Use of This Site
            </h2>
            <p>
              This site is provided for informational and e-commerce purposes.
              You agree to use it only for lawful purposes and in a manner that
              does not infringe on the rights of others.
            </p>
          </section>

          {/* Products & Pricing */}
          <section>
            <h2 className="text-lg font-semibold text-text-primary mb-3">
              Products &amp; Pricing
            </h2>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-text-secondary mt-1.5 shrink-0" />
                All prices are listed in USD unless otherwise stated.
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-text-secondary mt-1.5 shrink-0" />
                We reserve the right to update prices at any time without prior
                notice.
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-text-secondary mt-1.5 shrink-0" />
                Product availability is subject to change. We do not guarantee
                that any product will remain in stock.
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-text-secondary mt-1.5 shrink-0" />
                Product images and descriptions are provided by or on behalf of
                the manufacturer. While we strive for accuracy, slight
                variations may occur.
              </li>
            </ul>
          </section>

          {/* Orders */}
          <section>
            <h2 className="text-lg font-semibold text-text-primary mb-3">
              Orders &amp; Payment
            </h2>
            <p>
              By placing an order, you are making an offer to purchase. We
              reserve the right to decline or cancel any order for any reason,
              including but not limited to pricing errors, stock issues, or
              suspected fraud. Payment is processed securely through
              third-party payment providers.
            </p>
          </section>

          {/* Shipping & Returns */}
          <section>
            <h2 className="text-lg font-semibold text-text-primary mb-3">
              Shipping &amp; Returns
            </h2>
            <p>
              Please refer to our{" "}
              <Link
                href="/shipping"
                className="text-text-primary underline hover:text-text-secondary transition-colors"
              >
                Shipping Policy
              </Link>{" "}
              and{" "}
              <Link
                href="/returns"
                className="text-text-primary underline hover:text-text-secondary transition-colors"
              >
                Returns &amp; Refunds Policy
              </Link>{" "}
              for full details.
            </p>
          </section>

          {/* Disclaimer */}
          <section>
            <h2 className="text-lg font-semibold text-text-primary mb-3">
              Educational Disclaimer
            </h2>
            <p>
              Content on this website is for informational purposes only and
              does not constitute medical, health, or professional advice.
              Always consult a qualified healthcare provider before making
              decisions based on information found on this site. We are not
              responsible for any actions taken based on the content provided.
            </p>
          </section>

          {/* Liability */}
          <section>
            <h2 className="text-lg font-semibold text-text-primary mb-3">
              Limitation of Liability
            </h2>
            <p className="mb-3">
              PeakHumanLab is a retailer and curator of products. Unless
              explicitly stated on a product page, we are not the manufacturer.
            </p>
            <p>
              To the fullest extent permitted by law, PeakHumanLab shall not
              be liable for any indirect, incidental, special, or
              consequential damages arising from your use of this site or any
              products purchased through it.
            </p>
          </section>

          {/* Intellectual Property */}
          <section>
            <h2 className="text-lg font-semibold text-text-primary mb-3">
              Intellectual Property
            </h2>
            <p>
              All content on this site, including text, graphics, logos, and
              software, is the property of PeakHumanLab or its content
              suppliers and is protected by applicable intellectual property
              laws.
            </p>
          </section>

          {/* Changes */}
          <section>
            <h2 className="text-lg font-semibold text-text-primary mb-3">
              Changes to These Terms
            </h2>
            <p>
              We may revise these Terms of Service at any time. Changes take
              effect when posted on this page. Continued use of the site after
              changes constitutes acceptance of the revised terms.
            </p>
          </section>

          {/* Governing Law */}
          <section>
            <h2 className="text-lg font-semibold text-text-primary mb-3">
              Governing Law
            </h2>
            <p>
              These terms are governed by and construed in accordance with the
              laws of the United States. Any disputes will be resolved in the
              applicable courts.
            </p>
          </section>
        </div>

        {/* CTA */}
        <div className="mt-14 border-t border-border pt-8">
          <p className="text-sm text-text-secondary">
            Questions about these terms?{" "}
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
