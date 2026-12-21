"use client";

import React, { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";

const useCases = [
  {
    id: "transport",
    icon: "mdi:bus-clock",
    title: "Smart Transport",
    subtitle: "AI-Powered Fleet Intelligence",
    description: "Optimize routes, predict delays, and automate scheduling with AI that learns from your transport patterns. Reduce costs by up to 30% while improving on-time performance.",
    benefits: [
      "Predictive route optimization",
      "Real-time delay forecasting",
      "Automated scheduling",
      "Fuel consumption analysis",
    ],
    stats: { value: "30%", label: "Cost Reduction" },
    color: "primary",
  },
  {
    id: "workplace",
    icon: "mdi:office-building",
    title: "Smart Workplace",
    subtitle: "Intelligent Office Management",
    description: "Create adaptive workspaces that respond to employee behavior. AI manages everything from desk allocation to energy consumption for maximum efficiency.",
    benefits: [
      "Smart space utilization",
      "Predictive maintenance",
      "Energy optimization",
      "Visitor intelligence",
    ],
    stats: { value: "40%", label: "Space Efficiency" },
    color: "purple",
  },
  {
    id: "hr",
    icon: "mdi:account-group",
    title: "HR Analytics",
    subtitle: "Data-Driven People Decisions",
    description: "Transform HR with AI insights on employee engagement, attrition risk, and talent acquisition. Make better people decisions backed by data.",
    benefits: [
      "Attrition prediction",
      "Engagement scoring",
      "Talent matching",
      "Performance forecasting",
    ],
    stats: { value: "50%", label: "Faster Hiring" },
    color: "blue",
  },
  {
    id: "operations",
    icon: "mdi:cog-sync",
    title: "Operations AI",
    subtitle: "Automated Business Processes",
    description: "Streamline operations with intelligent automation. From document processing to approval workflows, AI handles the routine so your team can focus on strategic work.",
    benefits: [
      "Document automation",
      "Workflow intelligence",
      "Anomaly detection",
      "Process mining",
    ],
    stats: { value: "85%", label: "Time Saved" },
    color: "green",
  },
];

const AstiAIUseCases = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCase, setActiveCase] = useState(useCases[0].id);

  const activeData = useCases.find((uc) => uc.id === activeCase)!;

  const colorClasses = {
    primary: {
      bg: "bg-primary/10",
      text: "text-primary",
      border: "border-primary",
      gradient: "from-primary to-rose-500",
    },
    purple: {
      bg: "bg-purple-500/10",
      text: "text-purple-600",
      border: "border-purple-500",
      gradient: "from-purple-500 to-indigo-500",
    },
    blue: {
      bg: "bg-blue-500/10",
      text: "text-blue-600",
      border: "border-blue-500",
      gradient: "from-blue-500 to-cyan-500",
    },
    green: {
      bg: "bg-green-500/10",
      text: "text-green-600",
      border: "border-green-500",
      gradient: "from-green-500 to-emerald-500",
    },
  };

  return (
    <section ref={ref} className="py-20 lg:py-28 bg-white relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center rounded-full gap-2 bg-primary/5 border border-primary/10 px-4 py-1.5 mb-4">
            <Icon icon="mdi:lightbulb-on-outline" className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Use Cases</span>
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            AI Solutions for
            <span className="block text-primary">Every Challenge</span>
          </h2>
          <p className="text-lg text-gray-600">
            Discover how ASTI AI transforms different areas of your business 
            with intelligent automation and predictive insights.
          </p>
        </motion.div>

        {/* Use Cases Tabs */}
        <motion.div 
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {useCases.map((useCase) => {
            const colors = colorClasses[useCase.color as keyof typeof colorClasses];
            const isActive = activeCase === useCase.id;
            
            return (
              <button
                key={useCase.id}
                onClick={() => setActiveCase(useCase.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-sm transition-all duration-300 ${
                  isActive 
                    ? `${colors.bg} ${colors.text} ${colors.border} border-2` 
                    : "bg-gray-100 text-gray-600 border-2 border-transparent hover:bg-gray-200"
                }`}
              >
                <Icon icon={useCase.icon} className="w-5 h-5" />
                <span>{useCase.title}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Active Use Case Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCase}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            {/* Left - Content */}
            <div>
              <div className={`inline-flex items-center gap-2 ${colorClasses[activeData.color as keyof typeof colorClasses].bg} rounded-lg px-4 py-2 mb-6`}>
                <Icon 
                  icon={activeData.icon} 
                  className={`w-6 h-6 ${colorClasses[activeData.color as keyof typeof colorClasses].text}`} 
                />
                <span className={`text-sm font-semibold ${colorClasses[activeData.color as keyof typeof colorClasses].text}`}>
                  {activeData.subtitle}
                </span>
              </div>

              <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                {activeData.title}
              </h3>

              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                {activeData.description}
              </p>

              {/* Benefits List */}
              <div className="space-y-3 mb-8">
                {activeData.benefits.map((benefit, index) => (
                  <motion.div
                    key={benefit}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className={`w-6 h-6 rounded-full ${colorClasses[activeData.color as keyof typeof colorClasses].bg} flex items-center justify-center`}>
                      <Icon icon="mdi:check" className={`w-4 h-4 ${colorClasses[activeData.color as keyof typeof colorClasses].text}`} />
                    </div>
                    <span className="text-gray-700 font-medium">{benefit}</span>
                  </motion.div>
                ))}
              </div>

              {/* CTA */}
              <a 
                href="/contact" 
                className="group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-sm select-none transition-all duration-300 ease-in-out border border-black bg-black text-white hover:bg-white hover:text-black font-medium h-12 pl-5 pr-2 text-sm"
              >
                <span>Learn More</span>
                <span className="bg-white group-hover:bg-black rounded-sm p-1.5 flex items-center justify-center transition-colors duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#df0a0a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </span>
              </a>
            </div>

            {/* Right - Visual */}
            <div className="relative">
              <div className={`bg-gradient-to-br ${colorClasses[activeData.color as keyof typeof colorClasses].gradient} p-1 rounded-2xl`}>
                <div className="bg-white rounded-xl p-8">
                  {/* Stats Card */}
                  <div className="text-center mb-8">
                    <div className={`text-6xl lg:text-7xl font-bold bg-gradient-to-r ${colorClasses[activeData.color as keyof typeof colorClasses].gradient} bg-clip-text text-transparent mb-2`}>
                      {activeData.stats.value}
                    </div>
                    <div className="text-gray-600 font-medium">{activeData.stats.label}</div>
                  </div>

                  {/* Animated Bars */}
                  <div className="space-y-4">
                    {[80, 65, 90, 75].map((width, index) => (
                      <div key={index}>
                        <div className="flex justify-between text-xs text-gray-500 mb-1">
                          <span>Metric {index + 1}</span>
                          <span>{width}%</span>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                          <motion.div
                            className={`h-full bg-gradient-to-r ${colorClasses[activeData.color as keyof typeof colorClasses].gradient} rounded-full`}
                            initial={{ width: 0 }}
                            animate={{ width: `${width}%` }}
                            transition={{ duration: 1, delay: index * 0.1 }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating Badge */}
              <motion.div 
                className="absolute -top-4 -right-4 bg-white rounded-xl shadow-xl p-4 border border-gray-100"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${colorClasses[activeData.color as keyof typeof colorClasses].gradient} flex items-center justify-center`}>
                    <Icon icon="mdi:trending-up" className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-gray-900">+127%</div>
                    <div className="text-xs text-gray-500">Efficiency</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default AstiAIUseCases;
