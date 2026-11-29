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
  color: string;
  solutions: string[];
}

const industries: Industry[] = [
  {
    id: "healthcare",
    title: "Healthcare",
    description: "Digital solutions for hospitals, clinics, and healthcare providers to improve patient care and operational efficiency.",
    icon: "mdi:hospital-building",
    href: "/industries/healthcare",
    color: "from-red-500 to-red-600",
    solutions: ["Video KYC", "AI Assist", "Workspace Management"],
  },
  {
    id: "education",
    title: "Education",
    description: "Smart solutions for schools, colleges, and educational institutions to enhance safety and learning experiences.",
    icon: "mdi:school",
    href: "/industries/education",
    color: "from-blue-500 to-blue-600",
    solutions: ["TRAKOM", "DialTM", "Workspace Management"],
  },
  {
    id: "banking-finance",
    title: "Banking & Finance",
    description: "Secure and compliant solutions for banks, NBFCs, and financial institutions to streamline operations.",
    icon: "mdi:bank",
    href: "/industries/banking-finance",
    color: "from-green-500 to-green-600",
    solutions: ["Video KYC", "AI Assist", "IMPRINT"],
  },
  {
    id: "ecommerce",
    title: "E-Commerce",
    description: "Innovative solutions for online retailers to enhance customer experience and boost conversions.",
    icon: "mdi:cart",
    href: "/industries/ecommerce",
    color: "from-purple-500 to-purple-600",
    solutions: ["mShop", "AI Assist", "VTMS"],
  },
  {
    id: "logistics",
    title: "Logistics & Transport",
    description: "Fleet management and tracking solutions for logistics companies to optimize operations and reduce costs.",
    icon: "mdi:truck-fast",
    href: "/industries/logistics",
    color: "from-orange-500 to-orange-600",
    solutions: ["VTMS", "AFM", "IMPRINT"],
  },
  {
    id: "manufacturing",
    title: "Manufacturing",
    description: "Smart factory solutions for manufacturers to improve productivity, safety, and workforce management.",
    icon: "mdi:factory",
    href: "/industries/manufacturing",
    color: "from-cyan-500 to-cyan-600",
    solutions: ["IMPRINT", "AFM", "Workspace Management"],
  },
];

const IndustriesGrid: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-white dark:bg-darkmode">
      <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-white mb-4">
            Industry-Specific Solutions
          </h2>
          <p className="text-lg text-black/60 dark:text-white/60 max-w-2xl mx-auto">
            We understand the unique challenges of different industries and provide tailored solutions to address them effectively.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {industries.map((industry, index) => (
            <motion.div
              key={industry.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Link href={industry.href}>
                <div className="group bg-grey dark:bg-darklight rounded-xl p-6 h-full hover:shadow-xl transition-all duration-300 border border-transparent hover:border-primary/20">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${industry.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon icon={industry.icon} className="text-white text-3xl" />
                  </div>
                  <h3 className="text-xl font-bold text-black dark:text-white mb-3">
                    {industry.title}
                  </h3>
                  <p className="text-black/60 dark:text-white/60 text-sm leading-relaxed mb-4">
                    {industry.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {industry.solutions.map((solution, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full"
                      >
                        {solution}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center text-primary font-medium text-sm group-hover:gap-2 transition-all duration-300">
                    <span>Explore Solutions</span>
                    <Icon icon="mdi:arrow-right" className="ml-1 group-hover:translate-x-1 transition-transform duration-300" />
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
