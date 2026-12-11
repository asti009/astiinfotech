"use client";
import React from "react";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";

const steps = [
  {
    number: "1",
    title: "Organize Medical Representatives and Territories",
    description: "Set up team members, assigned territories and relevant customer records according to your operational structure.",
    icon: "mdi:account-group-outline",
  },
  {
    number: "2",
    title: "Plan Doctor Visits and Daily Beats",
    description: "Create structured schedules for appointments and field activities across territories.",
    icon: "mdi:calendar-clock",
  },
  {
    number: "3",
    title: "Record Doctor Visits and Feedback",
    description: "Use digital workflows to record visit details, capture relevant feedback and maintain customer interaction records.",
    icon: "mdi:clipboard-text-outline",
  },
  {
    number: "4",
    title: "Upload Digital Records",
    description: "Capture photographs, documents and other supporting information through mobile application features.",
    icon: "mdi:cloud-upload-outline",
  },
  {
    number: "5",
    title: "Review Field Activity and Performance",
    description: "Managers can review location information, attendance records, completed visits and field reports.",
    icon: "mdi:chart-box-outline",
  },
  {
    number: "6",
    title: "Coordinate Teams and Communicate Updates",
    description: "Use meeting, messaging or bulletin functionality to share operational updates.",
    icon: "mdi:message-text-outline",
  },
  {
    number: "7",
    title: "Make Informed Operational Decisions",
    description: "Use field reports, visit history and analytics to evaluate representative activity and territory coverage.",
    icon: "mdi:lightbulb-on-outline",
  },
];

const PharmaHowItWorks: React.FC = () => {
  return (
    <section className="py-16 lg:py-24 bg-grey">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 lg:mb-16"
        >
          <span className="inline-block text-primary text-sm font-semibold uppercase tracking-wider mb-3">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black mb-4">
            Simple Steps to Get Started
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Get started with IMPRINT in a few easy steps and see immediate improvements in field visibility.
          </p>
        </motion.div>

        {/* Steps Grid */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative bg-white rounded-xl p-6 border border-gray-100 hover:border-primary/30 hover:shadow-xl transition-all duration-300 group ${
                  index === 6 ? "md:col-start-1 lg:col-start-2" : ""
                }`}
              >
                {/* Step Number Badge */}
                <div className="absolute -top-3 -left-3 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold shadow-lg">
                  {step.number}
                </div>

                {/* Icon */}
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                  <Icon icon={step.icon} className="w-7 h-7 text-primary" />
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold text-black mb-2 group-hover:text-primary transition-colors">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PharmaHowItWorks;
