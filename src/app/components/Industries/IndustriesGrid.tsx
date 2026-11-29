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
    id: "healthcare",
    title: "Healthcare",
    description: "Digital solutions for hospitals, clinics, and healthcare providers to improve patient care and operational efficiency.",
    icon: "mdi:hospital-building",
    href: "/industries/healthcare",
    solutions: ["Video KYC", "AI Assist", "Workspace Management"],
  },
  {
    id: "education",
    title: "Education",
    description: "Smart solutions for schools, colleges, and educational institutions to enhance safety and learning experiences.",
    icon: "mdi:school",
    href: "/industries/education",
    solutions: ["TRAKOM", "DialTM", "Workspace Management"],
  },
  {
    id: "banking-finance",
    title: "Banking & Finance",
    description: "Secure and compliant solutions for banks, NBFCs, and financial institutions to streamline operations.",
    icon: "mdi:bank",
    href: "/industries/banking-finance",
    solutions: ["Video KYC", "AI Assist", "IMPRINT"],
  },
  {
    id: "ecommerce",
    title: "E-Commerce",
    description: "Innovative solutions for online retailers to enhance customer experience and boost conversions.",
    icon: "mdi:cart",
    href: "/industries/ecommerce",
    solutions: ["mShop", "AI Assist", "VTMS"],
  },
  {
    id: "logistics",
    title: "Logistics & Transport",
    description: "Fleet management and tracking solutions for logistics companies to optimize operations and reduce costs.",
    icon: "mdi:truck-fast",
    href: "/industries/logistics",
    solutions: ["VTMS", "AFM", "IMPRINT"],
  },
  {
    id: "manufacturing",
    title: "Manufacturing",
    description: "Smart factory solutions for manufacturers to improve productivity, safety, and workforce management.",
    icon: "mdi:factory",
    href: "/industries/manufacturing",
    solutions: ["IMPRINT", "AFM", "Workspace Management"],
  },
];

const IndustriesGrid: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-white dark:bg-darkmode">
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
            className="text-3xl md:text-4xl font-bold text-black dark:text-white mt-3 mb-4"
          >
            Industry-Specific Solutions
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-lg text-black/60 dark:text-white/60 max-w-2xl mx-auto"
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
                <div className="group bg-white dark:bg-darklight rounded-2xl p-8 h-full border border-gray-100 dark:border-gray-800 hover:border-primary/30 hover:shadow-xl transition-all duration-300">
                  <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <Icon icon={industry.icon} className="text-primary text-3xl group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl font-bold text-black dark:text-white mb-3">
                    {industry.title}
                  </h3>
                  <p className="text-black/60 dark:text-white/60 text-sm leading-relaxed mb-5">
                    {industry.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {industry.solutions.map((solution, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-grey dark:bg-darkmode text-black/70 dark:text-white/70 px-3 py-1 rounded-full"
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
