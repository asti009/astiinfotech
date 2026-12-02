"use client";

const outcomes = [
  {
    number: "01",
    title: "AI-Assisted Clinical Workflows",
    description: "Turn documentation and information retrieval into reviewed, AI-assisted workflows.",
    result: "35% improvement in doctors' treatment-planning efficiency.",
    resultLabel: "Published result",
  },
  {
    number: "02",
    title: "Healthcare Platform Modernization",
    description: "Simplify legacy workflows, interfaces, and backend dependencies to reduce friction in daily use.",
    result: "40% reduction in doctor onboarding completion time.",
    resultLabel: "Published result",
  },
  {
    number: "03",
    title: "Interoperability and Data Access",
    description: "Connect authorized clinical data with validation, permissions, and traceable exchange.",
    result: "More usable data within the workflows that need it.",
    resultLabel: "Engineering outcome",
  },
  {
    number: "04",
    title: "Connected Monitoring and Care Coordination",
    description: "Bring device readings and role-specific views into shared monitoring journeys.",
    result: "Three connected mobile applications for nurses, children, and parents in a diabetes-care platform.",
    resultLabel: "Delivered scope",
  },
  {
    number: "05",
    title: "Medical Device and Companion Software",
    description: "Engineer device connections, visualization, and companion experiences around the intended workflow.",
    result: "Two IoT-connected applications for clinical device use and sports hydration monitoring.",
    resultLabel: "Delivered scope",
  },
  {
    number: "06",
    title: "Healthcare Website Performance",
    description: "Modernize frontend delivery and reduce unnecessary network calls.",
    result: "0.7-second website loading time and a performance score of 100.",
    resultLabel: "Published result",
  },
];

const HealthcareOutcomes = () => {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 max-w-3xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-2 h-2 rounded-full bg-primary" />
            <span className="text-sm font-medium text-gray-500 tracking-wider uppercase">
              Outcomes
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Where Healthcare Teams Need the Most Engineering Support
          </h2>
          <p className="text-lg text-gray-600">
            Our healthcare product engineering services address high-impact work across clinical workflows, interoperability, onboarding, connected devices, and production performance.
          </p>
        </div>

        {/* Outcomes Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {outcomes.map((outcome, index) => (
            <div
              key={index}
              className="group relative bg-gray-50 rounded-2xl p-6 lg:p-8 hover:bg-white hover:shadow-xl border border-transparent hover:border-gray-100 transition-all duration-300"
            >
              {/* Number Badge */}
              <div className="absolute top-6 right-6 text-5xl font-bold text-gray-100 group-hover:text-primary/10 transition-colors">
                {outcome.number}
              </div>

              <div className="relative">
                <h3 className="text-xl font-semibold text-gray-900 mb-3 pr-12">
                  {outcome.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-5">
                  {outcome.description}
                </p>
                
                {/* Result */}
                <div className="pt-5 border-t border-gray-200">
                  <span className="inline-block text-xs font-semibold text-primary uppercase tracking-wider mb-2">
                    {outcome.resultLabel}
                  </span>
                  <p className="text-sm font-medium text-gray-900">
                    {outcome.result}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HealthcareOutcomes;
