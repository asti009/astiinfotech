"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";

const platformFeatures = [
  {
    id: "tracking",
    title: "Live Location Tracking and Alerts",
    description: "Monitor medical representatives' field movements during authorized working activities and review location information through the dashboard.",
    icon: "mdi:map-marker-radius",
    features: [
      "View available field agent locations in real time",
      "Monitor team movements across assigned territories",
      "Identify configured alerts for missed tasks or route deviations",
    ],
  },
  {
    id: "verification",
    title: "Geo-Tagged Visit Verification",
    description: "Maintain location-linked records of doctor visits to support field activity monitoring and reporting.",
    icon: "mdi:map-marker-check",
    features: [
      "Record visit timestamps and location information",
      "Capture relevant photographs and visit details",
      "Review available visit records through the dashboard",
    ],
  },
  {
    id: "visits",
    title: "Doctor & Customer Visit Management",
    description: "Organize field interactions and maintain structured records for customer visits.",
    icon: "mdi:doctor",
    features: [
      "Manage assigned doctor visits and appointments",
      "Record visit details through digital workflows",
      "Maintain accessible customer interaction histories",
    ],
  },
  {
    id: "planning",
    title: "Beat Planning and Appointment Scheduling",
    description: "Help medical representatives structure their daily schedules and organize territory coverage.",
    icon: "mdi:calendar-check",
    features: [
      "Plan daily doctor visits and appointments",
      "Organize routes across assigned locations",
      "Track scheduled activities and visit completion",
    ],
  },
  {
    id: "forms",
    title: "Dynamic Digital Forms",
    description: "Replace paper-based field reports with digital information capture.",
    icon: "mdi:form-select",
    features: [
      "Record doctor feedback and relevant observations",
      "Upload supporting documents and photographs",
      "Standardize field reporting through configurable forms",
    ],
  },
  {
    id: "dashboard",
    title: "Manager Dashboard and Reports",
    description: "Bring field activity and workforce information together for easier operational monitoring.",
    icon: "mdi:view-dashboard-outline",
    features: [
      "Review attendance and representative activity records",
      "Monitor visit completion and territory coverage",
      "Access available reports to identify follow-up requirements",
    ],
  },
];

const PharmaPlatform: React.FC = () => {
  const [activeTab, setActiveTab] = useState("tracking");
  const activeFeature = platformFeatures.find((f) => f.id === activeTab);

  return (
    <section className="py-16 lg:py-24 bg-grey">
      <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-primary text-sm font-semibold uppercase tracking-wider mb-3">
            The Core Platform
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-black mb-4">
            Everything You Need for Field Force Management
          </h2>
          <p className="text-black/60 max-w-2xl mx-auto">
            Comprehensive tools designed specifically for pharmaceutical field operations.
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {platformFeatures.map((feature) => (
            <button
              key={feature.id}
              onClick={() => setActiveTab(feature.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 ${
                activeTab === feature.id
                  ? "bg-primary text-white shadow-lg"
                  : "bg-white text-black/70 hover:bg-black/5 border border-black/10"
              }`}
            >
              <Icon icon={feature.icon} className="w-5 h-5" />
              <span className="hidden sm:inline">{feature.title.split(" ").slice(0, 2).join(" ")}</span>
            </button>
          ))}
        </div>

        {/* Feature Content */}
        <AnimatePresence mode="wait">
          {activeFeature && (
            <motion.div
              key={activeFeature.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl p-8 shadow-lg border border-black/5"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                {/* Content */}
                <div>
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                    <Icon icon={activeFeature.icon} className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-black mb-3">
                    {activeFeature.title}
                  </h3>
                  <p className="text-black/60 mb-6">
                    {activeFeature.description}
                  </p>
                  <ul className="space-y-3">
                    {activeFeature.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                          <Icon icon="mdi:check" className="w-3 h-3 text-green-600" />
                        </div>
                        <span className="text-black/70 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Visual Placeholder */}
                <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-xl p-8 flex items-center justify-center min-h-[300px]">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <Icon icon={activeFeature.icon} className="w-10 h-10 text-primary" />
                    </div>
                    <p className="text-black/40 text-sm">
                      Interactive {activeFeature.title.split(" ").slice(0, 2).join(" ")} View
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default PharmaPlatform;
