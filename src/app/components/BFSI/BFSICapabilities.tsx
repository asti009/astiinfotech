"use client";
import React from "react";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";

const capabilities = [
  {
    title: "Attendance and Timesheets",
    description: "Record check-in and check-out information, including location details. Help managers review attendance and maintain structured workforce records.",
    icon: "mdi:clock-check-outline",
  },
  {
    title: "Expense and Conveyance Management",
    description: "Allow field agents to submit travel expenses, conveyance claims and supporting bills digitally for reimbursement workflows.",
    icon: "mdi:receipt-text-outline",
  },
  {
    title: "Leave Management",
    description: "Digitise leave applications and approval processes. Help managers review requests without depending on paper forms or manual follow-ups.",
    icon: "mdi:calendar-remove-outline",
  },
  {
    title: "Task Management",
    description: "Assign one-off activities such as document collection, borrower re-visits and verification follow-ups. Track task status for visibility.",
    icon: "mdi:checkbox-marked-outline",
  },
  {
    title: "Built-in Meetings & Bulletins",
    description: "Use available meeting and communication tools to coordinate team discussions and share operational updates with field staff.",
    icon: "mdi:bullhorn-outline",
  },
  {
    title: "Predictive Insights",
    description: "Use available AI-enabled capabilities to support field performance analysis and regional activity monitoring.",
    icon: "mdi:chart-timeline-variant",
  },
];

const BFSICapabilities: React.FC = () => {
  return (
    <section className="py-16 lg:py-24 bg-white">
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
            Additional Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black mb-4">
            Beyond Field Tracking
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Complete workforce management tools to handle every aspect of your lending operations.
          </p>
        </motion.div>

        {/* Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {capabilities.map((capability, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-grey rounded-xl p-6 border border-gray-100 hover:border-primary/20 hover:shadow-lg transition-all duration-300 group"
            >
              {/* Icon */}
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <Icon icon={capability.icon} className="w-6 h-6 text-primary group-hover:text-white transition-colors duration-300" />
              </div>

              {/* Content */}
              <h3 className="text-lg font-semibold text-black mb-2">
                {capability.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {capability.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BFSICapabilities;
