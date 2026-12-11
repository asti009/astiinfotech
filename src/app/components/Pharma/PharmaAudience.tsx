"use client";
import React from "react";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";

const audiences = [
  {
    title: "Medical Representatives",
    description: "Organize doctor appointments, manage daily schedules and record field interactions through a mobile application.",
    icon: "mdi:account-tie-outline",
    color: "from-blue-500 to-blue-600",
  },
  {
    title: "Pharma Sales Managers",
    description: "Use available workforce information to coordinate representatives and identify operational gaps.",
    icon: "mdi:account-supervisor-outline",
    color: "from-green-500 to-green-600",
  },
  {
    title: "Regional Sales Managers",
    description: "Use available reports to understand visit coverage, compare performance and identify areas requiring additional support.",
    icon: "mdi:chart-areaspline",
    color: "from-purple-500 to-purple-600",
  },
  {
    title: "Field Operations Teams",
    description: "Coordinate schedules, attendance, expense documentation and field reporting through structured workflows.",
    icon: "mdi:account-group-outline",
    color: "from-orange-500 to-orange-600",
  },
];

const PharmaAudience: React.FC = () => {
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
            Who It's For
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-black mb-4">
            Built for Every Role in Pharma Sales
          </h2>
          <p className="text-black/60 max-w-2xl mx-auto">
            From field representatives to regional managers, IMPRINT supports everyone in your pharma sales organization.
          </p>
        </motion.div>

        {/* Audience Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {audiences.map((audience, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 border border-black/5 hover:shadow-xl transition-all duration-300 group"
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
                  <p className="text-black/60 text-sm leading-relaxed">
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

export default PharmaAudience;
