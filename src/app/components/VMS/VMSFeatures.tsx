"use client";

import React from "react";
import { Icon } from "@iconify/react";

const features = [
  {
    icon: "mdi:calendar-clock",
    title: "Pre-Registration",
    description: "Hosts can pre-register visitors, reducing wait times. Visitors receive QR codes via email for instant check-in upon arrival.",
  },
  {
    icon: "mdi:tablet-dashboard",
    title: "Self-Service Kiosk",
    description: "Touchscreen kiosk for visitor self check-in. Capture photos, collect signatures, and print badges automatically.",
  },
  {
    icon: "mdi:badge-account",
    title: "Instant Badge Printing",
    description: "Print professional visitor badges with photo, host details, and access areas. Customize badge templates per visitor type.",
  },
  {
    icon: "mdi:bell-alert",
    title: "Host Notifications",
    description: "Instant SMS, email, and app notifications to hosts when their visitors arrive. No more front desk phone calls.",
  },
  {
    icon: "mdi:shield-account",
    title: "Watchlist Screening",
    description: "Screen visitors against internal watchlists and blocklists in real-time. Alert security for flagged individuals.",
  },
  {
    icon: "mdi:file-document-check",
    title: "NDA & Document Signing",
    description: "Collect digital signatures on NDAs, safety agreements, and other documents during check-in.",
  },
  {
    icon: "mdi:door-open",
    title: "Access Control Integration",
    description: "Integrate with access control systems to grant temporary access based on visitor type and destination.",
  },
  {
    icon: "mdi:chart-timeline-variant",
    title: "Real-Time Dashboard",
    description: "Live dashboard showing current visitors, expected arrivals, overstays, and visitor analytics.",
  },
];

const VMSFeatures = () => {
  return (
    <section id="features" className="bg-white py-20 lg:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center rounded-md gap-2 bg-primary/5 border border-primary/10 px-4 py-2 mb-6">
            <Icon icon="mdi:star-four-points" className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Key Features</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Everything You Need for <span className="text-primary">Smart Visitor Management</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            From pre-registration to badge printing and analytics, our VMS gives you complete 
            control over visitor experiences and security compliance.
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

export default VMSFeatures;
