import Link from "next/link";

const shopLinks = [
  { href: "/collections/performance", label: "Performance" },
  { href: "/collections/recovery", label: "Recovery" },
  { href: "/collections/sleep", label: "Sleep" },
  { href: "/collections/longevity", label: "Longevity" },
];

const exploreLinks = [
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Shop All" },
  { href: "/collections/bundles", label: "Bundles" },
  { href: "/collections/bestsellers", label: "Bestsellers" },
  { href: "/collections/new", label: "New Arrivals" },
  { href: "/collections/starter-kits", label: "Starter Kits" },
];

const supportLinks = [
  { href: "/contact", label: "Contact Us" },
  { href: "/shipping", label: "Shipping" },
  { href: "/returns", label: "Returns & Refunds" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
];

export default function Footer() {
  return (
    <footer className="bg-bg-dark text-text-light">
      {/* Newsletter section */}
      <div className="border-b border-white/10">
        <div className="max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-12">
          <div className="max-w-md">
            <h3 className="text-lg font-semibold mb-2">Stay in the loop</h3>
            <p className="text-sm text-white/60 mb-4">
              Weekly wellbeing tips, news, and product offers.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-white/10 border border-white/20 rounded-full px-4 py-2.5 text-sm placeholder:text-white/40 focus:outline-none focus:border-white/40"
              />
              <button className="bg-white text-bg-dark px-6 py-2.5 rounded-full text-sm font-medium hover:bg-white/90 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Links section */}
      <div className="max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-12">
        {/* Mobile: 2-col grid without dividers */}
        <div className="grid grid-cols-2 gap-8 md:hidden">
          <AboutColumn />
          <FooterColumn title="Shop" links={shopLinks} />
          <FooterColumn title="Explore" links={exploreLinks} />
          <FooterColumn title="Support" links={supportLinks} />
        </div>

        {/* Desktop layout with vertical dividers */}
        <div className="hidden md:flex">
          <div className="flex-1 min-w-0">
            <AboutColumn />
          </div>

          {/* Divider */}
          <div className="w-px bg-white/[0.08] self-stretch mx-8 lg:mx-10" />

          <div className="flex-1 min-w-0">
            <FooterColumn title="Shop" links={shopLinks} />
          </div>

          {/* Divider */}
          <div className="w-px bg-white/[0.08] self-stretch mx-8 lg:mx-10" />

          <div className="flex-1 min-w-0">
            <FooterColumn title="Explore" links={exploreLinks} />
          </div>

          {/* Divider */}
          <div className="w-px bg-white/[0.08] self-stretch mx-8 lg:mx-10" />

          <div className="flex-1 min-w-0">
            <FooterColumn title="Support" links={supportLinks} />
          </div>
        </div>
      </div>

      {/* Bottom bar — copyright + payment */}
      <div className="border-t border-white/[0.08]">
        <div className="max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-white/40">
              &copy; {new Date().getFullYear()} Peak Human Lab. All rights
              reserved.
            </p>
            <div className="flex items-center gap-4">
              <span className="text-xs text-white/40">Visa</span>
              <span className="text-xs text-white/40">Mastercard</span>
              <span className="text-xs text-white/40">PayPal</span>
              <span className="text-xs text-white/40">Apple Pay</span>
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimer section */}
      <div className="border-t border-white/[0.08]">
        <div className="max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-5">
          <p className="mx-auto text-[11px] lg:text-[10px] leading-[1.7] lg:leading-[1.6] text-white/30 text-center">
            <span className="lg:whitespace-nowrap"><span className="text-white/40">Disclaimer:</span> The information provided on this website is for educational and informational purposes only and is not intended as medical advice. Peak Human Lab products and services are not designed to diagnose, treat, cure, or prevent any disease.</span>
            <br className="hidden lg:inline" />
            <span className="lg:whitespace-nowrap"> Always consult a qualified healthcare professional before starting any wellness, therapy, or treatment program, and understand that individual results may vary.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

// ── Reusable footer column ──────────────────────────────────────────────────

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div>
      <h4 className="text-sm font-semibold mb-4">{title}</h4>
      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-sm text-white/60 hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ── About column (company info + contact + social) ──────────────────────────

function AboutColumn() {
  return (
    <div>
      <h4 className="text-sm font-semibold mb-4">About</h4>

      {/* Company description */}
      <p className="text-sm text-white/60 leading-relaxed mb-4">
        Peak Human Lab designs premium wellness technology for performance,
        recovery, sleep, and longevity.
      </p>

      {/* Contact info */}
      <div className="space-y-2 mb-5">
        <p className="text-sm text-white/60">
          <span className="text-white/40">Email:</span>{" "}
          support@peakhumanlab.com
        </p>
        <p className="text-sm text-white/60">
          <span className="text-white/40">Hours:</span>{" "}
          Mon–Fri, 9AM–6PM EST
        </p>
      </div>

      {/* Social icons */}
      <div className="flex gap-3">
        {/* Instagram */}
        <a
          href="https://instagram.com/peakhumanlab"
          target="_blank"
          rel="noopener noreferrer"
          className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
          aria-label="Instagram"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
          </svg>
        </a>
        {/* TikTok */}
        <a
          href="https://tiktok.com/@peakhumanlab"
          target="_blank"
          rel="noopener noreferrer"
          className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
          aria-label="TikTok"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 0010.86 4.48V13a8.28 8.28 0 005.58 2.16V11.7a4.83 4.83 0 01-3.77-1.24V6.69h3.77z" />
          </svg>
        </a>
        {/* LinkedIn */}
        <a
          href="https://linkedin.com/company/peakhumanlab"
          target="_blank"
          rel="noopener noreferrer"
          className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
          aria-label="LinkedIn"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
          </svg>
        </a>
      </div>
    </div>
  );
}
