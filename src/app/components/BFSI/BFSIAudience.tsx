"use client";
import React from "react";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";

const audiences = [
  {
    title: "Loan Sourcing and Sales Officers",
    description: "Organise assigned leads, customer information and daily schedules through a mobile workflow.",
    icon: "mdi:account-tie-outline",
    color: "from-blue-500 to-blue-600",
  },
  {
    title: "Field Verification Officers",
    description: "Access assigned verification activities, capture relevant site photographs and complete digital forms.",
    icon: "mdi:clipboard-check-outline",
    color: "from-green-500 to-green-600",
  },
  {
    title: "Collection Executives",
    description: "Plan daily collection beats, access relevant borrower information and record visit outcomes.",
    icon: "mdi:cash-multiple",
    color: "from-purple-500 to-purple-600",
  },
  {
    title: "Branch and Regional Managers",
    description: "Review field activity, attendance, visit coverage and operational reports through the management dashboard.",
    icon: "mdi:chart-areaspline",
    color: "from-orange-500 to-orange-600",
  },
];

const BFSIAudience: React.FC = () => {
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
            Who It's For
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black mb-4">
            Built for Every Role in Lending
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            From loan sourcing officers to branch managers, IMPRINT supports everyone in your lending organization.
          </p>
        </motion.div>

        {/* Audience Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {audiences.map((audience, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className={`w-14 h-14 bg-gradient-to-br ${audience.color} rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg`}>
                  <Icon icon={audience.icon} className="w-7 h-7 text-white" />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-black mb-2 group-hover:text-primary transition-colors duration-300">
                    {audience.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {audience.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BFSIAudience;
