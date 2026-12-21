"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Icon } from "@iconify/react";

const features = [
  {
    icon: "mdi:flash",
    title: "Lightning Fast",
    description: "Process millions of data points in seconds with our optimized AI engine.",
  },
  {
    icon: "mdi:scale-balance",
    title: "Highly Scalable",
    description: "From startups to enterprises, our AI scales with your growth seamlessly.",
  },
  {
    icon: "mdi:shield-check",
    title: "Enterprise Security",
    description: "Bank-grade encryption and compliance with SOC 2, GDPR, and ISO 27001.",
  },
  {
    icon: "mdi:api",
    title: "Easy Integration",
    description: "RESTful APIs and pre-built connectors for popular enterprise systems.",
  },
  {
    icon: "mdi:tune",
    title: "Customizable",
    description: "Train models on your data for domain-specific accuracy and relevance.",
  },
  {
    icon: "mdi:headset",
    title: "24/7 Support",
    description: "Round-the-clock expert support to ensure your AI runs smoothly.",
  },
  {
    icon: "mdi:chart-box",
    title: "Rich Analytics",
    description: "Comprehensive dashboards and reports for complete visibility.",
  },
  {
    icon: "mdi:cloud-check",
    title: "Cloud Native",
    description: "Built for the cloud with 99.99% uptime and global availability.",
  },
];

const AstiAIFeatures = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 lg:py-28 bg-gray-900 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }} />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/20 rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center rounded-full gap-2 bg-white/5 border border-white/10 px-4 py-1.5 mb-4">
            <Icon icon="mdi:checkbox-marked-circle-outline" className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-white/90">Platform Features</span>
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Built for
            <span className="block bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
              Enterprise Excellence
            </span>
          </h2>
          <p className="text-lg text-gray-400">
            Every feature designed with enterprise needs in mind — security, 
            scalability, and seamless integration.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="group relative bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-purple-500/20 flex items-center justify-center mb-4 group-hover:from-primary/30 group-hover:to-purple-500/30 transition-colors">
                <Icon icon={feature.icon} className="w-6 h-6 text-primary" />
              </div>

              {/* Content */}
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <a 
            href="/contact" 
            className="group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-sm select-none transition-all duration-300 ease-in-out bg-white text-gray-900 hover:bg-gray-100 font-medium h-12 pl-5 pr-2 text-sm"
          >
            <span>See All Features</span>
            <span className="bg-gray-900 group-hover:bg-black rounded-sm p-1.5 flex items-center justify-center transition-colors duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#df0a0a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default AstiAIFeatures;
