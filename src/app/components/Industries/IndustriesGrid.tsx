"use client";
import React from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

interface Industry {
  id: string;
  title: string;
  description: string;
  icon: string;
  href: string;
  solutions: string[];
}

const industries: Industry[] = [
  {
    id: "pharma",
    title: "Pharma",
    description: "Field force management for pharma sales with doctor visit tracking and territory coverage.",
    icon: "mdi:pill",
    href: "/industries/healthcare",
    solutions: ["IMPRINT", "AI Assist", "DialTM"],
  },
  {
    id: "education",
    title: "Education",
    description: "EdTech solutions for modern learning with school bus tracking and student safety.",
    icon: "mdi:school",
    href: "/industries/education",
    solutions: ["TRAKOM", "DialTM", "Workspace Management"],
  },
  {
    id: "banking-finance",
    title: "Banks & NBFCs",
    description: "Field force management for lending operations including loan sourcing and collections.",
    icon: "mdi:bank",
    href: "/industries/banking-finance",
    solutions: ["IMPRINT", "AI Assist", "DialTM"],
  },
  {
    id: "logistics",
    title: "Logistics",
    description: "Fleet tracking & delivery management with real-time visibility and route optimization.",
    icon: "mdi:truck-fast",
    href: "/industries/logistics",
    solutions: ["TRAKOM", "IMPRINT"],
  },
  {
    id: "corporate-transport",
    title: "Corporate Transport",
    description: "Employee transportation management with rostering, tracking, and safety features.",
    icon: "mdi:bus",
    href: "/industries/corporate-transport",
    solutions: ["AFM"],
  },
];

const IndustriesGrid: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-primary font-semibold text-sm uppercase tracking-wider"
          >
            Industries
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-black mt-3 mb-4"
          >
            Industry-Specific Solutions
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-lg text-black/60 max-w-2xl mx-auto"
          >
            We understand the unique challenges of different industries and provide tailored solutions to address them effectively.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map((industry, index) => (
            <motion.div
              key={industry.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
            >
              <Link href={industry.href}>
                <div className="group bg-white rounded-2xl p-8 h-full border border-gray-100 hover:border-primary/30 hover:shadow-xl transition-all duration-300">
                  <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <Icon icon={industry.icon} className="text-primary text-3xl group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl font-bold text-black mb-3">
                    {industry.title}
                  </h3>
                  <p className="text-black/60 text-sm leading-relaxed mb-5">
                    {industry.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {industry.solutions.map((solution, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-grey text-black/70 px-3 py-1 rounded-full"
                      >
                        {solution}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center text-primary font-semibold text-sm">
                    <span>Explore Solutions</span>
                    <Icon icon="mdi:arrow-right" className="ml-2 group-hover:translate-x-2 transition-transform duration-300" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustriesGrid;
