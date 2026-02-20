const steps = [
  {
    number: "01",
    title: "The Discovery",
    description:
      "We search the globe through our network of health professionals, biohackers, and wellness communities to discover the most innovative products.",
  },
  {
    number: "02",
    title: "Expert Validation",
    description:
      "Every product is reviewed by our panel of specialists including nutritionists, doctors, and wellness practitioners for safety and efficacy.",
  },
  {
    number: "03",
    title: "Community Testing",
    description:
      "Our dedicated community of testers put products through real-world trials, ensuring they deliver on their promises before they reach you.",
  },
];

export default function CurationProcess() {
  return (
    <section className="py-16 md:py-20 bg-bg-secondary">
      <div className="max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="text-center mb-14">
          <p className="text-xs uppercase tracking-widest text-text-secondary mb-3">
            Our Promise
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
            The Curation Process
          </h2>
          <p className="text-text-secondary mt-4 max-w-2xl mx-auto">
            Every product on Peak Human Lab goes through our rigorous
            three-stage validation process.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-bg-primary rounded-2xl p-8 text-center"
            >
              <div className="w-12 h-12 rounded-full bg-bg-dark text-text-light flex items-center justify-center text-sm font-semibold mx-auto mb-6">
                {step.number}
              </div>
              <h3 className="text-lg font-semibold mb-3">{step.title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
