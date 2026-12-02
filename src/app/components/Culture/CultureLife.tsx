const lifeItems = [
  {
    title: "Innovation Labs",
    description: "Dedicated spaces where our teams experiment with cutting-edge technologies and build proof-of-concepts.",
    image: null,
  },
  {
    title: "Learning Sessions",
    description: "Weekly knowledge-sharing sessions where team members present on new technologies, best practices, and industry trends.",
    image: null,
  },
  {
    title: "Team Building",
    description: "Regular team outings, hackathons, and social events that strengthen bonds and foster collaboration.",
    image: null,
  },
  {
    title: "Wellness First",
    description: "We prioritize mental and physical health with flexible work arrangements, wellness programs, and supportive policies.",
    image: null,
  },
];

const CultureLife = () => {
  return (
    <section className="bg-gray-50 py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 lg:mb-16">
          <h2 className="text-sm font-medium text-gray-500 tracking-wider uppercase mb-4">
            LIFE AT ASTI
          </h2>
          <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 max-w-3xl">
            Where passion meets purpose, and innovation thrives every day.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {lifeItems.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow duration-300"
            >
              {/* Image Placeholder */}
              <div className="aspect-[16/9] bg-gray-100 relative">
                <div className="absolute inset-0 flex items-center justify-center text-gray-300">
                  <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 lg:p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CultureLife;
