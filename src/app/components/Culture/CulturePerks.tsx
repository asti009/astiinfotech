const perks = [
  {
    title: "Flexible Work",
    description: "Hybrid work model with flexibility to work from home or office based on your preference.",
  },
  {
    title: "Learning Budget",
    description: "Annual budget for courses, certifications, conferences, and books to fuel your growth.",
  },
  {
    title: "Health Insurance",
    description: "Comprehensive health coverage for you and your family, because health comes first.",
  },
  {
    title: "Paid Time Off",
    description: "Generous vacation days, sick leave, and personal days to recharge and refresh.",
  },
  {
    title: "Team Events",
    description: "Regular team outings, celebrations, and company-wide events to build connections.",
  },
  {
    title: "Modern Equipment",
    description: "Latest tools, software, and hardware to help you do your best work.",
  },
  {
    title: "Career Growth",
    description: "Clear growth paths, mentorship programs, and opportunities to take on new challenges.",
  },
  {
    title: "Wellness Programs",
    description: "Mental health support, fitness allowances, and wellness initiatives for holistic well-being.",
  },
];

const CulturePerks = () => {
  return (
    <section className="bg-gray-50 py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 lg:mb-16">
          <h2 className="text-sm font-medium text-gray-500 tracking-wider uppercase mb-4">
            PERKS & BENEFITS
          </h2>
          <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 max-w-3xl">
            We take care of our team so they can focus on doing amazing work.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {perks.map((perk, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl border border-gray-100"
            >
              <h3 className="text-base font-semibold text-gray-900 mb-2">
                {perk.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {perk.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CulturePerks;
