"use client";

import React, { useState } from "react";
import { Icon } from "@iconify/react";

const faqs = [
  {
    question: "What is a Visitor Management System (VMS)?",
    answer: "A Visitor Management System is a digital solution that replaces paper logbooks with touchscreen kiosks for visitor check-in. It captures visitor information, prints badges, notifies hosts, and maintains a complete audit trail of all visitors."
  },
  {
    question: "How does pre-registration work?",
    answer: "Hosts can pre-register visitors through the web portal or mobile app by entering visitor details and visit purpose. The visitor receives an email with a QR code, meeting details, and directions. On arrival, they simply scan the QR code for instant check-in."
  },
  {
    question: "Can visitors sign documents during check-in?",
    answer: "Yes, the system supports digital document signing. You can configure NDAs, safety agreements, health declarations, or any custom documents that visitors must sign before receiving their badge."
  },
  {
    question: "How does the host notification work?",
    answer: "When a visitor checks in, the host receives instant notifications via SMS, email, and mobile app push notification. The notification includes visitor details, photo, and check-in time."
  },
  {
    question: "Does it integrate with access control systems?",
    answer: "Yes, VMS integrates with popular access control systems. Based on visitor type and destination, the system can grant temporary access to specific areas automatically."
  },
  {
    question: "What about visitor screening and watchlists?",
    answer: "The system can screen visitors against internal watchlists and blocklists in real-time. If a flagged individual attempts to check in, security is immediately alerted."
  },
  {
    question: "Can I customize visitor badges?",
    answer: "Yes, you can fully customize badge templates including logo, visitor photo, host details, access areas, and expiry time. Different badge designs can be configured for different visitor types."
  },
  {
    question: "Is there an emergency evacuation feature?",
    answer: "Yes, VMS provides real-time reports of all visitors currently on-premises. In an emergency, you can instantly generate a list of all visitors with their locations for evacuation purposes."
  },
];

const VMSFAQ = () => {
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
              Everything you need to know about our Visitor Management System. Can&apos;t find the answer you&apos;re looking for? Feel free to contact our team.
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

export default VMSFAQ;
