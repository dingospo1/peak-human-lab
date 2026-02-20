"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import AnnouncementBar from "./AnnouncementBar";
import { useCart } from "@/context/CartContext";
import { navEntries, type NavEntry } from "@/data/nav";
import { getAllProducts } from "@/data/catalog";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<number | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchClosing, setSearchClosing] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const { itemCount, openDrawer } = useCart();

  // Set CSS variable for header bottom position so mega menu aligns
  useEffect(() => {
    const update = () => {
      if (headerRef.current) {
        const rect = headerRef.current.getBoundingClientRect();
        document.documentElement.style.setProperty(
          "--header-bottom",
          `${rect.bottom}px`
        );
      }
    };
    update();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update);
    };
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const handler = () => {
      if (mq.matches) setMobileOpen(false);
    };
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const openSearch = useCallback(() => {
    setSearchClosing(false);
    setSearchOpen(true);
    setMobileOpen(false);
    setMobileExpanded(null);
  }, []);

  const closeSearch = useCallback(() => {
    setSearchClosing(true);
    setTimeout(() => {
      setSearchOpen(false);
      setSearchClosing(false);
    }, 150);
  }, []);

  const toggleSearch = useCallback(() => {
    if (searchOpen && !searchClosing) {
      closeSearch();
    } else if (!searchOpen) {
      openSearch();
    }
  }, [searchOpen, searchClosing, openSearch, closeSearch]);

  return (
    <header ref={headerRef} className="sticky top-0 z-50 bg-bg-primary">
      <AnnouncementBar />
      <nav className="border-b border-border">
        <div className="max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="flex items-center justify-between h-16">
            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 -ml-2"
              onClick={() => {
                setMobileOpen(!mobileOpen);
                if (mobileOpen) setMobileExpanded(null);
              }}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {mobileOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <span className="text-lg font-bold tracking-tight">
                Peak Human Lab
              </span>
            </Link>

            {/* Desktop nav — mega menu triggers */}
            <div className="hidden md:flex items-center gap-2">
              {navEntries.map((entry) => (
                <DesktopMegaMenu key={entry.title} entry={entry} />
              ))}
            </div>

            {/* Right icons */}
            <div className="flex items-center gap-4">
              {/* Search toggle */}
              <button
                className="p-2"
                aria-label="Search"
                onClick={toggleSearch}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </button>
              {/* Cart */}
              <button
                className="p-2 relative"
                aria-label={`Cart (${itemCount} items)`}
                onClick={openDrawer}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
                {itemCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-bg-dark text-text-light text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                    {itemCount > 99 ? "99" : itemCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile nav — accordion mega menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-border bg-bg-primary max-h-[80vh] overflow-y-auto">
            <div className="px-4 py-4 space-y-1">
              {navEntries.map((entry, idx) => (
                <MobileMegaMenuItem
                  key={entry.title}
                  entry={entry}
                  isExpanded={mobileExpanded === idx}
                  onToggle={() =>
                    setMobileExpanded(mobileExpanded === idx ? null : idx)
                  }
                  onNavigate={() => {
                    setMobileOpen(false);
                    setMobileExpanded(null);
                  }}
                />
              ))}
              <button
                className="block text-sm text-text-primary hover:text-text-secondary py-2 w-full text-left"
                onClick={() => {
                  setMobileOpen(false);
                  setMobileExpanded(null);
                  openSearch();
                }}
              >
                Search
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Search dropdown */}
      {searchOpen && (
        <SearchDropdown
          closing={searchClosing}
          onClose={closeSearch}
        />
      )}
    </header>
  );
}

// ── Search Dropdown ─────────────────────────────────────────────────────────

function SearchDropdown({
  closing,
  onClose,
}: {
  closing: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const allProducts = useMemo(() => getAllProducts(), []);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const lower = query.toLowerCase();
    return allProducts.filter(
      (p) =>
        p.title.toLowerCase().includes(lower) ||
        p.shortDescription.toLowerCase().includes(lower) ||
        p.brand.toLowerCase().includes(lower) ||
        p.tags.some((t) => t.toLowerCase().includes(lower))
    );
  }, [query, allProducts]);

  const displayResults = results.slice(0, 6);

  // Autofocus
  useEffect(() => {
    requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
  }, []);

  // ESC to close
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  // Click outside to close
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [onClose]);

  return (
    <>
      {/* Dropdown panel */}
      <div
        ref={dropdownRef}
        className={`absolute left-0 right-0 z-40 bg-white border-b border-border shadow-sm ${
          closing ? "animate-search-exit" : "animate-search-enter"
        }`}
      >
        <div className="max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-5">
          {/* Input row */}
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <svg
                className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for saunas, red light panels, ice baths..."
                className="w-full pl-12 pr-10 py-3.5 bg-zinc-50 rounded-xl text-sm focus:outline-none focus:bg-zinc-100 transition-colors"
              />
              {query && (
                <button
                  onClick={() => {
                    setQuery("");
                    inputRef.current?.focus();
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-primary transition-colors p-1"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              )}
            </div>
            {/* Close button */}
            <button
              onClick={onClose}
              className="p-2.5 sm:p-2 rounded-full hover:bg-zinc-100 transition-colors shrink-0"
              aria-label="Close search"
            >
              <svg
                className="w-5 h-5 text-text-primary opacity-60 hover:opacity-100 transition-opacity"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Results */}
          {query.trim() !== "" && (
            <div className="mt-4">
              {displayResults.length > 0 ? (
                <>
                  <div className="divide-y divide-border">
                    {displayResults.map((product) => (
                      <Link
                        key={product.id}
                        href={`/products/${product.slug}`}
                        className="flex items-center gap-4 py-3 group"
                        onClick={onClose}
                      >
                        <div className="w-14 h-14 bg-zinc-100 rounded-lg overflow-hidden shrink-0 relative">
                          <Image
                            src={product.images[0]}
                            alt={product.title}
                            fill
                            className="object-cover"
                            sizes="56px"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-text-primary group-hover:text-text-secondary transition-colors truncate">
                            {product.title}
                          </p>
                          <p className="text-sm text-text-secondary">
                            {product.priceMode === "from" && (
                              <span className="text-xs mr-1">From</span>
                            )}
                            ${product.price.toLocaleString("en-US")}
                          </p>
                        </div>
                        <svg
                          className="w-4 h-4 text-text-secondary/40 group-hover:text-text-secondary shrink-0 transition-colors"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </Link>
                    ))}
                  </div>
                  {results.length > displayResults.length && (
                    <Link
                      href="/products"
                      className="block text-center text-sm text-text-secondary hover:text-text-primary transition-colors pt-3 mt-1 border-t border-border"
                      onClick={onClose}
                    >
                      View all {results.length} results &rarr;
                    </Link>
                  )}
                </>
              ) : (
                <p className="text-sm text-text-secondary py-4 text-center">
                  No results found for &ldquo;{query}&rdquo;
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/5 z-30"
        onClick={onClose}
      />
    </>
  );
}

// ── Desktop Mega Menu — Full-width premium dropdown ──────────────────────────

function DesktopMegaMenu({ entry }: { entry: NavEntry }) {
  const [visible, setVisible] = useState(false);
  const [closing, setClosing] = useState(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const animTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isOpen = visible && !closing;

  // Clear all timers helper
  const clearTimers = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (animTimerRef.current) {
      clearTimeout(animTimerRef.current);
      animTimerRef.current = null;
    }
  }, []);

  const open = useCallback(() => {
    clearTimers();
    setClosing(false);
    setVisible(true);
  }, [clearTimers]);

  const close = useCallback(() => {
    clearTimers();
    // Start exit animation
    setClosing(true);
    // After animation completes, unmount
    animTimerRef.current = setTimeout(() => {
      setVisible(false);
      setClosing(false);
    }, 200);
  }, [clearTimers]);

  const scheduleClose = useCallback(() => {
    clearTimers();
    closeTimerRef.current = setTimeout(() => {
      close();
    }, 120);
  }, [clearTimers, close]);

  // Unified mouse-inside check: is the cursor over the trigger OR the dropdown?
  const isMouseInside = useCallback(
    (relatedTarget: EventTarget | null) => {
      const related = relatedTarget as Node | null;
      if (!related) return false;
      if (triggerRef.current?.contains(related)) return true;
      if (dropdownRef.current?.contains(related)) return true;
      return false;
    },
    []
  );

  const handleTriggerEnter = useCallback(() => {
    open();
  }, [open]);

  const handleTriggerLeave = useCallback(
    (e: React.MouseEvent) => {
      // If moving to the dropdown, don't close
      if (isMouseInside(e.relatedTarget)) return;
      scheduleClose();
    },
    [isMouseInside, scheduleClose]
  );

  const handleDropdownEnter = useCallback(() => {
    // Cancel any pending close — cursor is back inside
    clearTimers();
    setClosing(false);
  }, [clearTimers]);

  const handleDropdownLeave = useCallback(
    (e: React.MouseEvent) => {
      // If moving back to the trigger, don't close
      if (isMouseInside(e.relatedTarget)) return;
      scheduleClose();
    },
    [isMouseInside, scheduleClose]
  );

  // Close on Escape
  useEffect(() => {
    if (!visible) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [visible, close]);

  // Close if clicked outside
  useEffect(() => {
    if (!visible) return;
    const handler = (e: MouseEvent) => {
      const target = e.target as Node;
      if (triggerRef.current?.contains(target)) return;
      if (dropdownRef.current?.contains(target)) return;
      close();
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [visible, close]);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const closeAndReset = useCallback(() => {
    clearTimers();
    setVisible(false);
    setClosing(false);
  }, [clearTimers]);

  return (
    <div
      ref={triggerRef}
      onMouseEnter={handleTriggerEnter}
      onMouseLeave={handleTriggerLeave}
    >
      {/* Trigger */}
      <Link
        href={entry.href}
        className={`relative text-sm px-3 py-2 transition-colors ${
          isOpen
            ? "text-text-primary"
            : "text-text-primary hover:text-text-secondary"
        }`}
        onFocus={open}
        onBlur={scheduleClose}
      >
        {entry.title}
        {isOpen && (
          <span className="absolute bottom-0 left-3 right-3 h-px bg-zinc-950" />
        )}
      </Link>

      {/* Full-width dropdown panel */}
      {visible && (
        <div
          ref={dropdownRef}
          id={`mega-dropdown-${entry.title}`}
          className={`fixed left-0 right-0 z-50 ${closing ? "animate-mega-exit" : "animate-mega-enter"}`}
          style={{ top: "var(--header-bottom, 105px)" }}
          onMouseEnter={handleDropdownEnter}
          onMouseLeave={handleDropdownLeave}
        >
          {/* Invisible bridge zone — connects trigger to dropdown panel */}
          <div className="h-3 w-full" />

          {/* White background panel */}
          <div className="bg-white border-b border-[#EAEAEA]">
            <div className="max-w-[1650px] mx-auto px-8 lg:px-12 py-8">
              <div className="flex items-stretch justify-center gap-8 lg:gap-10">
                {/* ── LEFT SIDE: Text columns + View All ─────────────── */}
                <div className="flex flex-col justify-between">
                  {/* Top: link groups */}
                  <div className="flex gap-0">
                    {entry.groups.map((group, gi) => (
                      <div key={group.heading} className="flex">
                        {/* Divider between columns */}
                        {gi > 0 && (
                          <div className="w-px bg-[#F0F0F0] self-stretch mx-10 lg:mx-12" />
                        )}
                        <div className="min-w-[150px]">
                          {/* Pill label */}
                          <span className="inline-block bg-black rounded-full px-4 py-1.5 text-[12px] uppercase tracking-[0.08em] font-medium text-white mb-4">
                            {group.heading}
                          </span>
                          {/* Links */}
                          <ul className="space-y-2.5">
                            {group.items.map((item) => (
                              <li key={item.href}>
                                <Link
                                  href={item.href}
                                  className="text-base font-normal text-[#111] hover:opacity-50 hover:translate-x-0.5 transition-all duration-200 inline-block"
                                  onClick={closeAndReset}
                                >
                                  {item.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Bottom: View All — pinned to bottom, aligned with first column */}
                  <div className="border-t border-[#F0F0F0] mt-auto pt-4">
                    <Link
                      href={entry.href}
                      className="group/view inline-flex items-center gap-2 text-sm font-medium text-[#111] hover:opacity-60 transition-opacity"
                      onClick={closeAndReset}
                    >
                      View All {entry.title}
                      <svg
                        className="w-3.5 h-3.5 transition-transform duration-200 group-hover/view:translate-x-0.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </Link>
                  </div>
                </div>

                {/* ── RIGHT SIDE: Image cards ──────────────────────────── */}
                <div className="hidden lg:flex gap-4 shrink-0">
                  {entry.promos.map((promo) => (
                    <Link
                      key={promo.title}
                      href={promo.href}
                      className="group/card relative block w-[240px] rounded-3xl overflow-hidden"
                      onClick={closeAndReset}
                    >
                      <div className="relative aspect-square bg-[#F4F4F4]">
                        <Image
                          src={promo.imageSrc}
                          alt={promo.title}
                          fill
                          className="object-cover transition-transform duration-300 ease-out group-hover/card:scale-[1.02]"
                          sizes="240px"
                        />
                        {/* Gradient overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />
                        {/* Text overlay */}
                        <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between">
                          <div>
                            <h4 className="text-white text-xl font-semibold leading-tight">
                              {promo.title}
                            </h4>
                            <p className="text-white/70 text-xs mt-1">
                              {promo.subtitle}
                            </p>
                          </div>
                          <svg
                            className="w-5 h-5 text-white/70 shrink-0 ml-3 transition-transform duration-200 group-hover/card:translate-x-0.5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={1.5}
                              d="M9 5l7 7-7 7"
                            />
                          </svg>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Semi-transparent backdrop */}
          <div
            className="fixed inset-0 bg-black/5 -z-10"
            onClick={close}
          />
        </div>
      )}
    </div>
  );
}

// ── Mobile Mega Menu Item (accordion) ────────────────────────────────────────

function MobileMegaMenuItem({
  entry,
  isExpanded,
  onToggle,
  onNavigate,
}: {
  entry: NavEntry;
  isExpanded: boolean;
  onToggle: () => void;
  onNavigate: () => void;
}) {
  return (
    <div className="border-b border-zinc-100 last:border-b-0">
      {/* Accordion header */}
      <button
        onClick={onToggle}
        aria-expanded={isExpanded}
        className="flex items-center justify-between w-full py-3 text-sm font-medium text-text-primary"
      >
        {entry.title}
        <svg
          className={`w-4 h-4 text-text-secondary transition-transform duration-200 ${
            isExpanded ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {/* Expanded content */}
      <div
        className={`overflow-hidden transition-all duration-200 ${
          isExpanded ? "max-h-[700px] pb-4" : "max-h-0"
        }`}
      >
        {/* Link groups */}
        <div className="space-y-4 pl-2">
          {entry.groups.map((group) => (
            <div key={group.heading}>
              <span className="inline-block bg-black rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.08em] font-medium text-white mb-2">
                {group.heading}
              </span>
              <ul className="space-y-1.5">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-text-secondary hover:text-text-primary transition-colors"
                      onClick={onNavigate}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Promo tiles — overlay style on mobile */}
        <div className="grid grid-cols-2 gap-3 mt-4 pl-2">
          {entry.promos.map((promo) => (
            <Link
              key={promo.title}
              href={promo.href}
              className="group/tile relative block rounded-2xl overflow-hidden"
              onClick={onNavigate}
            >
              <div className="relative aspect-square bg-[#F4F4F4]">
                <Image
                  src={promo.imageSrc}
                  alt={promo.title}
                  fill
                  className="object-cover"
                  sizes="45vw"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />
                {/* Text */}
                <div className="absolute inset-x-0 bottom-0 p-3 flex items-end justify-between">
                  <div>
                    <p className="text-white text-xs font-semibold">
                      {promo.title}
                    </p>
                    <p className="text-white/70 text-[10px] leading-snug mt-0.5">
                      {promo.subtitle}
                    </p>
                  </div>
                  <svg
                    className="w-3.5 h-3.5 text-white/70 shrink-0 ml-1.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View all link */}
        <div className="mt-3 pl-2">
          <Link
            href={entry.href}
            className="text-xs font-medium text-text-primary hover:text-text-secondary transition-colors inline-flex items-center gap-1"
            onClick={onNavigate}
          >
            View all {entry.title}
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
