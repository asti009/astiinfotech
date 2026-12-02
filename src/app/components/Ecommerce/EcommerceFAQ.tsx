"use client";

import { useState } from "react";

const faqs = [
  {
    question: "What e-commerce platforms do you work with?",
    answer: "We work with all major platforms including Shopify, Magento, WooCommerce, and custom-built solutions. We can also help migrate between platforms or build fully custom e-commerce experiences tailored to your needs.",
  },
  {
    question: "How can AI improve my e-commerce store?",
    answer: "AI can enhance personalization through product recommendations, optimize pricing dynamically, automate customer support with chatbots, improve search relevance, predict demand for inventory planning, and reduce fraud in payments.",
  },
  {
    question: "What is live video shopping?",
    answer: "Live video shopping connects buyers with sellers through real-time video streams where products can be demonstrated, questions answered instantly, and purchases made without leaving the stream. It combines the engagement of live content with the convenience of online shopping.",
  },
  {
    question: "How do you reduce cart abandonment?",
    answer: "We implement multiple strategies including streamlined checkout flows, guest checkout options, trust signals, multiple payment methods, abandoned cart recovery emails, exit-intent popups, and performance optimization to reduce friction throughout the purchase journey.",
  },
  {
    question: "Can you integrate with my existing systems?",
    answer: "Yes, we provide integrations with ERP systems, inventory management, CRM platforms, marketing tools, payment gateways, shipping providers, and accounting software. We also build custom APIs for unique integration requirements.",
  },
  {
    question: "What is the typical project timeline?",
    answer: "Simple feature additions take 2-4 weeks. Full e-commerce platform builds typically take 8-16 weeks depending on complexity. We follow agile methodology with regular releases so you can start seeing value early in the project.",
  },
];

const EcommerceFAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-3xl">
          <div className="mb-6">
            <span className="m-0 inline-flex items-center gap-2.5 rounded-[2px] border border-gray-200 bg-gray-50 px-3 py-1.5 text-[13px] font-medium text-gray-600">
              FAQ
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Frequently Asked Questions
          </h2>
        </div>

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

export default EcommerceFAQ;
