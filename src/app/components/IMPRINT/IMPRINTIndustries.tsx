"use client";

import React from "react";
import { Icon } from "@iconify/react";

const industries = [
  {
    icon: "mdi:bank",
    title: "Banking & NBFC",
    description: "Coordinate loan sourcing agents, branch visits, and customer verification activities.",
    useCases: ["Loan officer tracking", "Lead capture", "Document collection", "Branch coverage"],
    color: "blue",
  },
  {
    icon: "mdi:pill",
    title: "Pharmaceuticals",
    description: "Organize medical representative visits, territory coverage, and doctor engagement.",
    useCases: ["MR visit tracking", "Doctor database", "Sample distribution", "Territory management"],
    color: "green",
  },
  {
    icon: "mdi:cart",
    title: "FMCG & Distribution",
    description: "Coordinate sales beats, order-taking, and retail outlet coverage.",
    useCases: ["Beat planning", "Order collection", "Outlet coverage", "Van sales tracking"],
    color: "orange",
  },
  {
    icon: "mdi:antenna",
    title: "Telecom",
    description: "Coordinate technician visits, installations, and service calls.",
    useCases: ["Service calls", "Installation tracking", "Tower visits", "Issue resolution"],
    color: "purple",
  },
  {
    icon: "mdi:truck-delivery",
    title: "Transport & Supply Chain",
    description: "Organize field assignments, delivery verification, and route information.",
    useCases: ["Delivery tracking", "POD collection", "Route optimization", "Driver management"],
    color: "teal",
  },
  {
    icon: "mdi:office-building",
    title: "Building & Construction",
    description: "Coordinate site visits, progress updates, and contractor management.",
    useCases: ["Site inspection", "Progress photos", "Contractor tracking", "Material verification"],
    color: "primary",
  },
];

const colorClasses: Record<string, { bg: string; text: string; light: string }> = {
  primary: { bg: "bg-primary", text: "text-primary", light: "bg-primary/10" },
  blue: { bg: "bg-blue-600", text: "text-blue-600", light: "bg-blue-50" },
  green: { bg: "bg-green-600", text: "text-green-600", light: "bg-green-50" },
  orange: { bg: "bg-orange-600", text: "text-orange-600", light: "bg-orange-50" },
  purple: { bg: "bg-purple-600", text: "text-purple-600", light: "bg-purple-50" },
  teal: { bg: "bg-teal-600", text: "text-teal-600", light: "bg-teal-50" },
};

const IMPRINTIndustries = () => {
  return (
    <section className="bg-[#fafafa] py-20 lg:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center rounded-md gap-2 bg-white border border-gray-200 px-4 py-2 mb-6">
            <Icon icon="mdi:domain" className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-gray-600">Industry Solutions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Built for <span className="text-primary">Your Industry</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            IMPRINT adapts to the unique workflows of diverse industries with pre-built templates and configurations.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry, index) => {
            const colors = colorClasses[industry.color];
            return (
              <div
                key={index}
                className="group bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-xl hover:border-gray-200 transition-all duration-500"
              >
                <div className={`w-14 h-14 rounded-2xl ${colors.light} flex items-center justify-center mb-5`}>
                  <Icon icon={industry.icon} className={`w-7 h-7 ${colors.text}`} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-primary transition-colors">{industry.title}</h3>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">{industry.description}</p>
                
                {/* Use Cases */}
                <div className="space-y-2">
                  {industry.useCases.map((useCase, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm">
                      <Icon icon="mdi:check" className={`w-4 h-4 ${colors.text} flex-shrink-0`} />
                      <span className="text-gray-600">{useCase}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default IMPRINTIndustries;
