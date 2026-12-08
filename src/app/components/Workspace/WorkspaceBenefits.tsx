"use client";

import React from "react";
import { Icon } from "@iconify/react";

const benefits = [
  {
    category: "For Employees",
    icon: "mdi:account-heart",
    color: "primary",
    items: [
      "Book your ideal desk in seconds",
      "Find and sit near teammates",
      "Reserve parking before you leave home",
      "Check in via mobile app",
      "Set preferences for equipment and location",
    ],
  },
  {
    category: "For Facility Teams",
    icon: "mdi:office-building-cog",
    color: "blue",
    items: [
      "Eliminate double bookings",
      "Auto-release no-show reservations",
      "Real-time occupancy visibility",
      "Maintenance scheduling integration",
      "Manage multiple floors and buildings",
    ],
  },
  {
    category: "For Leadership",
    icon: "mdi:chart-areaspline",
    color: "green",
    items: [
      "Data-driven real estate decisions",
      "Understand space utilization trends",
      "Optimize office footprint",
      "Reduce operational costs",
      "Support hybrid work policies",
    ],
  },
];

const colorClasses: Record<string, { bg: string; text: string; light: string }> = {
  primary: { bg: "bg-primary", text: "text-primary", light: "bg-primary/10" },
  blue: { bg: "bg-blue-600", text: "text-blue-600", light: "bg-blue-50" },
  green: { bg: "bg-green-600", text: "text-green-600", light: "bg-green-50" },
};

const WorkspaceBenefits = () => {
  return (
    <section className="bg-gray-50 py-20 lg:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center rounded-md gap-2 bg-primary/5 border border-primary/10 px-4 py-2 mb-6">
            <Icon icon="mdi:thumb-up" className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Benefits</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Benefits for <span className="text-primary">Everyone</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Smart desk management creates value across your organization — from individual employees 
            to leadership making strategic real estate decisions.
          </p>
        </div>

        {/* Benefits Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const colors = colorClasses[benefit.color];
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className={`w-16 h-16 ${colors.light} rounded-2xl flex items-center justify-center mb-6`}>
                  <Icon icon={benefit.icon} className={`w-8 h-8 ${colors.text}`} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-6">{benefit.category}</h3>
                <ul className="space-y-3">
                  {benefit.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Icon icon="mdi:check-circle" className={`w-5 h-5 ${colors.text} mt-0.5 flex-shrink-0`} />
                      <span className="text-gray-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WorkspaceBenefits;
