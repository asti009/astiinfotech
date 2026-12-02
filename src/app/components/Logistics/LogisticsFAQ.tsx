"use client";

import { useState } from "react";

const faqs = [
  {
    question: "What types of vehicles can you track?",
    answer: "We can track any vehicle type including trucks, vans, cars, motorcycles, and specialized vehicles. Our solutions support GPS trackers, OBD devices, and smartphone-based tracking for flexible deployment across your fleet.",
  },
  {
    question: "How does AI route optimization work?",
    answer: "Our AI algorithms analyze historical traffic data, delivery windows, vehicle capacity, driver availability, and real-time conditions to calculate optimal routes. The system learns from actual performance data to continuously improve recommendations.",
  },
  {
    question: "Can you integrate with existing systems?",
    answer: "Yes, we provide APIs and integrations for ERP systems, warehouse management, order management, and accounting platforms. We also integrate with popular telematics devices and third-party tracking hardware.",
  },
  {
    question: "How accurate is the fuel monitoring?",
    answer: "With dedicated fuel sensors, we achieve 99%+ accuracy in fuel level monitoring. Our analytics can detect fuel theft, unusual consumption patterns, and provide precise cost-per-kilometer calculations.",
  },
  {
    question: "What is the implementation timeline?",
    answer: "Basic fleet tracking can be deployed in 2-4 weeks. Full-featured implementations with custom integrations typically take 8-12 weeks. We follow a phased approach to ensure minimal disruption to operations.",
  },
  {
    question: "Do you provide driver mobile apps?",
    answer: "Yes, we provide driver apps for iOS and Android with features like navigation, delivery confirmation, document capture, communication tools, and safety alerts. Manager apps and web dashboards are also included.",
  },
];

const LogisticsFAQ = () => {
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

export default LogisticsFAQ;
