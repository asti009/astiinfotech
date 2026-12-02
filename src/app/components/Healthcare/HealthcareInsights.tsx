"use client";

import Link from "next/link";
import Image from "next/image";

const insights = [
  {
    title: "AI in Healthcare: Building Responsible Clinical Workflows",
    description: "Practical guidance for implementing AI-assisted clinical workflows with appropriate oversight and human review.",
    image: "/images/blog/blog_1.webp",
    category: "AI & Healthcare",
    readTime: "8 min read",
    href: "/blog/ai-healthcare-workflows",
  },
  {
    title: "Healthcare Interoperability: Beyond the Basics",
    description: "Deep dive into HL7 FHIR implementation patterns for seamless clinical data exchange.",
    image: "/images/blog/blog_2.webp",
    category: "Interoperability",
    readTime: "6 min read",
    href: "/blog/healthcare-interoperability",
  },
  {
    title: "HIPAA Compliance in Modern Healthcare Apps",
    description: "Essential security and privacy considerations when building patient-facing healthcare applications.",
    image: "/images/blog/blog_3.webp",
    category: "Compliance",
    readTime: "10 min read",
    href: "/blog/hipaa-compliance-apps",
  },
];

const HealthcareInsights = () => {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-2 h-2 rounded-full bg-primary" />
              <span className="text-sm font-medium text-gray-500 tracking-wider uppercase">
                Insights
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Insights on Healthcare Technology and Product Engineering
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl">
              Practical guidance for leaders planning interoperability, AI adoption, connected care, and production-ready engineering in healthcare products.
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
          >
            View all insights
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        {/* Insights Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {insights.map((insight, index) => (
            <Link
              key={index}
              href={insight.href}
              className="group bg-gray-50 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={insight.image}
                  alt={insight.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Meta */}
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {insight.category}
                  </span>
                  <span className="text-xs text-gray-500">
                    {insight.readTime}
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-primary transition-colors line-clamp-2">
                  {insight.title}
                </h3>
                <p className="text-gray-600 leading-relaxed line-clamp-2">
                  {insight.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HealthcareInsights;
