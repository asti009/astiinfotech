"use client";

import React, { useState } from "react";
import { Icon } from "@iconify/react";

const faqs = [
  {
    question: "What is field workforce management software?",
    answer: "Field workforce management software helps businesses coordinate employees who work outside a traditional office environment. It supports real-time location tracking, attendance, task assignments, beat planning, customer visits, expense management and performance reporting — all from a centralized platform."
  },
  {
    question: "How does IMPRINT AI help with field operations?",
    answer: "IMPRINT AI turns your field operations from a liability into a competitive advantage by providing real-time field visibility through AI-powered location tracking, attendance information, task management and centralised reporting. Managers can monitor agent activities in real-time and make data-driven decisions."
  },
  {
    question: "What features does IMPRINT AI offer?",
    answer: "IMPRINT AI includes real-time location tracking, geo-fenced attendance, beat planning, expense management, lead & client management, dynamic forms, task assignment, campaign management, AI meeting transcription (MOM), NLP reporting, and AI lead scoring."
  },
  {
    question: "Which industries can use IMPRINT AI?",
    answer: "IMPRINT AI serves multiple industries including Banking & NBFCs, Pharmaceuticals, FMCG & Distribution, Telecom, Transport & Supply Chain, and Building & Construction. Each industry has pre-built templates and configurations."
  },
  {
    question: "What apps does IMPRINT provide?",
    answer: "IMPRINT provides three connected apps: Field Agent App for field representatives (iOS & Android), Sales Manager App for supervisors (mobile & web), and a comprehensive Web Dashboard for executives and admin teams."
  },
  {
    question: "What AI capabilities does IMPRINT have?",
    answer: "IMPRINT AI features AI-powered meeting transcription (MOM) that auto-generates summaries and action items, NLP reporting that lets you ask questions in plain English and get instant reports, and AI lead scoring with intelligent prioritization and follow-up recommendations."
  },
  {
    question: "Does IMPRINT work offline?",
    answer: "Yes, the IMPRINT mobile apps work offline. Field agents can log visits, capture data, and submit reports even without internet connectivity. All data syncs automatically when the device comes back online."
  },
  {
    question: "What support does IMPRINT provide?",
    answer: "IMPRINT offers 24/7 technical support across 3 continents. Enterprise customers get dedicated customer success managers, implementation support, and regular check-ins to ensure maximum value from the platform."
  },
];

const IMPRINTFAQ = () => {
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
              Everything you need to know about IMPRINT AI. Can&apos;t find the answer you&apos;re looking for? Feel free to contact our team.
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

export default IMPRINTFAQ;
