"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";

const platformFeatures = [
  {
    id: "tracking",
    title: "Live Location Tracking and Alerts",
    description: "Monitor field staff locations during authorised working activities and review team movements through the dashboard. Alerts help managers identify missed assignments or deviations.",
    icon: "mdi:map-marker-radius",
    features: [
      "Track field agents' live locations through the dashboard",
      "Monitor team movements during working hours",
      "Identify missed tasks and deviations from planned routes",
    ],
  },
  {
    id: "verification",
    title: "Geo-Tagged Visit Verification",
    description: "Record field visits with relevant location and time information. Support consistent verification of borrower meetings through digital records.",
    icon: "mdi:map-marker-check",
    features: [
      "Record visit locations and timestamps",
      "Capture geo-tagged photographs and visit details",
      "Review visit completion records through dashboard",
    ],
  },
  {
    id: "leads",
    title: "Lead and Case Allocation",
    description: "Organise lead assignments and field responsibilities through structured workflows. Help sourcing and verification teams manage workloads.",
    icon: "mdi:account-arrow-right",
    features: [
      "Assign leads to relevant field officers",
      "Manage case responsibilities across teams",
      "Track assigned tasks and follow-up requirements",
    ],
  },
  {
    id: "collection",
    title: "Collection Beat Planning",
    description: "Plan daily collection visits and organise assigned borrower follow-ups. Give collection executives structured schedules to support account coverage.",
    icon: "mdi:calendar-clock",
    features: [
      "Create daily schedules for collection executives",
      "Prioritise overdue accounts and borrower follow-ups",
      "Monitor planned visits and completed activities",
    ],
  },
  {
    id: "forms",
    title: "Dynamic Digital Forms",
    description: "Replace paper-based field documentation with configurable digital forms. Capture borrower information, verification details and supporting documents.",
    icon: "mdi:form-select",
    features: [
      "Record borrower details using digital forms",
      "Capture verification information and visit outcomes",
      "Upload supporting documents and photographs",
    ],
  },
  {
    id: "dashboard",
    title: "Manager Dashboard and Reports",
    description: "Review field attendance, activity records, visit completion and performance information through a centralised interface.",
    icon: "mdi:view-dashboard-outline",
    features: [
      "Review attendance and field activity records",
      "Monitor visit completion and team performance",
      "Access reports to identify pending tasks and gaps",
    ],
  },
];

const BFSIPlatform: React.FC = () => {
  const [activeTab, setActiveTab] = useState("tracking");
  const activeFeature = platformFeatures.find((f) => f.id === activeTab);

  return (
    <section className="py-16 lg:py-24 bg-grey">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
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
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black mb-4">
            Everything for Banking Field Operations
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Comprehensive tools designed for loan sourcing, verification, and collections.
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
              className="bg-white rounded-2xl p-8 shadow-lg border border-black/5 max-w-5xl mx-auto"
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
                  <p className="text-gray-600 mb-6">
                    {activeFeature.description}
                  </p>
                  <ul className="space-y-3">
                    {activeFeature.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                          <Icon icon="mdi:check" className="w-3 h-3 text-green-600" />
                        </div>
                        <span className="text-gray-700 text-sm">{feature}</span>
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
                    <p className="text-gray-400 text-sm">
                      {activeFeature.title.split(" ").slice(0, 2).join(" ")} View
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

export default BFSIPlatform;
