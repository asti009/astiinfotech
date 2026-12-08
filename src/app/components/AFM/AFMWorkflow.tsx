"use client";

import React from "react";
import { Icon } from "@iconify/react";

const workflowStages = [
  {
    step: 1,
    icon: "mdi:calendar-edit",
    title: "Roster Creation",
    description: "Transport manager creates shift roster with employee assignments, pickup points, and timings.",
    actor: "Admin",
  },
  {
    step: 2,
    icon: "mdi:routes",
    title: "Route Optimization",
    description: "System auto-generates optimal routes based on employee locations, traffic, and vehicle capacity.",
    actor: "System",
  },
  {
    step: 3,
    icon: "mdi:bus-clock",
    title: "Vehicle Allocation",
    description: "Vehicles are assigned to routes based on capacity, type, and availability.",
    actor: "Admin",
  },
  {
    step: 4,
    icon: "mdi:account-tie",
    title: "Driver Assignment",
    description: "Qualified drivers are assigned to vehicles with automatic document verification.",
    actor: "Admin",
  },
  {
    step: 5,
    icon: "mdi:bell-ring",
    title: "Notifications Sent",
    description: "Employees, drivers, and vendors receive trip details via app notifications and SMS.",
    actor: "System",
  },
  {
    step: 6,
    icon: "mdi:play-circle",
    title: "Trip Starts",
    description: "Driver marks trip start, triggering live tracking for all stakeholders.",
    actor: "Driver",
  },
  {
    step: 7,
    icon: "mdi:map-marker-check",
    title: "Pickup/Drop",
    description: "Driver marks each pickup/drop with timestamp, attendance captured automatically.",
    actor: "Driver",
  },
  {
    step: 8,
    icon: "mdi:flag-checkered",
    title: "Trip Completion",
    description: "Trip ends with complete log of events, any delays, and actual vs planned comparison.",
    actor: "System",
  },
  {
    step: 9,
    icon: "mdi:file-chart",
    title: "Reports Generated",
    description: "Automated reports for billing, compliance, SLA adherence, and performance metrics.",
    actor: "System",
  },
];

const actorColors: Record<string, string> = {
  Admin: "bg-blue-100 text-blue-700",
  System: "bg-green-100 text-green-700",
  Driver: "bg-orange-100 text-orange-700",
};

const AFMWorkflow = () => {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center rounded-md gap-2 bg-primary/5 border border-primary/10 px-4 py-2 mb-6">
            <Icon icon="mdi:chart-timeline-variant" className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Trip Lifecycle</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            End-to-End <span className="text-primary">Trip Workflow</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            From roster creation to trip reports — a complete, automated workflow that handles every step of employee transport.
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
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${actorColors.Admin}`}>Admin</span>
            <span className="text-sm text-gray-500">Manual action by transport manager</span>
          </div>
          <div className="flex items-center gap-2">
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${actorColors.System}`}>System</span>
            <span className="text-sm text-gray-500">Automated by AFM</span>
          </div>
          <div className="flex items-center gap-2">
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${actorColors.Driver}`}>Driver</span>
            <span className="text-sm text-gray-500">Action via Driver App</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AFMWorkflow;
