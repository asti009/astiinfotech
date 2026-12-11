"use client";
import React from "react";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";

const solutions = [
  {
    number: "1",
    title: "Manage the Entire Field Lending Journey",
    description: "Support field activities across loan sourcing, borrower verification and collections within one connected platform.",
    icon: "mdi:account-credit-card-outline",
  },
  {
    number: "2",
    title: "Purpose-Built Apps for Field Teams and Managers",
    description: "Equip field agents with a dedicated mobile application while giving managers access to a sales management app and web dashboard.",
    icon: "mdi:cellphone-cog",
  },
  {
    number: "3",
    title: "Connect Field Activities with Existing Systems",
    description: "Reduce information silos by connecting field workflows with compatible CRM and Loan Origination System (LOS) environments.",
    icon: "mdi:connection",
  },
  {
    number: "4",
    title: "Configure Workflows for Lending Operations",
    description: "Organise field schedules, borrower visits, verification activities, digital forms and collection beats around your operational requirements.",
    icon: "mdi:cog-outline",
  },
  {
    number: "5",
    title: "Support Distributed Teams at Scale",
    description: "Bring field activity records and management reporting into a shared platform for complete visibility across branches.",
    icon: "mdi:account-group-outline",
  },
];

const BFSIWhyImprint: React.FC = () => {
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
            Solutions for Every Lending Challenge
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            IMPRINT addresses each pain point with purpose-built features for banking field operations.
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

export default BFSIWhyImprint;
