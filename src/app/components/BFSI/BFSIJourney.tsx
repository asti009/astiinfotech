"use client";

const journeyMilestones = [
  { year: "2019", title: "BFSI Practice Launch", description: "Started dedicated banking and fintech engineering services" },
  { year: "2020", title: "Payment Solutions", description: "Built first high-volume payment orchestration platform" },
  { year: "2021", title: "KYC Automation", description: "Launched automated KYC with 13+ provider integrations" },
  { year: "2022", title: "Security Excellence", description: "Achieved ISO 27001 and SOC 2 compliance" },
  { year: "2023", title: "AI Integration", description: "Deployed AI-powered fraud detection and customer insights" },
  { year: "2024", title: "50M+ Transactions", description: "Supporting 50M+ daily transactions across BFSI platforms" },
  { year: "2025", title: "GenAI for BFSI", description: "Launching generative AI solutions for financial workflows" },
  { year: "2026", title: "Global Expansion", description: "Expanding BFSI services to international markets" },
];

const BFSIJourney = () => {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 max-w-3xl">
          <div className="mb-6">
            <span className="m-0 inline-flex items-center gap-2.5 rounded-[2px] border border-gray-200 bg-gray-50 px-3 py-1.5 text-[13px] font-medium text-gray-600">
              Journey
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Our BFSI Product Engineering Journey
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-0 lg:left-1/2 top-0 bottom-0 w-px bg-gray-200 transform lg:-translate-x-1/2" />

          {/* Milestones */}
          <div className="space-y-8 lg:space-y-12">
            {journeyMilestones.map((milestone, index) => (
              <div
                key={index}
                className={`relative flex flex-col lg:flex-row ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                } items-start lg:items-center`}
              >
                {/* Year Badge - Center */}
                <div className="absolute left-0 lg:left-1/2 transform lg:-translate-x-1/2 -translate-y-1 lg:translate-y-0">
                  <div className="w-16 h-8 rounded-full bg-primary text-white text-sm font-bold flex items-center justify-center shadow-lg">
                    {milestone.year}
                  </div>
                </div>

                {/* Content */}
                <div
                  className={`ml-20 lg:ml-0 lg:w-1/2 ${
                    index % 2 === 0 ? "lg:pr-16 lg:text-right" : "lg:pl-16"
                  }`}
                >
                  <div className="bg-gray-50 rounded-xl p-5 border border-gray-100 hover:border-primary/20 hover:shadow-md transition-all">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      {milestone.title}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {milestone.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BFSIJourney;
