"use client";

import React from "react";
import { Icon } from "@iconify/react";

const problems = [
  {
    icon: "mdi:eye-off",
    title: "No Field Visibility",
    description: "No idea where your field team is or what they're doing. Managers work blind without real-time location data.",
    color: "red",
  },
  {
    icon: "mdi:file-document-edit",
    title: "Manual Reporting",
    description: "Field agents spend hours on paperwork instead of selling. Manual reports are error-prone and delayed.",
    color: "orange",
  },
  {
    icon: "mdi:routes-clock",
    title: "Inefficient Routes",
    description: "No route optimization means wasted travel time, missed appointments, and lower productivity.",
    color: "yellow",
  },
  {
    icon: "mdi:cash-remove",
    title: "Expense Fraud",
    description: "No way to verify travel claims or expense reports. Reimbursement leakages go undetected.",
    color: "purple",
  },
  {
    icon: "mdi:chart-line-variant",
    title: "No Performance Insights",
    description: "Can't measure field productivity or identify top performers. Decisions based on gut feel, not data.",
    color: "blue",
  },
  {
    icon: "mdi:account-clock",
    title: "Attendance Issues",
    description: "Buddy punching, fake check-ins, and time theft. No way to verify if agents are actually in the field.",
    color: "teal",
  },
  {
    icon: "mdi:target-account",
    title: "Lead Leakage",
    description: "Leads fall through cracks without proper follow-up. No centralized system to track customer interactions.",
    color: "green",
  },
];

const colorClasses: Record<string, { bg: string; text: string; border: string }> = {
  red: { bg: "bg-red-50", text: "text-red-600", border: "border-red-100" },
  orange: { bg: "bg-orange-50", text: "text-orange-600", border: "border-orange-100" },
  yellow: { bg: "bg-yellow-50", text: "text-yellow-600", border: "border-yellow-100" },
  purple: { bg: "bg-purple-50", text: "text-purple-600", border: "border-purple-100" },
  blue: { bg: "bg-blue-50", text: "text-blue-600", border: "border-blue-100" },
  teal: { bg: "bg-teal-50", text: "text-teal-600", border: "border-teal-100" },
  green: { bg: "bg-green-50", text: "text-green-600", border: "border-green-100" },
};

const IMPRINTProblems = () => {
  return (
    <section className="bg-[#fafafa] py-20 lg:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center rounded-md gap-2 bg-white border border-gray-200 px-4 py-2 mb-6">
            <Icon icon="mdi:alert-circle" className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-gray-600">The Challenge</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Problems <span className="text-primary">IMPRINT Solves</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Field operations are plagued by inefficiencies that cost time, money, and opportunities. 
            IMPRINT addresses each one with AI-powered solutions.
          </p>
        </div>

        {/* Problems Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {problems.map((problem, index) => {
            const colors = colorClasses[problem.color];
            return (
              <div
                key={index}
                className={`group relative bg-white rounded-2xl border ${colors.border} p-6 hover:shadow-xl transition-all duration-500`}
              >
                <div className={`w-14 h-14 rounded-2xl ${colors.bg} flex items-center justify-center mb-5`}>
                  <Icon icon={problem.icon} className={`w-7 h-7 ${colors.text}`} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{problem.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{problem.description}</p>
                
                {/* Hover indicator */}
                <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className={`w-8 h-8 rounded-full ${colors.bg} flex items-center justify-center`}>
                    <Icon icon="mdi:check" className={`w-4 h-4 ${colors.text}`} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-6">Sound familiar? IMPRINT AI was built to solve exactly these challenges.</p>
          <a
            href="#modules"
            className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
          >
            <span>See how IMPRINT works</span>
            <Icon icon="mdi:arrow-down" className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default IMPRINTProblems;
