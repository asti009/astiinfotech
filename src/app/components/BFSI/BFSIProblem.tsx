"use client";
import React from "react";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";

const problems = [
  {
    number: "1",
    title: "Limited Proof of Field Visits",
    description: "Managers often depend on updates from field agents to confirm completed borrower visits without reliable verification.",
    icon: "mdi:map-marker-off",
  },
  {
    number: "2",
    title: "Leads Lost Between Teams",
    description: "Loan applications frequently move between sourcing officers, verification teams and credit departments causing information gaps.",
    icon: "mdi:account-switch-outline",
  },
  {
    number: "3",
    title: "Documentation Delays Loan Processing",
    description: "Collecting KYC documents, site photographs, verification details and visit reports manually increases administrative work.",
    icon: "mdi:file-document-alert-outline",
  },
  {
    number: "4",
    title: "Unstructured Collection Activities",
    description: "Without planned collection beats, field executives struggle to prioritise overdue accounts, organise borrower visits and maintain follow-up schedules.",
    icon: "mdi:calendar-alert",
  },
  {
    number: "5",
    title: "Difficult-to-Verify Field Expenses",
    description: "Travel and conveyance claims can be difficult to reconcile when they lack corresponding trip records.",
    icon: "mdi:receipt-text-remove-outline",
  },
];

const BFSIProblem: React.FC = () => {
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
            Challenges in Banking Field Operations
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Banks and NBFCs face unique challenges in managing loan sourcing, verification, and collection field teams.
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

export default BFSIProblem;
