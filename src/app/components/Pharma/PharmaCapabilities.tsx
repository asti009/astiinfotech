"use client";
import React from "react";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";

const capabilities = [
  {
    title: "Attendance and Timesheets",
    description: "Maintain digital attendance records and review check-in and check-out information.",
    icon: "mdi:clock-check-outline",
  },
  {
    title: "Expense and Conveyance Management",
    description: "Allow representatives to submit travel expenses and supporting bills digitally.",
    icon: "mdi:receipt-text-outline",
  },
  {
    title: "Leave Management",
    description: "Digitize leave requests and approval workflows. Help managers coordinate representative availability and maintain visibility into team schedules.",
    icon: "mdi:calendar-remove-outline",
  },
  {
    title: "Task Management",
    description: "Assign field activities, follow-ups and other operational tasks to medical representatives.",
    icon: "mdi:checkbox-marked-outline",
  },
  {
    title: "Built-in Meetings & Bulletins",
    description: "Use available meeting and bulletin features to share important updates, communicate sales priorities and coordinate distributed field teams.",
    icon: "mdi:bullhorn-outline",
  },
  {
    title: "Predictive Insights",
    description: "Use available reporting and analytics capabilities to review field activities, visit history and territory coverage.",
    icon: "mdi:chart-timeline-variant",
  },
];

const PharmaCapabilities: React.FC = () => {
  return (
    <section className="py-16 lg:py-24 bg-white">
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
            Additional Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-black mb-4">
            Beyond Field Tracking
          </h2>
          <p className="text-black/60 max-w-2xl mx-auto">
            Complete workforce management tools to handle every aspect of your field operations.
          </p>
        </motion.div>

        {/* Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((capability, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-grey rounded-xl p-6 border border-black/5 hover:border-primary/20 hover:shadow-lg transition-all duration-300 group"
            >
              {/* Icon */}
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <Icon icon={capability.icon} className="w-6 h-6 text-primary group-hover:text-white transition-colors duration-300" />
              </div>

              {/* Content */}
              <h3 className="text-lg font-semibold text-black mb-2">
                {capability.title}
              </h3>
              <p className="text-black/60 text-sm leading-relaxed">
                {capability.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PharmaCapabilities;
