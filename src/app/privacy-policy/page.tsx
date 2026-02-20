import Link from "next/link";

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-8 md:py-12">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs text-text-secondary mb-8">
        <Link href="/" className="hover:text-text-primary transition-colors">
          Home
        </Link>
        <span>/</span>
        <span className="text-text-primary">Privacy Policy</span>
      </nav>

      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4">
          Privacy Policy
        </h1>
        <p className="text-text-secondary text-sm mb-10">
          Last updated: February 2026
        </p>

        <div className="space-y-10 text-sm text-text-secondary leading-relaxed">
          {/* Intro */}
          <section>
            <p>
              PeakHumanLab (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;)
              respects your privacy. This Privacy Policy explains what
              information we collect, how we use it, and your choices.
            </p>
          </section>

          {/* Data Collected */}
          <section>
            <h2 className="text-lg font-semibold text-text-primary mb-3">
              Information We Collect
            </h2>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-text-secondary mt-1.5 shrink-0" />
                <span>
                  <strong className="text-text-primary">
                    Contact form submissions:
                  </strong>{" "}
                  Name, email address, and your message content when you use
                  our contact form.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-text-secondary mt-1.5 shrink-0" />
                <span>
                  <strong className="text-text-primary">
                    Order information:
                  </strong>{" "}
                  Name, shipping address, email, and payment details when you
                  make a purchase. Payment processing is handled by
                  third-party providers; we do not store full payment card
                  details.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-text-secondary mt-1.5 shrink-0" />
                <span>
                  <strong className="text-text-primary">
                    Newsletter sign-up:
                  </strong>{" "}
                  Email address if you subscribe to our mailing list.
                </span>
              </li>
            </ul>
          </section>

          {/* How We Use Data */}
          <section>
            <h2 className="text-lg font-semibold text-text-primary mb-3">
              How We Use Your Information
            </h2>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-text-secondary mt-1.5 shrink-0" />
                To respond to your enquiries and provide customer support.
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-text-secondary mt-1.5 shrink-0" />
                To process and fulfil your orders.
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-text-secondary mt-1.5 shrink-0" />
                To send marketing communications (only if you opted in; you
                can unsubscribe at any time).
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-text-secondary mt-1.5 shrink-0" />
                To improve our website and services.
              </li>
            </ul>
          </section>

          {/* Cookies & Analytics */}
          <section>
            <h2 className="text-lg font-semibold text-text-primary mb-3">
              Cookies &amp; Analytics
            </h2>
            <p className="mb-3">
              We may use cookies and similar technologies to understand how
              visitors interact with our site. This may include:
            </p>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-text-secondary mt-1.5 shrink-0" />
                <span>
                  <strong className="text-text-primary">
                    Essential cookies:
                  </strong>{" "}
                  Required for the site to function (e.g., cart, session).
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-text-secondary mt-1.5 shrink-0" />
                <span>
                  <strong className="text-text-primary">
                    Analytics cookies:
                  </strong>{" "}
                  Help us understand site usage (e.g., Google Analytics). These
                  may be disabled via your browser settings.
                </span>
              </li>
            </ul>
          </section>

          {/* Third Parties */}
          <section>
            <h2 className="text-lg font-semibold text-text-primary mb-3">
              Third-Party Services
            </h2>
            <p>
              We may share information with third-party service providers who
              assist with payment processing, order fulfilment, email
              delivery, and analytics. These providers are bound by their own
              privacy policies and are only given the data necessary to
              perform their services.
            </p>
          </section>

          {/* Your Rights */}
          <section>
            <h2 className="text-lg font-semibold text-text-primary mb-3">
              Your Rights
            </h2>
            <p>
              You may request access to, correction of, or deletion of your
              personal data at any time by contacting us at{" "}
              <a
                href="mailto:support@peakhumanlab.com"
                className="text-text-primary underline hover:text-text-secondary transition-colors"
              >
                support@peakhumanlab.com
              </a>
              .
            </p>
          </section>

          {/* Changes */}
          <section>
            <h2 className="text-lg font-semibold text-text-primary mb-3">
              Changes to This Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time. Changes
              will be posted on this page with an updated revision date.
            </p>
          </section>
        </div>

        {/* CTA */}
        <div className="mt-14 border-t border-border pt-8">
          <p className="text-sm text-text-secondary">
            Questions about your privacy?{" "}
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
