"use client";
import React from "react";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";

const solutions = [
  {
    number: "1",
    title: "Real-Time Field Workforce Visibility",
    description: "Give sales managers a clearer view of medical representatives' field activities through location tracking and centralized reporting.",
    icon: "mdi:map-marker-radius",
  },
  {
    number: "2",
    title: "Structured Doctor Visit Reporting",
    description: "Enable medical representatives to record visit details and capture relevant feedback through digital workflows.",
    icon: "mdi:clipboard-check-outline",
  },
  {
    number: "3",
    title: "Smarter Beat and Appointment Planning",
    description: "Organize doctor appointments, daily schedules and field routes through structured planning tools.",
    icon: "mdi:calendar-check",
  },
  {
    number: "4",
    title: "Paperless Field Documentation",
    description: "Allow representatives to record customer information, attach photographs and maintain accessible field records through the mobile application.",
    icon: "mdi:file-document-check-outline",
  },
  {
    number: "5",
    title: "Data-Driven Field Performance Insights",
    description: "Use available reports and analytics to review visit history, territory activity and representative performance.",
    icon: "mdi:chart-line",
  },
];

const PharmaWhyImprint: React.FC = () => {
  return (
    <section className="py-16 lg:py-24 bg-white">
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
            Why IMPRINT
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black mb-4">
            Solutions for Every Challenge
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            IMPRINT addresses each pain point with purpose-built features for pharma field operations.
          </p>
        </motion.div>

        {/* Solutions List */}
        <div className="max-w-4xl mx-auto space-y-4">
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative bg-grey rounded-xl p-6 border border-gray-100 hover:border-green-300 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="flex items-start gap-5">
                {/* Number */}
                <div className="w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center text-lg font-bold flex-shrink-0">
                  {solution.number}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold text-black mb-1 group-hover:text-green-600 transition-colors">
                        {solution.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {solution.description}
                      </p>
                    </div>
                    {/* Icon */}
                    <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon icon={solution.icon} className="w-6 h-6 text-green-500" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PharmaWhyImprint;
