import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative bg-bg-dark flex items-center justify-center overflow-hidden min-h-[80vh] md:min-h-[90vh] lg:min-h-[95vh]">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />

      {/* Background image placeholder - using gradient as video stand-in */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/40 via-stone-800/60 to-amber-900/30" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-[900px] mx-auto py-20 md:py-24">
        <h1 className="text-5xl md:text-7xl lg:text-[clamp(48px,6vw,88px)] font-semibold text-white mb-6 tracking-tight leading-[1.05]">
          Answers, not guesswork
        </h1>
        <p className="text-lg md:text-xl text-white/80 mb-10 max-w-xl mx-auto leading-relaxed">
          Our mission is to empower wellbeing — whatever that looks like for
          you.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/collections/bestsellers"
            className="bg-white text-bg-dark px-10 py-4 rounded-full text-sm font-medium hover:bg-white/90 hover:scale-[1.02] transition-all duration-200"
          >
            Shop Bestsellers
          </Link>
          <Link
            href="#pillars"
            className="border border-white/30 text-white px-10 py-4 rounded-full text-sm font-medium hover:bg-white/10 hover:border-white/50 transition-all duration-200"
          >
            Explore The Four Pillars
          </Link>
        </div>
      </div>

      {/* Bottom rounded edge */}
      <div className="absolute bottom-0 left-0 right-0 h-8 bg-bg-primary rounded-t-3xl" />
    </section>
  );
}
