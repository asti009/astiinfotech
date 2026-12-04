"use client";

import React from "react";
import { Icon } from "@iconify/react";

const features = [
  { icon: "mdi:cellphone-link", title: "Mobile-First Experience", description: "Native iOS and Android apps with offline support, push notifications, and seamless sync." },
  { icon: "mdi:api", title: "Open API Architecture", description: "RESTful APIs for seamless integration with HR, ERP, and payroll systems." },
  { icon: "mdi:chart-areaspline", title: "Advanced Analytics", description: "Real-time dashboards with AI-powered insights and customizable reports." },
  { icon: "mdi:shield-lock", title: "Enterprise Security", description: "SOC 2 certified with end-to-end encryption, SSO, and audit trails." },
  { icon: "mdi:cog-sync", title: "Workflow Automation", description: "Configurable approval workflows and automated notifications." },
  { icon: "mdi:earth", title: "Multi-Location Support", description: "Manage multiple campuses from a unified platform." },
];

const AFMFeatures = () => {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/5 border rounded-md border-primary/10 px-4 py-2 mb-6">
            {/* <Icon icon="mdi:star-four-points" className="w-4 h-4 text-primary" /> */}
            <span className="text-sm font-medium text-primary">Platform Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Built for Enterprise Scale</h2>
          <p className="text-lg text-gray-600">Every feature designed with security, scalability, and seamless integration in mind.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div key={index} className="group relative bg-white rounded-2xl border border-gray-100 p-8 hover:border-gray-200 hover:shadow-xl transition-all duration-500">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 rounded-md transition-opacity duration-500"></div>
              <div className="relative">
                <div className="w-14 h-14 rounded-2xl bg-gray-100 group-hover:bg-primary/10 flex items-center justify-center mb-6 transition-colors duration-300">
                  <Icon icon={feature.icon} className="w-7 h-7 text-gray-600 group-hover:text-primary transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-primary transition-colors">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                <div className="mt-6 flex items-center gap-2 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span>Learn more</span>
                  <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AFMFeatures;
