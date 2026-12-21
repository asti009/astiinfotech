"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Icon } from "@iconify/react";

const features = [
  {
    icon: "mdi:message-text-fast-outline",
    title: "Instant Answers",
    description: "Get accurate responses to your questions in seconds, powered by advanced RAG technology.",
  },
  {
    icon: "mdi:brain",
    title: "Smart Understanding",
    description: "Understands context and intent, providing relevant answers even for complex queries.",
  },
  {
    icon: "mdi:clock-outline",
    title: "24/7 Available",
    description: "Always online and ready to help, no waiting time or scheduling needed.",
  },
  {
    icon: "mdi:database-search-outline",
    title: "Knowledge Base",
    description: "Trained on your business data to provide accurate, company-specific information.",
  },
  {
    icon: "mdi:shield-check-outline",
    title: "Secure & Private",
    description: "Enterprise-grade security ensures your data and conversations stay protected.",
  },
  {
    icon: "mdi:devices",
    title: "Works Everywhere",
    description: "Access from any device - desktop, tablet, or mobile with a seamless experience.",
  },
];

const AstiAIFeatures = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div 
          className="text-center max-w-2xl mx-auto mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Why Choose <span className="text-primary">ASTI AI</span>?
          </h2>
          <p className="text-lg text-gray-600">
            Simple, powerful, and built to help you get answers fast.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="bg-white rounded-xl p-6 border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <Icon icon={feature.icon} className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AstiAIFeatures;
