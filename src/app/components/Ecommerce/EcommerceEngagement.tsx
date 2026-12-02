"use client";

const engagementModels = [
  {
    number: "01",
    total: "03",
    title: "E-Commerce Audit",
    description: "A comprehensive review of your current e-commerce platform, conversion funnels, and optimization opportunities.",
    features: [
      "Platform and UX audit",
      "Conversion analysis",
      "Performance benchmarking",
      "Optimization roadmap",
    ],
    bestFor: "Businesses looking to improve existing store performance.",
  },
  {
    number: "02",
    total: "03",
    title: "Build / Launch Sprint",
    description: "A time-boxed engagement to build new features, integrations, or launch a new e-commerce platform.",
    features: [
      "Defined scope and timeline",
      "Full-stack development",
      "Payment and logistics integration",
      "Launch and optimization",
    ],
    bestFor: "Teams with clear requirements and launch deadlines.",
  },
  {
    number: "03",
    total: "03",
    title: "Dedicated E-Commerce Team",
    description: "A long-term partnership for continuous development, optimization, and growth across your e-commerce operations.",
    features: [
      "Dedicated developers",
      "Continuous optimization",
      "A/B testing program",
      "24/7 support",
    ],
    bestFor: "Growing brands requiring ongoing development and optimization.",
  },
];

const EcommerceEngagement = () => {
  return (
    <section className="bg-gray-900 py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-3xl">
          <div className="mb-6">
            <span className="m-0 inline-flex items-center gap-2.5 rounded-[2px] border border-gray-700 bg-gray-800 px-3 py-1.5 text-[13px] font-medium text-gray-300">
              Engagement
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Engagement Models for E-Commerce Teams
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          {engagementModels.map((model, index) => (
            <div
              key={index}
              className="group bg-gray-800 rounded-2xl p-6 lg:p-8 hover:bg-gray-800/80 border border-gray-700 hover:border-primary/30 transition-all duration-300"
            >
              <div className="text-sm text-gray-500 mb-4">
                {model.number} / {model.total}
              </div>

              <h3 className="text-2xl font-bold text-white mb-3">
                {model.title}
              </h3>

              <p className="text-gray-400 mb-6 leading-relaxed">
                {model.description}
              </p>

              <ul className="space-y-3 mb-6">
                {model.features.map((feature, featureIndex) => (
                  <li
                    key={featureIndex}
                    className="flex items-start gap-3 text-gray-300"
                  >
                    <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-6 border-t border-gray-700">
                <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                  Best for
                </span>
                <p className="text-sm text-gray-400 mt-2">
                  {model.bestFor}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EcommerceEngagement;
