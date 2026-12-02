"use client";

const awards = [
  {
    title: "Healthcare Innovation Award",
    organization: "Healthcare Technology Forum",
    year: "2024",
  },
  {
    title: "Best Digital Health Solution",
    organization: "Digital Health Summit",
    year: "2024",
  },
  {
    title: "Top Healthcare IT Provider",
    organization: "Healthcare IT News",
    year: "2023",
  },
  {
    title: "AI in Healthcare Excellence",
    organization: "AI Healthcare Awards",
    year: "2023",
  },
  {
    title: "Best Patient Engagement Platform",
    organization: "Patient Experience Awards",
    year: "2023",
  },
  {
    title: "Healthcare Security Leader",
    organization: "HIMSS",
    year: "2022",
  },
];

const HealthcareRecognition = () => {
  return (
    <section className="bg-gray-50 py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-2 h-2 rounded-full bg-primary" />
              <span className="text-sm font-medium text-gray-500 tracking-wider uppercase">
                Recognition
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Awards & Industry Recognition
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-5xl font-bold text-primary">17</span>
            <span className="text-gray-600">industry<br />recognitions</span>
          </div>
        </div>

        {/* Awards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {awards.map((award, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-5 border border-gray-100 hover:border-primary/20 hover:shadow-md transition-all"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">
                    {award.title}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {award.organization}
                  </p>
                </div>
                <span className="text-sm font-medium text-primary bg-primary/10 px-2 py-1 rounded">
                  {award.year}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HealthcareRecognition;
