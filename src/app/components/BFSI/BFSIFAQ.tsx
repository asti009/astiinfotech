"use client";

import { useState } from "react";

const faqs = [
  {
    question: "What BFSI domains do you support?",
    answer: "We support banks, NBFCs, insurers, payment platforms, neobanks, fintech startups, and investment advisory platforms. Our experience spans core banking modernization, payment orchestration, KYC/AML automation, mobile banking, insurance claims, and AI-powered financial workflows.",
  },
  {
    question: "How do you handle regulatory compliance?",
    answer: "We incorporate compliance planning from discovery onward. This includes RBI, FinCEN, BaFin, PCI DSS, GDPR, and other applicable regulations. We build audit logging, access controls, encryption, and documented procedures into the architecture rather than adding them before release.",
  },
  {
    question: "Can you integrate with legacy core banking systems?",
    answer: "Yes. We use phased Strangler Fig modernization to replace legacy components incrementally. This approach maintains compatibility with existing systems while gradually introducing modern capabilities, with fallback safety, rollback capability, and zero-downtime releases.",
  },
  {
    question: "What is your approach to AI in financial services?",
    answer: "We implement AI with production guardrails—connecting models to approved data sources and bounded workflows with evaluations, escalation paths, and human oversight for high-stakes financial decisions. This ensures AI assists rather than replaces human judgment.",
  },
  {
    question: "How do you ensure payment system reliability?",
    answer: "We build multi-gateway orchestration with cost-aware routing, retry logic, fraud scoring, fallback paths, and transaction visibility. Our payment platforms support 50M+ daily transactions with sub-2-second latency and 99.9% uptime.",
  },
  {
    question: "What engagement model is right for my organization?",
    answer: "It depends on your situation. Teams validating investment benefit from an Audit/Assessment. Those with clear milestones fit the Build Sprint model. Organizations evolving products across multiple releases need a Dedicated Engineering Team. We can help you determine the best fit.",
  },
];

const BFSIFAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 max-w-3xl">
          <div className="mb-6">
            <span className="m-0 inline-flex items-center gap-2.5 rounded-[2px] border border-gray-200 bg-gray-50 px-3 py-1.5 text-[13px] font-medium text-gray-600">
              FAQ
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Frequently Asked Questions About Our AI-powered BFSI Product Engineering Solutions
          </h2>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl border border-gray-100 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-100 transition-colors"
              >
                <span className="font-semibold text-gray-900 pr-4">
                  {faq.question}
                </span>
                <svg
                  className={`w-5 h-5 text-gray-500 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-96" : "max-h-0"
                }`}
              >
                <p className="px-6 pb-6 text-gray-600 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BFSIFAQ;
