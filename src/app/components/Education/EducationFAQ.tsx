"use client";

import { useState } from "react";

const faqs = [
  {
    question: "How does student tracking work?",
    answer: "Students wear RFID-enabled ID cards or use our mobile app. When they board/exit the bus or enter/exit school premises, their location is automatically logged and parents receive real-time notifications. GPS tracking provides continuous visibility during transit.",
  },
  {
    question: "Is the platform suitable for small schools?",
    answer: "Yes, our solutions are designed to scale from single schools with a few hundred students to large educational groups with thousands. We offer flexible pricing and feature sets based on school size and requirements.",
  },
  {
    question: "How do you ensure data privacy and security?",
    answer: "Student data privacy is paramount. We implement encryption, access controls, audit logging, and comply with data protection regulations. Only authorized personnel can access sensitive information, and parents can only see their own child's data.",
  },
  {
    question: "Can parents track the school bus in real-time?",
    answer: "Yes, parents can track the school bus location in real-time through our mobile app. They receive notifications when the bus is approaching their stop, when their child boards or exits, and any delays or route changes.",
  },
  {
    question: "Do you offer virtual classroom solutions?",
    answer: "Yes, we provide a complete virtual classroom platform with video conferencing, screen sharing, whiteboard, recording, breakout rooms, attendance tracking, and integration with existing school systems. It supports both live classes and recorded content.",
  },
  {
    question: "What is the implementation timeline?",
    answer: "Basic student tracking and parent app can be deployed in 2-4 weeks. Full school ERP and transport management typically takes 6-10 weeks. We follow a phased approach to ensure smooth adoption without disrupting school operations.",
  },
];

const EducationFAQ = () => {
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

export default EducationFAQ;
