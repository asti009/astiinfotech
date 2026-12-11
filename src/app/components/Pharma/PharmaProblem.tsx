"use client";
import React from "react";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";

const problems = [
  {
    number: "1",
    title: "Limited Visibility into Doctor Visits",
    description: "Sales managers need reliable information about planned appointments, completed visits and territory coverage.",
    icon: "mdi:eye-off-outline",
  },
  {
    number: "2",
    title: "Unstructured Territory and Beat Planning",
    description: "Medical representatives often need to coordinate multiple doctor appointments across different locations.",
    icon: "mdi:map-marker-off",
  },
  {
    number: "3",
    title: "Delayed Doctor Feedback and Field Reports",
    description: "Manual reporting can delay the collection of doctor feedback, product-related observations and market insights.",
    icon: "mdi:clock-alert-outline",
  },
  {
    number: "4",
    title: "Repetitive Documentation",
    description: "Recording visit details, maintaining customer information and preparing daily reports manually creates additional administrative work.",
    icon: "mdi:file-document-alert-outline",
  },
  {
    number: "5",
    title: "Limited Customer and Territory Insights",
    description: "When visit history, feedback and activity records are scattered across different systems, managers find it difficult to compare territory performance.",
    icon: "mdi:chart-bar-stacked",
  },
];

const PharmaProblem: React.FC = () => {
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
            The Problem
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black mb-4">
            Challenges in Pharma Field Operations
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Pharmaceutical companies face unique challenges in managing their field force effectively.
          </p>
        </motion.div>

        {/* Problems List */}
        <div className="max-w-4xl mx-auto space-y-4">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative bg-white rounded-xl p-6 border border-gray-100 hover:border-primary/30 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="flex items-start gap-5">
                {/* Number */}
                <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center text-lg font-bold flex-shrink-0">
                  {problem.number}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold text-black mb-1 group-hover:text-primary transition-colors">
                        {problem.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {problem.description}
                      </p>
                    </div>
                    {/* Icon */}
                    <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon icon={problem.icon} className="w-6 h-6 text-red-400" />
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

export default PharmaProblem;
