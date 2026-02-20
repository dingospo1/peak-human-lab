"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import Image from "next/image";

const DEMO_IMAGES = [
  "/products/demo/demo-1.svg",
  "/products/demo/demo-2.svg",
  "/products/demo/demo-3.svg",
  "/products/demo/demo-4.svg",
];

interface ProductGalleryProps {
  images: string[];
  title: string;
  badge?: string | null;
}

export default function ProductGallery({
  images,
  title,
  badge,
}: ProductGalleryProps) {
  // Build gallery images: use product images, pad with demos if only 1
  const galleryImages =
    images.length > 1
      ? images
      : [...images, ...DEMO_IMAGES.filter((d) => !images.includes(d))];

  const [activeIndex, setActiveIndex] = useState(0);
  const galleryRef = useRef<HTMLDivElement>(null);

  const count = galleryImages.length;

  const goTo = useCallback(
    (idx: number) => {
      setActiveIndex(((idx % count) + count) % count);
    },
    [count]
  );

  const prev = useCallback(() => goTo(activeIndex - 1), [goTo, activeIndex]);
  const next = useCallback(() => goTo(activeIndex + 1), [goTo, activeIndex]);

  // Keyboard navigation when gallery is focused
  useEffect(() => {
    const el = galleryRef.current;
    if (!el) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        prev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        next();
      }
    };
    el.addEventListener("keydown", handler);
    return () => el.removeEventListener("keydown", handler);
  }, [prev, next]);

  return (
    <div ref={galleryRef} tabIndex={0} className="outline-none">
      {/* Main image */}
      <div className="relative aspect-square bg-zinc-100 rounded-2xl overflow-hidden mb-3">
        <Image
          src={galleryImages[activeIndex]}
          alt={`${title} — image ${activeIndex + 1}`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
          priority={activeIndex === 0}
        />

        {/* Badge */}
        {badge && (
          <span className="absolute top-4 left-4 bg-bg-dark text-text-light text-xs font-medium uppercase tracking-wider px-3 py-1.5 rounded-full">
            {badge}
          </span>
        )}

        {/* Arrows — only show if multiple images */}
        {count > 1 && (
          <>
            <button
              onClick={prev}
              aria-label="Previous image"
              className="absolute left-1 top-1/2 -translate-y-1/2 p-4 text-zinc-900 hover:text-zinc-600 transition-opacity focus-visible:outline focus-visible:outline-2 focus-visible:outline-zinc-300 focus-visible:outline-offset-2"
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
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button
              onClick={next}
              aria-label="Next image"
              className="absolute right-1 top-1/2 -translate-y-1/2 p-4 text-zinc-900 hover:text-zinc-600 transition-opacity focus-visible:outline focus-visible:outline-2 focus-visible:outline-zinc-300 focus-visible:outline-offset-2"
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
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </>
        )}

        {/* Dot indicators for mobile */}
        {count > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 md:hidden">
            {galleryImages.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Go to image ${i + 1}`}
                className={`w-1.5 h-1.5 rounded-full transition-colors ${
                  i === activeIndex ? "bg-zinc-900" : "bg-zinc-900/30"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Thumbnails — horizontal scrollable strip */}
      {count > 1 && (
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
          {galleryImages.map((img, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`View image ${i + 1}`}
              className={`relative shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden border transition-colors bg-zinc-100 ${
                i === activeIndex
                  ? "border-zinc-300 ring-1 ring-zinc-200"
                  : "border-zinc-200 hover:border-zinc-300"
              }`}
            >
              <Image
                src={img}
                alt={`${title} thumbnail ${i + 1}`}
                fill
                className="object-cover"
                sizes="80px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
