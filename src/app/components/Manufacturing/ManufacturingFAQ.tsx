"use client";

import { useState } from "react";

const faqs = [
  {
    question: "How do you approach legacy system integration in manufacturing?",
    answer:
      "We specialize in integrating modern software solutions with legacy manufacturing systems including PLCs, SCADA, and older MES platforms. Our approach uses middleware layers and industrial protocols (OPC UA, Modbus, MQTT) to bridge old and new systems without disrupting production. We ensure backward compatibility while enabling Industry 4.0 capabilities.",
  },
  {
    question: "What is your experience with IIoT implementation in factories?",
    answer:
      "We have extensive experience deploying Industrial IoT solutions across discrete and process manufacturing. This includes sensor integration, edge computing deployment, real-time data collection, and analytics dashboards. We work with various industrial protocols and ensure secure, reliable connectivity even in harsh factory environments.",
  },
  {
    question: "How do you ensure minimal production downtime during implementation?",
    answer:
      "We follow a phased implementation approach with thorough testing in staging environments that mirror production. Changes are deployed during planned maintenance windows, and we maintain rollback capabilities. Our team coordinates closely with plant operations to ensure zero unplanned downtime during system transitions.",
  },
  {
    question: "Can you help with predictive maintenance solutions?",
    answer:
      "Yes, we build AI-powered predictive maintenance systems that analyze equipment sensor data to forecast failures before they occur. Our solutions integrate with existing CMMS systems and provide actionable alerts to maintenance teams, helping reduce unplanned downtime by up to 50% and extending equipment life.",
  },
  {
    question: "Do you provide solutions for supply chain visibility?",
    answer:
      "We develop comprehensive supply chain visibility platforms that track materials from suppliers through production to finished goods. Our solutions include real-time inventory tracking, supplier performance dashboards, demand forecasting, and integration with ERP systems for end-to-end visibility.",
  },
  {
    question: "How do you handle cybersecurity for manufacturing systems?",
    answer:
      "Manufacturing cybersecurity is critical to our approach. We implement defense-in-depth strategies including network segmentation, secure remote access, endpoint protection for OT systems, and continuous monitoring. Our solutions comply with IEC 62443 standards and include regular vulnerability assessments.",
  },
  {
    question: "What is your approach to MES development and customization?",
    answer:
      "We develop custom MES solutions and extend existing platforms like SAP ME, Siemens Opcenter, and Rockwell FactoryTalk. Our MES implementations cover work order management, quality control, traceability, and real-time production monitoring with integration to ERP and shop floor systems.",
  },
  {
    question: "Do you offer training and support after deployment?",
    answer:
      "Yes, comprehensive training and ongoing support are integral to our engagements. We provide operator training, administrator training, and documentation. Post-deployment, we offer tiered support options including 24/7 critical issue response, regular system health checks, and continuous improvement services.",
  },
];

const ManufacturingFAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-gray-50 py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-2 h-2 rounded-full bg-primary" />
              <span className="text-sm font-medium text-gray-500 tracking-wider uppercase">
                FAQ
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Common questions about our manufacturing technology solutions and implementation approach.
            </p>
            <a
              href="/contact"
              className="group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-sm select-none transition-all duration-300 ease-in-out border border-black bg-black text-white hover:bg-white hover:text-black font-medium h-12 pl-5 pr-2 text-sm"
            >
              <span>Ask a Question</span>
              <span className="flex items-center justify-center w-8 h-8 rounded-sm bg-primary group-hover:bg-primary transition-colors">
                <svg
                  className="w-4 h-4 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </span>
            </a>
          </div>

          <div className="lg:col-span-2">
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg border border-gray-100 overflow-hidden"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
                  >
                    <span className="font-medium text-gray-900 pr-4">
                      {faq.question}
                    </span>
                    <svg
                      className={`w-5 h-5 text-gray-500 flex-shrink-0 transition-transform duration-200 ${
                        openIndex === index ? "rotate-180" : ""
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                  {openIndex === index && (
                    <div className="px-5 pb-5">
                      <p className="text-gray-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ManufacturingFAQ;
