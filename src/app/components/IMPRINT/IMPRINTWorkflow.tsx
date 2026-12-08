"use client";

import React from "react";
import { Icon } from "@iconify/react";

const workflowStages = [
  {
    step: 1,
    icon: "mdi:calendar-edit",
    title: "Plan & Assign",
    description: "Manager creates beats, assigns tasks, and schedules visits for field agents.",
    actor: "Manager",
  },
  {
    step: 2,
    icon: "mdi:cellphone-check",
    title: "Agent Check-in",
    description: "Field agent checks in via app with geo-tagged attendance at start of day.",
    actor: "Agent",
  },
  {
    step: 3,
    icon: "mdi:routes",
    title: "Route Optimization",
    description: "System suggests optimal route based on scheduled visits and traffic.",
    actor: "System",
  },
  {
    step: 4,
    icon: "mdi:store-marker",
    title: "Customer Visit",
    description: "Agent visits customer, captures visit details, photos, and meeting notes.",
    actor: "Agent",
  },
  {
    step: 5,
    icon: "mdi:file-document-edit",
    title: "Data Capture",
    description: "Agent fills dynamic forms, captures orders, or generates leads on the spot.",
    actor: "Agent",
  },
  {
    step: 6,
    icon: "mdi:map-marker-path",
    title: "Real-time Tracking",
    description: "Manager monitors agent location and activities in real-time on dashboard.",
    actor: "System",
  },
  {
    step: 7,
    icon: "mdi:receipt-text",
    title: "Expense Submission",
    description: "Agent submits expense claims with photos and auto-calculated travel distance.",
    actor: "Agent",
  },
  {
    step: 8,
    icon: "mdi:chart-box",
    title: "Reports Generated",
    description: "System generates daily reports on visits, productivity, and performance.",
    actor: "System",
  },
  {
    step: 9,
    icon: "mdi:brain",
    title: "AI Insights",
    description: "AI analyzes data and provides recommendations for optimization.",
    actor: "System",
  },
];

const actorColors: Record<string, string> = {
  Manager: "bg-blue-100 text-blue-700",
  System: "bg-green-100 text-green-700",
  Agent: "bg-orange-100 text-orange-700",
};

const IMPRINTWorkflow = () => {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center rounded-md gap-2 bg-primary/5 border border-primary/10 px-4 py-2 mb-6">
            <Icon icon="mdi:chart-timeline-variant" className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Daily Workflow</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            A Day in the <span className="text-primary">Field</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            From morning check-in to AI-powered insights — see how IMPRINT streamlines your entire field operation workflow.
          </p>
        </div>

        {/* Workflow Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 transform -translate-x-1/2"></div>

          {/* Stages */}
          <div className="space-y-8 lg:space-y-0">
            {workflowStages.map((stage, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={index} className={`relative lg:flex ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"}`}>
                  {/* Content Card */}
                  <div className={`lg:w-1/2 ${isEven ? "lg:pr-12 lg:text-right" : "lg:pl-12 lg:text-left"}`}>
                    <div className={`bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-shadow ${isEven ? "lg:ml-auto" : "lg:mr-auto"} max-w-md`}>
                      <div className={`flex items-center gap-3 mb-3 ${isEven ? "lg:flex-row-reverse" : ""}`}>
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Icon icon={stage.icon} className="w-6 h-6 text-primary" />
                        </div>
                        <div className={isEven ? "lg:text-right" : ""}>
                          <h3 className="font-semibold text-gray-900">{stage.title}</h3>
                          <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${actorColors[stage.actor]}`}>
                            {stage.actor}
                          </span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed">{stage.description}</p>
                    </div>
                  </div>

                  {/* Timeline Node */}
                  <div className="hidden lg:flex absolute left-1/2 top-6 transform -translate-x-1/2 items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm shadow-lg">
                      {stage.step}
                    </div>
                  </div>

                  {/* Mobile Step Number */}
                  <div className="lg:hidden absolute -left-2 top-6 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xs">
                    {stage.step}
                  </div>

                  {/* Spacer for other side */}
                  <div className="hidden lg:block lg:w-1/2"></div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Legend */}
        <div className="mt-16 flex flex-wrap justify-center gap-6">
          <div className="flex items-center gap-2">
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${actorColors.Manager}`}>Manager</span>
            <span className="text-sm text-gray-500">Plans and monitors</span>
          </div>
          <div className="flex items-center gap-2">
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${actorColors.Agent}`}>Agent</span>
            <span className="text-sm text-gray-500">Executes in the field</span>
          </div>
          <div className="flex items-center gap-2">
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${actorColors.System}`}>System</span>
            <span className="text-sm text-gray-500">Automated by IMPRINT</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IMPRINTWorkflow;
