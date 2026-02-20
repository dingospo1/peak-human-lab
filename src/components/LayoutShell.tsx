"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MiniCart from "@/components/MiniCart";
import Link from "next/link";

const CHECKOUT_ROUTES = ["/checkout", "/order-confirmation"];

function isCheckoutRoute(pathname: string) {
  return CHECKOUT_ROUTES.some((r) => pathname === r || pathname.startsWith(`${r}/`));
}

// ── Minimal checkout header ─────────────────────────────────────────────────

function CheckoutHeader() {
  return (
    <header className="border-b border-border">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-4 flex items-center justify-between">
        <Link href="/cart" className="text-xs text-text-secondary hover:text-text-primary transition-colors flex items-center gap-1.5">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
          </svg>
          Return to cart
        </Link>
        <Link href="/" aria-label="Go to homepage" className="text-base font-semibold tracking-tight text-text-primary">
          Peak Human Lab
        </Link>
        <div className="w-[100px]" />
      </div>
    </header>
  );
}

// ── Shell ────────────────────────────────────────────────────────────────────

export default function LayoutShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const checkout = isCheckoutRoute(pathname);

  if (checkout) {
    return (
      <>
        <CheckoutHeader />
        <main className="min-h-[calc(100vh-57px)]">{children}</main>
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="min-h-screen">{children}</main>
      <Footer />
      <MiniCart />
    </>
  );
}
