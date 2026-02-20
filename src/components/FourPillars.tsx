import Link from "next/link";

const pillars = [
  {
    title: "Performance",
    description: "Push your limits further",
    href: "/collections/performance",
    gradient: "from-zinc-700 to-zinc-900",
    emoji: "",
  },
  {
    title: "Recovery",
    description: "Restore, rebuild, repeat",
    href: "/collections/recovery",
    gradient: "from-zinc-600 to-zinc-800",
    emoji: "",
  },
  {
    title: "Sleep",
    description: "Rest & recharge deeply",
    href: "/collections/sleep",
    gradient: "from-zinc-700 to-zinc-950",
    emoji: "",
  },
  {
    title: "Longevity",
    description: "Invest in your future self",
    href: "/collections/longevity",
    gradient: "from-zinc-600 to-zinc-900",
    emoji: "",
  },
];

export default function FourPillars() {
  return (
    <section id="pillars" className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 xl:px-10">
      <div className="max-w-[1650px] mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-widest text-text-secondary mb-3">
            The Four Pillars
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
            Every input matters. Every variable compounds.
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {pillars.map((pillar) => (
            <Link
              key={pillar.title}
              href={pillar.href}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-b ${pillar.gradient}`}
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-300" />
              <div className="relative h-full flex flex-col items-center justify-end p-6 text-white">
                <h3 className="text-2xl md:text-3xl font-semibold mb-1">
                  {pillar.title}
                </h3>
                <p className="text-sm text-white/70">{pillar.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
