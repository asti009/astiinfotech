"use client";

const impactStats = [
  {
    label: "Concurrent Users Supported",
    value: "1M+",
  },
  {
    label: "Improvement in Doctor Efficiency",
    value: "35%",
  },
  {
    label: "Reduction in Onboarding Time",
    value: "40%",
  },
  {
    label: "Dedicated Healthcare Engineers",
    value: "20+",
  },
];

const HealthcareImpact = () => {
  return (
    <section className="bg-gray-50 py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-2 h-2 rounded-full bg-primary" />
            <span className="text-sm font-medium text-gray-500 tracking-wider uppercase">
              Impact
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Healthcare impact in numbers
          </h2>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {impactStats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 lg:p-8 border border-gray-100 hover:border-primary/20 hover:shadow-lg transition-all duration-300"
            >
              <div className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary mb-3">
                {stat.value}
              </div>
              <p className="text-gray-600 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Description */}
        <div className="mt-12 max-w-4xl">
          <p className="text-lg text-gray-600 leading-relaxed">
            Give care teams more time for patients with healthcare product engineering services that connect clinical systems, modernize platforms, and build AI-assisted workflows with defined safeguards and human review.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed mt-4">
            With 20+ years in product engineering and 6+ years in healthcare technology, Asti Infotech supports your applications and infrastructure from development through integration, release, and ongoing improvement.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HealthcareImpact;
