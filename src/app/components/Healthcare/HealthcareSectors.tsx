"use client";

const sectors = [
  {
    number: "01",
    title: "Providers & Health Systems",
    description: "Hospitals, clinics, and health systems streamlining clinical workflows and patient care.",
  },
  {
    number: "02",
    title: "Digital Health & Healthtech",
    description: "Startups and scale-ups building connected care, telehealth, and wellness platforms.",
  },
  {
    number: "03",
    title: "Payers & Insurance",
    description: "Health insurers modernizing claims, eligibility, and member engagement systems.",
  },
  {
    number: "04",
    title: "Life Sciences & Pharma",
    description: "Pharmaceutical and biotech companies supporting clinical trials and drug development.",
  },
];

const HealthcareSectors = () => {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 max-w-3xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Sectors Our Healthcare Engineering Services Support
          </h2>
          <p className="text-lg text-gray-600">
            Our healthcare engineering services help organizations across care delivery, insurance, and diagnostics connect systems, simplify operations, and introduce AI-assisted workflows where they add value.
          </p>
        </div>

        {/* Sectors Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sectors.map((sector, index) => (
            <div
              key={index}
              className="group relative bg-gray-50 rounded-2xl p-6 lg:p-8 hover:bg-white hover:shadow-xl border border-transparent hover:border-gray-100 transition-all duration-300"
            >
              {/* Number */}
              <div className="text-6xl font-bold text-gray-100 group-hover:text-primary/10 transition-colors mb-4">
                {sector.number}
              </div>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {sector.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {sector.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HealthcareSectors;
