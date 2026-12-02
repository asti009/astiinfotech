"use client";

import Link from "next/link";
import Image from "next/image";

const insights = [
  {
    title: "AI in Banking: Building Responsible Financial Workflows",
    description: "Practical guidance for implementing AI-assisted banking workflows with appropriate oversight and human review.",
    image: "/images/blog/blog_1.webp",
    category: "AI & Banking",
    readTime: "8 min read",
    href: "/blog/ai-banking-workflows",
  },
  {
    title: "Payment Orchestration: Beyond Basic Gateway Integration",
    description: "Deep dive into multi-gateway orchestration patterns for high-volume payment systems.",
    image: "/images/blog/blog_2.webp",
    category: "Payments",
    readTime: "6 min read",
    href: "/blog/payment-orchestration",
  },
  {
    title: "KYC Automation: Reducing Onboarding Time from Days to Minutes",
    description: "How automated KYC workflows with 13+ provider integrations transform customer onboarding.",
    image: "/images/blog/blog_3.webp",
    category: "Compliance",
    readTime: "10 min read",
    href: "/blog/kyc-automation",
  },
];

const BFSIInsights = () => {
  return (
    <section className="bg-gray-50 py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <div className="mb-6">
              <span className="m-0 inline-flex items-center gap-2.5 rounded-[2px] border border-gray-200 bg-white px-3 py-1.5 text-[13px] font-medium text-gray-600">
                Insights
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Insights on AI-Powered BFSI Product Engineering
            </h2>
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
              className="group bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300"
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

export default BFSIInsights;
