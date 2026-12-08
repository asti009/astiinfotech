"use client";

import React, { useState } from "react";
import { Icon } from "@iconify/react";

const faqs = [
  {
    question: "What is AFM and how does it work?",
    answer: "AFM (Asti Fleet Management) is a comprehensive employee transport management platform that handles everything from roster creation and route optimization to live tracking and reporting. It includes an Admin Portal, Employee App, Driver App, and Vendor Portal — all working together to streamline transport operations."
  },
  {
    question: "How is AFM different from other transport management solutions?",
    answer: "AFM is purpose-built for employee transport with features like escort management, compliance tracking, and multi-shift support that generic fleet solutions lack. It's highly configurable at client, branch, shift, and module levels, ensuring it adapts to your operations."
  },
  {
    question: "How long does implementation take?",
    answer: "Typical implementation takes 4-6 weeks depending on the number of locations and complexity of your operations. We follow a proven 9-stage process including gap analysis, configuration, testing, training, and post-launch support."
  },
  {
    question: "Can AFM integrate with our existing HR and attendance systems?",
    answer: "Yes, AFM offers native integrations with major HR platforms including SAP, Oracle, Workday, and others. We also support custom integrations via APIs. Employee data syncs automatically, eliminating manual data entry."
  },
  {
    question: "How does AFM handle female employee safety?",
    answer: "AFM includes comprehensive safety features: escort management for night shifts, in-app SOS button with instant alerts, live tracking shared with family, driver verification, and automatic compliance checks for female-only cabs."
  },
  {
    question: "What kind of reports and analytics does AFM provide?",
    answer: "AFM offers 50+ pre-built reports covering trip efficiency, cost analysis, vendor performance, compliance status, and more. Custom dashboards and scheduled report delivery are also available. All data can be exported to Excel or PDF."
  },
  {
    question: "Is AFM suitable for multi-city operations?",
    answer: "Absolutely. AFM is designed for enterprise scale and supports multiple cities, locations, and vendors from a single platform. Each location can have its own configurations while maintaining centralized visibility and control."
  },
  {
    question: "What kind of support do you provide?",
    answer: "We offer 24/7 technical support via phone, email, and in-app chat. Enterprise customers get a dedicated account manager and customer success representative. We also provide comprehensive documentation, training, and regular check-ins."
  },
];

const AFMFAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left - Header */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <div className="inline-flex items-center gap-2 bg-primary/5 border border-primary/10 rounded-md px-4 py-2 mb-6">
              <Icon icon="mdi:frequently-asked-questions" className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">FAQ</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Frequently Asked <span className="text-primary">Questions</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Everything you need to know about AFM. Can&apos;t find the answer you&apos;re looking for? Feel free to contact our team.
            </p>
            <a
              href="/contact"
              className="group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-sm select-none transition-all duration-300 ease-in-out border border-black bg-black text-white hover:bg-white hover:text-black font-medium h-12 pl-5 pr-2 text-sm"
            >
              <span>Contact our team</span>
              <span className="bg-white group-hover:bg-black rounded-sm p-1.5 flex items-center justify-center transition-colors duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#df0a0a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </span>
            </a>
          </div>

          {/* Right - FAQ Accordion */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`border rounded-2xl transition-all duration-300 ${
                  openIndex === index ? "border-primary/20 bg-primary/5" : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left"
                >
                  <span className={`font-medium pr-4 ${openIndex === index ? "text-primary" : "text-gray-900"}`}>
                    {faq.question}
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${
                    openIndex === index ? "bg-primary text-white" : "bg-gray-100 text-gray-500"
                  }`}>
                    <Icon 
                      icon={openIndex === index ? "mdi:minus" : "mdi:plus"} 
                      className="w-5 h-5" 
                    />
                  </div>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-96" : "max-h-0"
                }`}>
                  <p className="px-6 pb-5 text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AFMFAQ;
