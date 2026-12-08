"use client";

import React, { useState } from "react";
import { Icon } from "@iconify/react";

const faqs = [
  {
    question: "What is Desk & Parking Management?",
    answer: "Desk & Parking Management is a comprehensive workspace booking solution that enables employees to reserve desks, parking spots, and meeting rooms in hybrid work environments. It provides real-time availability, interactive floor maps, and analytics for space optimization."
  },
  {
    question: "How does hot desk booking work?",
    answer: "Employees can browse available desks on an interactive floor map, filter by amenities (monitor, standing desk, etc.), and book their preferred spot for the day or in advance. The system shows real-time availability and allows neighbors to coordinate schedules."
  },
  {
    question: "Can employees book parking spots in advance?",
    answer: "Yes, employees can reserve parking spots days or weeks in advance based on their office schedule. The system shows real-time parking availability, supports assigned spots for certain employees, and can integrate with parking access systems."
  },
  {
    question: "Does it integrate with calendar apps like Outlook or Google Calendar?",
    answer: "Yes, the solution integrates seamlessly with Microsoft 365, Google Workspace, Slack, and Microsoft Teams. Desk and meeting room bookings sync automatically with your calendar."
  },
  {
    question: "How does meeting room booking work?",
    answer: "Users can find and book meeting rooms based on capacity, equipment (screen, whiteboard, video conferencing), and location. The system prevents double-bookings and can auto-release rooms if attendees don't check in."
  },
  {
    question: "What analytics and reports are available?",
    answer: "The platform provides comprehensive analytics including space utilization rates, peak usage times, booking patterns, no-show rates, and occupancy trends. These insights help optimize office real estate and plan for growth."
  },
  {
    question: "Is there a mobile app for employees?",
    answer: "Yes, employees can use our mobile app to book desks and parking on-the-go, check in upon arrival, find colleagues in the office, and manage their reservations from anywhere."
  },
  {
    question: "How does visitor management integrate?",
    answer: "Visitors can be pre-registered by hosts, receive QR codes for entry, and get automatic notifications. The system handles badge printing, visitor logs, and compliance requirements seamlessly."
  },
];

const WorkspaceFAQ = () => {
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
              Everything you need to know about our Desk & Parking Management solution. Can&apos;t find the answer you&apos;re looking for? Feel free to contact our team.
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

export default WorkspaceFAQ;
