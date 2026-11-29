"use client";
import React from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

interface Solution {
  id: string;
  title: string;
  shortName: string;
  description: string;
  icon: string;
  href: string;
}

const solutions: Solution[] = [
  {
    id: "imprint",
    title: "IMPRINT",
    shortName: "Field Force Performance Monitoring",
    description: "AI-powered field force performance monitoring solution for enhanced efficiency and visibility of field teams.",
    icon: "mdi:account-group",
    href: "/solutions/imprint",
  },
  {
    id: "afm",
    title: "AFM",
    shortName: "Employee Transport Automation (ETS)",
    description: "Seamless employee transport management at your fingertips. Safety, routing, rostering, analytics and more.",
    icon: "mdi:bus-clock",
    href: "/solutions/afm",
  },
  {
    id: "trakom",
    title: "TRAKOM",
    shortName: "School Security Solution",
    description: "End-to-end student security with a single App, for worry-free school commute and seamless parent-school communication.",
    icon: "mdi:school",
    href: "/solutions/trakom",
  },
  {
    id: "video-kyc",
    title: "Video KYC",
    shortName: "Video Customer Identification",
    description: "RBI-compliant digitized customer onboarding in minutes. AI-driven face detection & liveness checks with real-time verification.",
    icon: "mdi:face-recognition",
    href: "/solutions/video-kyc",
  },
  {
    id: "dialtm",
    title: "DialTM",
    shortName: "Video Conferencing Solution",
    description: "Video collaboration tool for seamless online communication. Customizable, easily integrated with existing ERPs.",
    icon: "mdi:video-box",
    href: "/solutions/dialtm",
  },
  {
    id: "mshop",
    title: "mShop",
    shortName: "Live Video Shopping",
    description: "Live video shopping experience through video calls between buyers and sellers. Revolutionizing e-commerce with personalized experience.",
    icon: "mdi:shopping",
    href: "/solutions/mshop",
  },
  {
    id: "vtms",
    title: "VTMS",
    shortName: "Fleet Management Solution",
    description: "Enhanced fleet efficiency & visibility with multiple tracking metrics. Fleet optimization, maintenance, fuel analytics, and compliance.",
    icon: "mdi:truck-delivery",
    href: "/solutions/vtms",
  },
  {
    id: "workspace",
    title: "Workspace Management",
    shortName: "Workspace Solution",
    description: "360-degree workspace management solution for future-ready workplaces. Optimize resources, enhance productivity & collaboration.",
    icon: "mdi:office-building",
    href: "/solutions/workspace",
  },
  {
    id: "ai-assist",
    title: "AI Assist",
    shortName: "AI Powered Customer Support",
    description: "Always-on, AI-powered support that scales with your growth. Learns from every interaction and resolves issues instantly.",
    icon: "mdi:robot",
    href: "/solutions/ai-assist",
  },
];

const SolutionsGrid: React.FC = () => {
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
            Our Solutions
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-black dark:text-white mt-3 mb-4"
          >
            Empowering Businesses with Smart Solutions
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-lg text-black/60 dark:text-white/60 max-w-2xl mx-auto"
          >
            Our AI-powered suite of products is designed to provide unparalleled convenience and accessibility for your business needs.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <motion.div
              key={solution.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
            >
              <Link href={solution.href}>
                <div className="group bg-white dark:bg-darklight rounded-2xl p-8 h-full border border-gray-100 dark:border-gray-800 hover:border-primary/30 hover:shadow-xl transition-all duration-300">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <Icon icon={solution.icon} className="text-primary text-2xl group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl font-bold text-black dark:text-white mb-2">
                    {solution.title}
                  </h3>
                  <p className="text-sm font-medium text-primary mb-3">
                    {solution.shortName}
                  </p>
                  <p className="text-black/60 dark:text-white/60 text-sm leading-relaxed mb-5">
                    {solution.description}
                  </p>
                  <div className="flex items-center text-primary font-semibold text-sm">
                    <span>Know More</span>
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

export default SolutionsGrid;
