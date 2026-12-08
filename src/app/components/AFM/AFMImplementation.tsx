"use client";

import React from "react";
import { Icon } from "@iconify/react";

const implementationStages = [
  {
    step: 1,
    icon: "mdi:magnify",
    title: "Gap Analysis",
    description: "Deep dive into your current transport operations to identify pain points and opportunities.",
    duration: "Week 1",
  },
  {
    step: 2,
    icon: "mdi:file-document-edit",
    title: "Requirement Gathering",
    description: "Document detailed requirements, workflows, and stakeholder expectations.",
    duration: "Week 1-2",
  },
  {
    step: 3,
    icon: "mdi:cog-outline",
    title: "Configuration",
    description: "Set up AFM with your organization structure, shifts, zones, and policies.",
    duration: "Week 2-3",
  },
  {
    step: 4,
    icon: "mdi:api",
    title: "Integration",
    description: "Connect AFM with your existing HR, attendance, and enterprise systems.",
    duration: "Week 3-4",
  },
  {
    step: 5,
    icon: "mdi:database-import",
    title: "Data Migration",
    description: "Import employee data, routes, vehicles, and driver information into AFM.",
    duration: "Week 4",
  },
  {
    step: 6,
    icon: "mdi:test-tube",
    title: "Testing",
    description: "Comprehensive testing with pilot routes and real users to validate setup.",
    duration: "Week 5",
  },
  {
    step: 7,
    icon: "mdi:school",
    title: "Training",
    description: "Hands-on training for admins, employees, drivers, and vendors.",
    duration: "Week 5-6",
  },
  {
    step: 8,
    icon: "mdi:rocket-launch",
    title: "Go-Live",
    description: "Phased rollout starting with select routes, expanding to full deployment.",
    duration: "Week 6",
  },
  {
    step: 9,
    icon: "mdi:lifebuoy",
    title: "Post-Launch Support",
    description: "Dedicated support team for issue resolution and optimization.",
    duration: "Ongoing",
  },
];

const AFMImplementation = () => {
  return (
    <section className="bg-[#fafafa] py-20 lg:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center rounded-md gap-2 bg-white border border-gray-200 px-4 py-2 mb-6">
            <Icon icon="mdi:flag-checkered" className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-gray-600">Getting Started</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Implementation <span className="text-primary">Process</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A proven 6-week implementation methodology that ensures smooth deployment with minimal disruption.
          </p>
        </div>

        {/* Timeline */}
        <div className="max-w-5xl mx-auto">
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 transform lg:-translate-x-1/2"></div>

            {/* Stages */}
            <div className="space-y-8">
              {implementationStages.map((stage, index) => {
                const isEven = index % 2 === 0;
                return (
                  <div key={index} className={`relative flex items-start gap-6 ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"}`}>
                    {/* Content */}
                    <div className={`flex-1 pl-20 lg:pl-0 ${isEven ? "lg:pr-16 lg:text-right" : "lg:pl-16 lg:text-left"}`}>
                      <div className={`bg-white rounded-xl border border-gray-100 p-5 shadow-sm hover:shadow-md transition-shadow ${isEven ? "lg:ml-auto" : "lg:mr-auto"} max-w-md`}>
                        <div className={`flex items-center gap-3 mb-3 ${isEven ? "lg:flex-row-reverse" : ""}`}>
                          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <Icon icon={stage.icon} className="w-5 h-5 text-primary" />
                          </div>
                          <div className={isEven ? "lg:text-right" : ""}>
                            <h3 className="font-semibold text-gray-900">{stage.title}</h3>
                            <span className="text-xs text-primary font-medium">{stage.duration}</span>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 leading-relaxed">{stage.description}</p>
                      </div>
                    </div>

                    {/* Node */}
                    <div className="absolute left-8 lg:left-1/2 transform -translate-x-1/2 flex items-center justify-center">
                      <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm shadow-lg shadow-primary/20">
                        {stage.step}
                      </div>
                    </div>

                    {/* Spacer */}
                    <div className="hidden lg:block flex-1"></div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Summary */}
        <div className="mt-20 grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="bg-white rounded-xl border border-gray-100 p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Icon icon="mdi:calendar-clock" className="w-6 h-6 text-primary" />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">6 Weeks</div>
            <div className="text-sm text-gray-500">Average go-live time</div>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
              <Icon icon="mdi:account-tie" className="w-6 h-6 text-green-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">Dedicated PM</div>
            <div className="text-sm text-gray-500">Single point of contact</div>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
              <Icon icon="mdi:headset" className="w-6 h-6 text-blue-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">24/7 Support</div>
            <div className="text-sm text-gray-500">Post-launch assistance</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AFMImplementation;
