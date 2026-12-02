"use client";

import { useState } from "react";

const faqs = [
  {
    question: "What healthcare domains do you support?",
    answer: "We support providers, payers, digital health companies, life sciences teams, and medical device manufacturers. Our experience spans clinical workflows, patient engagement, claims processing, telehealth, and connected care platforms.",
  },
  {
    question: "How do you handle HIPAA and healthcare compliance?",
    answer: "We incorporate security and compliance planning from discovery onward. This includes PHI handling protocols, access controls, audit logging, encryption, and documented procedures for HIPAA, HITECH, and other applicable regulations based on your market and use case.",
  },
  {
    question: "Can you integrate with existing EHR systems?",
    answer: "Yes. We design integration-led architectures that connect with major EHR platforms through HL7 FHIR and other healthcare messaging standards, with proper authentication, data validation, and exchange monitoring.",
  },
  {
    question: "What is your approach to AI in healthcare?",
    answer: "We implement AI with defined oversight—connecting models to approved information and bounded workflows with evaluations, escalation paths, and human responsibility for consequential decisions. This ensures AI assists rather than replaces clinical judgment.",
  },
  {
    question: "How do you measure project success?",
    answer: "We agree on success measures upfront covering workflow efficiency, onboarding time, performance metrics, integration reliability, and release quality. We use project evidence to track progress and report outcomes.",
  },
  {
    question: "What engagement model is right for my organization?",
    answer: "It depends on your situation. Teams validating investment benefit from an Audit/Assessment. Those with clear milestones fit the Build Sprint model. Organizations evolving products across multiple releases need a Dedicated Engineering Team. We can help you determine the best fit.",
  },
];

const HealthcareFAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-gray-50 py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 max-w-3xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-2 h-2 rounded-full bg-primary" />
            <span className="text-sm font-medium text-gray-500 tracking-wider uppercase">
              FAQ
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Frequently Asked Questions About Healthcare Engineering
          </h2>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl border border-gray-100 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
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

export default HealthcareFAQ;
