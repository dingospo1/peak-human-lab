"use client";

import Link from "next/link";
import Image from "next/image";

interface ImageTileCardProps {
  title: string;
  subtitle?: string;
  href: string;
  imageSrc: string;
  aspect?: "square" | "wide";
  sizes?: string;
}

export default function ImageTileCard({
  title,
  subtitle,
  href,
  imageSrc,
  aspect = "square",
  sizes = "(max-width: 640px) 50vw, 25vw",
}: ImageTileCardProps) {
  const aspectClass = aspect === "wide" ? "aspect-[4/3]" : "aspect-square";

  return (
    <Link
      href={href}
      className="group/tile relative block rounded-3xl overflow-hidden"
    >
      <div className={`relative ${aspectClass} bg-[#F4F4F4]`}>
        <Image
          src={imageSrc}
          alt={title}
          fill
          className="object-cover transition-transform duration-300 ease-out group-hover/tile:scale-[1.02]"
          sizes={sizes}
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />

        {/* Text overlay — bottom-left */}
        <div className="absolute inset-x-0 bottom-0 p-5 md:p-6 flex items-end justify-between">
          <div>
            <h3 className="text-white text-lg md:text-xl font-semibold leading-tight">
              {title}
            </h3>
            {subtitle && (
              <p className="text-white/70 text-xs md:text-sm mt-1 leading-snug">
                {subtitle}
              </p>
            )}
          </div>

          {/* Arrow icon — bottom-right */}
          <svg
            className="w-5 h-5 text-white/80 shrink-0 ml-3 transition-transform duration-200 group-hover/tile:translate-x-0.5"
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
  );
}
