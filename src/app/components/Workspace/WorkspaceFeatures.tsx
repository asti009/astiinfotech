"use client";

import React from "react";
import { Icon } from "@iconify/react";

const features = [
  {
    icon: "mdi:floor-plan",
    title: "Interactive Floor Plans",
    description: "Visual floor maps let employees see exactly where desks are located, find colleagues, and book the perfect spot with a single click.",
  },
  {
    icon: "mdi:cellphone-check",
    title: "Mobile-First Booking",
    description: "Book desks and parking from anywhere using our mobile app. Reserve on the go, check in when you arrive, and release if plans change.",
  },
  {
    icon: "mdi:car-clock",
    title: "Parking Reservation",
    description: "Allocate parking spots efficiently with advance booking. No more circling the lot — employees know their spot before they arrive.",
  },
  // {
  //   icon: "mdi:account-group",
  //   title: "Find Your Team",
  //   description: "See where colleagues are sitting and book nearby. Perfect for collaboration days when teams need to work together.",
  // },
  {
    icon: "mdi:calendar-sync",
    title: "Calendar Integration",
    description: "Syncs with Microsoft 365 and Google Workspace. Desk bookings appear on your calendar, and meeting room availability is always current.",
  },
  {
    icon: "mdi:chart-timeline-variant",
    title: "Utilization Analytics",
    description: "Real-time dashboards show occupancy trends, peak hours, and underutilized spaces. Make data-driven decisions about your real estate.",
  },
  {
    icon: "mdi:shield-check",
    title: "No Ghost Bookings",
    description: "Auto-release desks when employees don't check in. No more reserved-but-empty desks blocking your workspace.",
  },
  {
    icon: "mdi:cog-sync",
    title: "Custom Booking Rules",
    description: "Set advance booking limits, recurring reservations, and department-specific policies. Full control over how your workspace operates.",
  },
];

const WorkspaceFeatures = () => {
  return (
    <section id="features" className="bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center rounded-md gap-2 bg-primary/5 border border-primary/10 px-4 py-2 mb-6">
            <Icon icon="mdi:star-four-points" className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Key Features</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Everything You Need for <span className="text-primary">Smart Workspace</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            From interactive floor plans to real-time analytics, our platform gives you complete 
            control over desk and parking allocation in your hybrid workplace.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-gray-50 rounded-2xl p-6 hover:bg-white hover:shadow-xl hover:border-primary/20 border border-transparent transition-all duration-300"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <Icon icon={feature.icon} className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkspaceFeatures;
