"use client";

const pillars = [
  {
    title: "Innovation",
    description:
      "We adopt cutting-edge technologies fast, challenge conventions, and push boundaries.",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
  },
  {
    title: "Customer Obsession",
    description:
      "We place our customers at the heart of every decision, deeply understanding their needs to deliver solutions that exceed expectations.",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    title: "Frugality",
    description:
      "We maximize value in every opportunity through smart decisions for the best outcomes.",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

const AboutPillars = () => {
  return (
    <section className="bg-[#f8f8f8] py-16 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 lg:mb-16">
          <span className="text-sm font-medium text-gray-500 tracking-widest uppercase block mb-6">
            CORE PILLARS
          </span>
          <p className="text-xl sm:text-2xl lg:text-[26px] text-gray-700 leading-relaxed max-w-4xl">
            At Asti Infotech, our core pillars—Innovation, Customer Obsession, and Frugality—define the way we build, collaborate, and deliver impact. These pillars are deeply rooted in what we build and the solutions we create for now and the future.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {pillars.map((pillar, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 lg:p-10 border border-gray-100 hover:shadow-xl hover:border-gray-200 transition-all duration-300 group"
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-full bg-gray-100 group-hover:bg-gray-900 flex items-center justify-center text-gray-700 group-hover:text-white mb-6 transition-all duration-300">
                {pillar.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4">
                {pillar.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutPillars;
