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
  color: string;
}

const solutions: Solution[] = [
  {
    id: "imprint",
    title: "IMPRINT",
    shortName: "Field Force Performance Monitoring",
    description: "AI-powered field force performance monitoring solution for enhanced efficiency and visibility of field teams.",
    icon: "mdi:account-group",
    href: "/solutions/imprint",
    color: "from-blue-500 to-blue-600",
  },
  {
    id: "afm",
    title: "AFM",
    shortName: "Employee Transport Automation (ETS)",
    description: "Seamless employee transport management at your fingertips. Safety, routing, rostering, analytics and more.",
    icon: "mdi:bus-clock",
    href: "/solutions/afm",
    color: "from-green-500 to-green-600",
  },
  {
    id: "trakom",
    title: "TRAKOM",
    shortName: "School Security Solution",
    description: "End-to-end student security with a single App, for worry-free school commute and seamless parent-school communication.",
    icon: "mdi:school",
    href: "/solutions/trakom",
    color: "from-purple-500 to-purple-600",
  },
  {
    id: "video-kyc",
    title: "Video KYC",
    shortName: "Video Customer Identification",
    description: "RBI-compliant digitized customer onboarding in minutes. AI-driven face detection & liveness checks with real-time verification.",
    icon: "mdi:face-recognition",
    href: "/solutions/video-kyc",
    color: "from-orange-500 to-orange-600",
  },
  {
    id: "dialtm",
    title: "DialTM",
    shortName: "Video Conferencing Solution",
    description: "Video collaboration tool for seamless online communication. Customizable, easily integrated with existing ERPs.",
    icon: "mdi:video-box",
    href: "/solutions/dialtm",
    color: "from-cyan-500 to-cyan-600",
  },
  {
    id: "mshop",
    title: "mShop",
    shortName: "Live Video Shopping",
    description: "Live video shopping experience through video calls between buyers and sellers. Revolutionizing e-commerce with personalized experience.",
    icon: "mdi:shopping",
    href: "/solutions/mshop",
    color: "from-pink-500 to-pink-600",
  },
  {
    id: "vtms",
    title: "VTMS",
    shortName: "Fleet Management Solution",
    description: "Enhanced fleet efficiency & visibility with multiple tracking metrics. Fleet optimization, maintenance, fuel analytics, and compliance.",
    icon: "mdi:truck-delivery",
    href: "/solutions/vtms",
    color: "from-indigo-500 to-indigo-600",
  },
  {
    id: "workspace",
    title: "Workspace Management",
    shortName: "Workspace Solution",
    description: "360-degree workspace management solution for future-ready workplaces. Optimize resources, enhance productivity & collaboration.",
    icon: "mdi:office-building",
    href: "/solutions/workspace",
    color: "from-teal-500 to-teal-600",
  },
  {
    id: "ai-assist",
    title: "AI Assist",
    shortName: "AI Powered Customer Support",
    description: "Always-on, AI-powered support that scales with your growth. Learns from every interaction and resolves issues instantly.",
    icon: "mdi:robot",
    href: "/solutions/ai-assist",
    color: "from-red-500 to-red-600",
  },
];

const SolutionsGrid: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-white dark:bg-darkmode">
      <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-white mb-4">
            Empowering Businesses with Smart Solutions
          </h2>
          <p className="text-lg text-black/60 dark:text-white/60 max-w-2xl mx-auto">
            Our AI-powered suite of products is designed to provide unparalleled convenience and accessibility for your business needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {solutions.map((solution, index) => (
            <motion.div
              key={solution.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Link href={solution.href}>
                <div className="group bg-grey dark:bg-darklight rounded-xl p-6 h-full hover:shadow-xl transition-all duration-300 border border-transparent hover:border-primary/20">
                  <div className={`w-14 h-14 rounded-lg bg-gradient-to-r ${solution.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon icon={solution.icon} className="text-white text-2xl" />
                  </div>
                  <h3 className="text-xl font-bold text-black dark:text-white mb-1">
                    {solution.title}
                  </h3>
                  <p className="text-sm font-medium text-primary mb-3">
                    {solution.shortName}
                  </p>
                  <p className="text-black/60 dark:text-white/60 text-sm leading-relaxed mb-4">
                    {solution.description}
                  </p>
                  <div className="flex items-center text-primary font-medium text-sm group-hover:gap-2 transition-all duration-300">
                    <span>Know More</span>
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

export default SolutionsGrid;
