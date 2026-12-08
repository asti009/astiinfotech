"use client";

import React from "react";
import { Icon } from "@iconify/react";

const steps = [
  {
    step: "1",
    icon: "mdi:magnify",
    title: "Find Available Space",
    description: "Browse interactive floor plans to see real-time availability. Filter by amenities, location, or team proximity.",
  },
  {
    step: "2",
    icon: "mdi:calendar-check",
    title: "Book in Seconds",
    description: "Reserve your desk or parking spot with a single tap. Set recurring bookings for regular office days.",
  },
  {
    step: "3",
    icon: "mdi:qrcode-scan",
    title: "Check In on Arrival",
    description: "Confirm your presence via mobile app, QR code, or badge scan. Unreserved desks are auto-released for others.",
  },
  {
    step: "4",
    icon: "mdi:briefcase-check",
    title: "Work & Collaborate",
    description: "Find teammates on the floor plan, book nearby, and make the most of your time in the office.",
  },
];

const WorkspaceHowItWorks = () => {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center rounded-md gap-2 bg-primary/5 border border-primary/10 px-4 py-2 mb-6">
            <Icon icon="mdi:gesture-tap" className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">How It Works</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Book Your Workspace in <span className="text-primary">4 Simple Steps</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our intuitive platform makes desk and parking booking effortless. 
            Employees can find and reserve the perfect spot in seconds.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-4 gap-6 lg:gap-8">
          {steps.map((item, index) => (
            <div key={index} className="relative">
              {/* Connector Line */}
              {index < 3 && (
                <div className="hidden md:block absolute top-12 left-1/2 w-full h-0.5 bg-gradient-to-r from-primary to-primary/30 z-0" />
              )}

              <div className="relative z-10 text-center">
                <div className="w-24 h-24 mx-auto bg-primary rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-primary/20">
                  <Icon icon={item.icon} className="w-12 h-12 text-white" />
                </div>
                <div className="absolute top-0 right-1/4 w-8 h-8 bg-gray-900 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkspaceHowItWorks;
