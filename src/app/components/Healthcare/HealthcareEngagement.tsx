"use client";

import Link from "next/link";

const engagementModels = [
  {
    number: "01",
    total: "03",
    title: "Audit / Assessment",
    description: "A fixed-scope review of architecture, healthcare workflows, data exchange, security, and delivery risks.",
    features: [
      "Architecture and workflow review",
      "Integration and security gaps",
      "Opportunity and risk priorities",
      "Delivery roadmap",
    ],
    bestFor: "Teams validating investment or assessing an existing platform.",
  },
  {
    number: "02",
    total: "03",
    title: "Build / Modernization Sprint",
    description: "A time-boxed engagement to deliver a defined platform, integration, AI, or modernization milestone.",
    features: [
      "Defined scope and backlog",
      "Cross-functional delivery pod",
      "Integration and release validation",
      "Agreed success measures",
    ],
    bestFor: "Teams with a clear problem and target milestone.",
  },
  {
    number: "03",
    total: "03",
    title: "Dedicated Engineering Team",
    description: "A long-term team working alongside yours across architecture, applications, data, AI, QA, and DevOps.",
    features: [
      "Cross-functional specialists",
      "Roadmap alignment",
      "Post-launch support",
      "Ongoing reliability improvements",
    ],
    bestFor: "Teams evolving connected healthcare products across multiple releases.",
  },
];

const HealthcareEngagement = () => {
  return (
    <section className="bg-gray-900 py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 max-w-3xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-2 h-2 rounded-full bg-primary" />
            <span className="text-sm font-medium text-gray-400 tracking-wider uppercase">
              Engagement
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Engagement Models for Your Product Roadmap
          </h2>
          <p className="text-lg text-gray-400">
            Start with an assessment, deliver a focused engineering milestone, or extend your team for a continuing roadmap that includes product engineering services in healthcare.
          </p>
        </div>

        {/* Engagement Cards */}
        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          {engagementModels.map((model, index) => (
            <div
              key={index}
              className="group bg-gray-800 rounded-2xl p-6 lg:p-8 hover:bg-gray-800/80 border border-gray-700 hover:border-primary/30 transition-all duration-300"
            >
              {/* Number */}
              <div className="text-sm text-gray-500 mb-4">
                {model.number} / {model.total}
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-white mb-3">
                {model.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 mb-6 leading-relaxed">
                {model.description}
              </p>

              {/* Features */}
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

              {/* Best For */}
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

export default HealthcareEngagement;
