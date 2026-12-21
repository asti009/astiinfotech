"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Icon } from "@iconify/react";

const benefits = [
  {
    title: "Reduce Operational Costs",
    description: "Automate manual processes and eliminate inefficiencies to cut operational costs by up to 40%.",
    icon: "mdi:cash-multiple",
    stat: "40%",
    statLabel: "Cost Savings",
  },
  {
    title: "Accelerate Decision Making",
    description: "Get real-time insights and predictions that help you make faster, more informed business decisions.",
    icon: "mdi:lightning-bolt",
    stat: "10x",
    statLabel: "Faster Insights",
  },
  {
    title: "Improve Accuracy",
    description: "Eliminate human error with AI-powered processes that deliver consistent, accurate results every time.",
    icon: "mdi:target",
    stat: "99.9%",
    statLabel: "Accuracy Rate",
  },
  {
    title: "Scale Effortlessly",
    description: "Handle growing workloads without adding headcount. Our AI scales automatically with your business.",
    icon: "mdi:trending-up",
    stat: "∞",
    statLabel: "Scalability",
  },
];

const AstiAIBenefits = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center rounded-full gap-2 bg-primary/5 border border-primary/10 px-4 py-1.5 mb-4">
              <Icon icon="mdi:star-shooting" className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Why ASTI AI</span>
            </span>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Business Benefits That
              <span className="block text-primary">Drive ROI</span>
            </h2>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              ASTI AI isn't just about technology — it's about delivering measurable 
              business outcomes that impact your bottom line.
            </p>

            {/* Benefits List */}
            <div className="space-y-6">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.title}
                  className="flex gap-4"
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
                    <Icon icon={benefit.icon} className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">{benefit.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{benefit.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Stats Cards */}
          <motion.div
            className="grid grid-cols-2 gap-4 lg:gap-6"
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.stat}
                className={`relative p-6 lg:p-8 rounded-2xl border ${
                  index === 0 
                    ? "bg-gradient-to-br from-primary to-rose-500 text-white border-transparent" 
                    : "bg-white border-gray-100 hover:border-gray-200"
                } transition-all duration-300 hover:shadow-xl`}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className={`text-4xl lg:text-5xl font-bold mb-2 ${
                  index === 0 ? "text-white" : "text-gray-900"
                }`}>
                  {benefit.stat}
                </div>
                <div className={`text-sm font-medium ${
                  index === 0 ? "text-white/80" : "text-gray-500"
                }`}>
                  {benefit.statLabel}
                </div>
                <div className={`absolute top-4 right-4 w-10 h-10 rounded-lg ${
                  index === 0 ? "bg-white/20" : "bg-gray-100"
                } flex items-center justify-center`}>
                  <Icon 
                    icon={benefit.icon} 
                    className={`w-5 h-5 ${index === 0 ? "text-white" : "text-gray-400"}`} 
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AstiAIBenefits;
