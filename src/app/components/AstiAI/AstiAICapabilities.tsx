"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Icon } from "@iconify/react";

const capabilities = [
  {
    icon: "mdi:chart-timeline-variant",
    title: "Predictive Analytics",
    description: "Forecast trends, anticipate demand, and make data-driven decisions with our advanced predictive models trained on your enterprise data.",
    gradient: "from-primary to-rose-500",
    features: ["Demand Forecasting", "Risk Assessment", "Trend Analysis"],
  },
  {
    icon: "mdi:robot-outline",
    title: "Process Automation",
    description: "Automate repetitive tasks and complex workflows with intelligent bots that learn and adapt to your business processes.",
    gradient: "from-purple-500 to-indigo-500",
    features: ["Workflow Automation", "Document Processing", "Task Scheduling"],
  },
  {
    icon: "mdi:message-text-outline",
    title: "Natural Language Processing",
    description: "Extract insights from unstructured data, automate customer interactions, and enable voice-powered interfaces.",
    gradient: "from-blue-500 to-cyan-500",
    features: ["Sentiment Analysis", "Text Extraction", "Chatbot Integration"],
  },
  {
    icon: "mdi:eye-outline",
    title: "Computer Vision",
    description: "Transform visual data into actionable insights with image recognition, object detection, and video analytics.",
    gradient: "from-green-500 to-emerald-500",
    features: ["Image Recognition", "Video Analytics", "Quality Inspection"],
  },
  {
    icon: "mdi:brain",
    title: "Machine Learning",
    description: "Build and deploy custom ML models that continuously improve with your data, delivering smarter recommendations over time.",
    gradient: "from-orange-500 to-amber-500",
    features: ["Custom Models", "Auto-Training", "Model Monitoring"],
  },
  {
    icon: "mdi:shield-lock-outline",
    title: "AI Security",
    description: "Protect your systems with AI-powered threat detection, anomaly identification, and automated security responses.",
    gradient: "from-pink-500 to-rose-500",
    features: ["Threat Detection", "Anomaly Detection", "Auto Response"],
  },
];

const AstiAICapabilities = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="capabilities" ref={ref} className="py-20 lg:py-28 bg-gray-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-50">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(0,0,0,0.03) 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center rounded-full gap-2 bg-primary/5 border border-primary/10 px-4 py-1.5 mb-4">
            <Icon icon="mdi:star-four-points" className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">AI Capabilities</span>
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Powerful AI That
            <span className="block text-primary">Drives Results</span>
          </h2>
          <p className="text-lg text-gray-600">
            Our AI platform combines multiple cutting-edge technologies to deliver 
            comprehensive solutions that transform how your business operates.
          </p>
        </motion.div>

        {/* Capabilities Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {capabilities.map((capability, index) => (
            <motion.div
              key={capability.title}
              className="group relative bg-white rounded-2xl p-6 lg:p-8 border border-gray-100 hover:border-gray-200 transition-all duration-500 hover:shadow-xl"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {/* Gradient Background on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${capability.gradient} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-500`} />
              
              {/* Icon */}
              <div className={`relative w-14 h-14 rounded-xl bg-gradient-to-br ${capability.gradient} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <Icon icon={capability.icon} className="w-7 h-7 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
                {capability.title}
              </h3>
              <p className="text-gray-600 mb-5 leading-relaxed">
                {capability.description}
              </p>

              {/* Features */}
              <div className="flex flex-wrap gap-2">
                {capability.features.map((feature) => (
                  <span 
                    key={feature}
                    className="text-xs font-medium px-3 py-1.5 bg-gray-100 text-gray-700 rounded-full group-hover:bg-gray-200 transition-colors"
                  >
                    {feature}
                  </span>
                ))}
              </div>

              {/* Arrow */}
              <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0">
                <Icon icon="mdi:arrow-right" className="w-6 h-6 text-primary" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AstiAICapabilities;
