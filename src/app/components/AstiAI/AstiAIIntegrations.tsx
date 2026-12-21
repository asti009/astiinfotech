"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Icon } from "@iconify/react";

const integrations = [
  { name: "SAP", icon: "simple-icons:sap", category: "ERP" },
  { name: "Oracle", icon: "simple-icons:oracle", category: "ERP" },
  { name: "Workday", icon: "mdi:briefcase", category: "HR" },
  { name: "Salesforce", icon: "simple-icons:salesforce", category: "CRM" },
  { name: "Microsoft 365", icon: "simple-icons:microsoft", category: "Productivity" },
  { name: "Slack", icon: "simple-icons:slack", category: "Communication" },
  { name: "Google Workspace", icon: "simple-icons:google", category: "Productivity" },
  { name: "AWS", icon: "simple-icons:amazonaws", category: "Cloud" },
  { name: "Azure", icon: "simple-icons:microsoftazure", category: "Cloud" },
  { name: "Jira", icon: "simple-icons:jira", category: "Project" },
  { name: "ServiceNow", icon: "mdi:cloud-cog", category: "ITSM" },
  { name: "Snowflake", icon: "simple-icons:snowflake", category: "Data" },
];

const AstiAIIntegrations = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 lg:py-28 bg-gray-50 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center rounded-full gap-2 bg-primary/5 border border-primary/10 px-4 py-1.5 mb-4">
            <Icon icon="mdi:connection" className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Integrations</span>
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Connects With Your
            <span className="block text-primary">Existing Stack</span>
          </h2>
          <p className="text-lg text-gray-600">
            ASTI AI seamlessly integrates with the tools you already use, 
            making adoption effortless and time-to-value instant.
          </p>
        </motion.div>

        {/* Integrations Grid */}
        <motion.div 
          className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 lg:gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {integrations.map((integration, index) => (
            <motion.div
              key={integration.name}
              className="group bg-white rounded-xl p-6 border border-gray-100 hover:border-primary/20 hover:shadow-lg transition-all duration-300 text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.3, delay: 0.1 + index * 0.05 }}
              whileHover={{ y: -5 }}
            >
              <div className="w-12 h-12 mx-auto mb-3 flex items-center justify-center text-gray-400 group-hover:text-primary transition-colors">
                <Icon icon={integration.icon} className="w-10 h-10" />
              </div>
              <div className="text-sm font-medium text-gray-900 group-hover:text-primary transition-colors">
                {integration.name}
              </div>
              <div className="text-xs text-gray-400 mt-1">{integration.category}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* API Note */}
        <motion.div 
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <div className="inline-flex items-center gap-3 bg-white rounded-xl px-6 py-4 border border-gray-100 shadow-sm">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Icon icon="mdi:api" className="w-5 h-5 text-primary" />
            </div>
            <div className="text-left">
              <div className="text-sm font-semibold text-gray-900">Custom Integrations</div>
              <div className="text-xs text-gray-500">Build your own with our RESTful API</div>
            </div>
            <a href="/contact" className="ml-4 text-primary text-sm font-medium hover:underline">
              View API Docs →
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AstiAIIntegrations;
