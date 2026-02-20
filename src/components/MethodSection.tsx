import Link from "next/link";

export default function MethodSection() {
  return (
    <section className="py-20 md:py-28 lg:py-32 bg-bg-primary">
      <div className="max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left — Text content */}
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-widest text-text-secondary mb-5">
              Our Approach
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.1] mb-6">
              Turning advanced science into{" "}
              <span className="text-zinc-400">daily protocol</span>
            </h2>
            <p className="text-base md:text-lg text-text-secondary leading-relaxed mb-10">
              Technologies once reserved for elite institutions, now engineered
              into accessible, standardised wellness systems for everyday use.
            </p>
            <Link
              href="/about"
              className="inline-block bg-bg-dark text-text-light px-10 py-4 rounded-full text-sm font-medium hover:bg-accent-hover hover:scale-[1.02] transition-all duration-200"
            >
              Explore the Method
            </Link>
          </div>

          {/* Right — Image / video placeholder */}
          <div className="relative">
            <div className="relative aspect-[4/3] bg-zinc-100 rounded-2xl overflow-hidden shadow-sm">
              {/* Gradient placeholder simulating a premium clinical image */}
              <div className="absolute inset-0 bg-gradient-to-br from-zinc-200 via-zinc-100 to-stone-200" />

              {/* Subtle grid pattern overlay for depth */}
              <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                }}
              />

              {/* Play button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white hover:scale-105 transition-all duration-200 cursor-pointer group">
                  <svg
                    className="w-6 h-6 md:w-7 md:h-7 text-zinc-900 ml-1 group-hover:scale-105 transition-transform"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>

              {/* Bottom text label */}
              <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
                  <span className="text-[11px] uppercase tracking-widest text-zinc-500 font-medium">
                    The Peak Human Lab Method
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
