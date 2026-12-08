"use client";

import React from "react";
import { Icon } from "@iconify/react";

const configLevels = [
  {
    icon: "mdi:office-building",
    title: "Client-wise",
    description: "Global settings that apply across the entire organization.",
    examples: ["Branding & theming", "User roles & permissions", "Notification templates", "Integration settings"],
    color: "primary",
  },
  {
    icon: "mdi:map-marker-multiple",
    title: "Branch-wise",
    description: "Location-specific configurations for different offices or campuses.",
    examples: ["Operating hours", "Geo-fence boundaries", "Local vendors", "Branch-specific policies"],
    color: "blue",
  },
  {
    icon: "mdi:clock-outline",
    title: "Shift-wise",
    description: "Configurations tailored to different shift timings and patterns.",
    examples: ["Pickup/drop windows", "Buffer time settings", "Escort requirements", "Overtime rules"],
    color: "green",
  },
  {
    icon: "mdi:view-module",
    title: "Module-wise",
    description: "Fine-grained control over individual module behaviors.",
    examples: ["Booking lead time", "Cancellation policies", "Alert thresholds", "Report schedules"],
    color: "purple",
  },
];

const colorClasses: Record<string, { bg: string; text: string; light: string }> = {
  primary: { bg: "bg-primary", text: "text-primary", light: "bg-primary/10" },
  blue: { bg: "bg-blue-600", text: "text-blue-600", light: "bg-blue-50" },
  green: { bg: "bg-green-600", text: "text-green-600", light: "bg-green-50" },
  purple: { bg: "bg-purple-600", text: "text-purple-600", light: "bg-purple-50" },
};

const AFMConfiguration = () => {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center rounded-md gap-2 bg-primary/5 border border-primary/10 px-4 py-2 mb-6">
            <Icon icon="mdi:cog" className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Flexibility</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Configuration & <span className="text-primary">Customisation</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            AFM adapts to your operations — not the other way around. Configure at multiple levels to match your exact requirements.
          </p>
        </div>

        {/* Configuration Levels */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {configLevels.map((level, index) => {
            const colors = colorClasses[level.color];
            return (
              <div key={index} className="group bg-gray-50 rounded-2xl p-6 hover:shadow-lg hover:bg-white border border-transparent hover:border-gray-100 transition-all duration-300">
                {/* Icon & Title */}
                <div className={`w-14 h-14 rounded-2xl ${colors.light} flex items-center justify-center mb-5`}>
                  <Icon icon={level.icon} className={`w-7 h-7 ${colors.text}`} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-primary transition-colors">{level.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{level.description}</p>

                {/* Examples */}
                <div className="space-y-2">
                  {level.examples.map((example, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm">
                      <Icon icon="mdi:check" className={`w-4 h-4 ${colors.text} flex-shrink-0`} />
                      <span className="text-gray-600">{example}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Highlight Box */}
        <div className="bg-gradient-to-r from-primary/5 to-blue-500/5 rounded-2xl border border-primary/10 p-8 lg:p-12">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">No Two Organizations Are the Same</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Whether you have 100 employees across 2 shifts or 10,000 employees across 50 locations with complex shift patterns, 
                AFM&apos;s configuration engine ensures the platform works exactly as you need it to.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-sm">
                  <Icon icon="mdi:check-decagram" className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">No coding required</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Icon icon="mdi:check-decagram" className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">Changes apply instantly</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Icon icon="mdi:check-decagram" className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">Audit trail for all changes</span>
                </div>
              </div>
            </div>

            {/* Config Visual */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <Icon icon="mdi:tune-vertical" className="w-5 h-5 text-primary" />
                <span className="font-medium text-gray-900">Configuration Panel</span>
              </div>
              <div className="space-y-3">
                {[
                  { label: "Auto-route optimization", value: true },
                  { label: "Employee self-booking", value: true },
                  { label: "Escort for night shifts", value: true },
                  { label: "Booking lead time", value: "2 hours" },
                  { label: "Max detour distance", value: "5 km" },
                ].map((setting, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                    <span className="text-sm text-gray-600">{setting.label}</span>
                    {typeof setting.value === "boolean" ? (
                      <div className={`w-10 h-6 rounded-full ${setting.value ? "bg-primary" : "bg-gray-300"} relative`}>
                        <div className={`absolute w-4 h-4 bg-white rounded-full top-1 ${setting.value ? "right-1" : "left-1"} shadow`}></div>
                      </div>
                    ) : (
                      <span className="text-sm font-medium text-gray-900 bg-gray-100 px-2 py-1 rounded">{setting.value}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AFMConfiguration;
