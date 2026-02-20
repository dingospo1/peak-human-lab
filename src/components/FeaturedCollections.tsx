import Link from "next/link";

const featured = [
  {
    title: "Performance",
    description: "Push your limits further",
    href: "/collections/performance",
    gradient: "from-zinc-700 to-zinc-900",
  },
  {
    title: "Recovery",
    description: "Restore, rebuild, repeat",
    href: "/collections/recovery",
    gradient: "from-zinc-600 to-zinc-800",
  },
  {
    title: "Longevity",
    description: "Invest in your future self",
    href: "/collections/longevity",
    gradient: "from-zinc-700 to-zinc-950",
  },
];

export default function FeaturedCollections() {
  return (
    <section className="py-16 md:py-20">
      <div className="max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-widest text-text-secondary mb-3">
            Curated For You
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
            Shop by Collection
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {featured.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group relative h-64 rounded-2xl overflow-hidden"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${item.gradient}`}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
              <div className="relative h-full flex flex-col justify-end p-6 text-white">
                <h3 className="text-xl font-semibold mb-1">{item.title}</h3>
                <p className="text-sm text-white/70">{item.description}</p>
                <span className="mt-3 text-xs font-medium uppercase tracking-wider opacity-70 group-hover:opacity-100 transition-opacity">
                  Shop Now &rarr;
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
