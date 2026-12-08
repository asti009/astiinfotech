"use client";

import React, { useState } from "react";
import { Icon } from "@iconify/react";

const moduleGroups = [
  {
    id: "transport-planning",
    title: "Transport & Planning",
    icon: "mdi:map-marker-path",
    color: "primary",
    modules: [
      { name: "Smart Roster", description: "AI-powered shift planning with auto-optimization", icon: "mdi:calendar-clock" },
      { name: "Route Planning", description: "Intelligent route creation with traffic analysis", icon: "mdi:routes" },
      { name: "Zone Management", description: "Geographic zones for efficient coverage", icon: "mdi:map-marker-radius" },
    ],
  },
  {
    id: "people-fleet",
    title: "People & Fleet",
    icon: "mdi:account-group",
    color: "blue",
    modules: [
      { name: "Employee Management", description: "Complete employee transport profiles", icon: "mdi:badge-account" },
      { name: "Driver Management", description: "Driver onboarding, documents & performance", icon: "mdi:card-account-details" },
      { name: "Vehicle Management", description: "Fleet inventory, maintenance & compliance", icon: "mdi:bus-multiple" },
      { name: "Vendor Management", description: "Transport vendor contracts & billing", icon: "mdi:domain" },
    ],
  },
  {
    id: "daily-operations",
    title: "Daily Operations",
    icon: "mdi:cog-play",
    color: "green",
    modules: [
      { name: "Trip Management", description: "End-to-end trip lifecycle control", icon: "mdi:steering" },
      { name: "Live Tracking", description: "Real-time GPS tracking & ETA updates", icon: "mdi:crosshairs-gps" },
      { name: "Escort Management", description: "Female safety escort assignment & tracking", icon: "mdi:shield-account" },
      { name: "Ad-hoc Bookings", description: "On-demand transport requests", icon: "mdi:calendar-plus" },
    ],
  },
  {
    id: "reporting-alerts",
    title: "Reporting & Alerts",
    icon: "mdi:chart-bell-curve",
    color: "purple",
    modules: [
      { name: "Reports & Analytics", description: "Comprehensive dashboards & insights", icon: "mdi:chart-areaspline" },
      { name: "Alerts & Notifications", description: "Real-time alerts for all stakeholders", icon: "mdi:bell-ring" },
    ],
  },
];

const colorClasses: Record<string, { bg: string; text: string; gradient: string; light: string }> = {
  primary: { bg: "bg-primary", text: "text-primary", gradient: "from-primary/20 to-primary/5", light: "bg-primary/10" },
  blue: { bg: "bg-blue-600", text: "text-blue-600", gradient: "from-blue-100 to-blue-50", light: "bg-blue-50" },
  green: { bg: "bg-green-600", text: "text-green-600", gradient: "from-green-100 to-green-50", light: "bg-green-50" },
  purple: { bg: "bg-purple-600", text: "text-purple-600", gradient: "from-purple-100 to-purple-50", light: "bg-purple-50" },
};

const AFMModules = () => {
  const [activeGroup, setActiveGroup] = useState(moduleGroups[0].id);
  const active = moduleGroups.find((g) => g.id === activeGroup) || moduleGroups[0];
  const colors = colorClasses[active.color];

  return (
    <section id="modules" className="bg-white py-20 lg:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center rounded-md gap-2 bg-primary/5 border border-primary/10 px-4 py-2 mb-6">
            <Icon icon="mdi:view-module" className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Platform Modules</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            13 Modules, <span className="text-primary">4 Categories</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A complete suite of modules designed to cover every aspect of employee transport operations.
          </p>
        </div>

        {/* Module Group Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {moduleGroups.map((group) => {
            const isActive = group.id === activeGroup;
            const groupColors = colorClasses[group.color];
            return (
              <button
                key={group.id}
                onClick={() => setActiveGroup(group.id)}
                className={`group flex items-center gap-2 px-5 py-3 rounded-lg font-medium text-sm transition-all duration-300 ${
                  isActive
                    ? `${groupColors.light} ${groupColors.text} shadow-md`
                    : "bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200"
                }`}
              >
                <Icon icon={group.icon} className={`w-5 h-5 ${isActive ? groupColors.text : "text-gray-400 group-hover:text-gray-600"}`} />
                <span>{group.title}</span>
                <span className={`ml-1 px-2 py-0.5 rounded-full text-xs ${isActive ? groupColors.text + " bg-white/50" : "bg-gray-200 text-gray-500"}`}>
                  {group.modules.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Group Content */}
        <div className="bg-gray-50 rounded-2xl border border-gray-100 overflow-hidden">
          <div className="p-8 lg:p-12">
            {/* Group Header */}
            <div className="flex items-center gap-4 mb-8">
              <div className={`w-16 h-16 rounded-2xl ${colors.light} flex items-center justify-center`}>
                <Icon icon={active.icon} className={`w-8 h-8 ${colors.text}`} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">{active.title}</h3>
                <p className="text-gray-500">{active.modules.length} modules in this category</p>
              </div>
            </div>

            {/* Modules Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {active.modules.map((module, index) => (
                <div
                  key={index}
                  className="group bg-white rounded-xl border border-gray-100 p-5 hover:shadow-lg hover:border-gray-200 transition-all duration-300"
                >
                  <div className={`w-12 h-12 rounded-xl ${colors.light} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon icon={module.icon} className={`w-6 h-6 ${colors.text}`} />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2 group-hover:text-primary transition-colors">{module.name}</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">{module.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* All Modules Overview */}
        <div className="mt-16 pt-12 border-t border-gray-100">
          <div className="text-center mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">All 13 Modules at a Glance</h3>
            <p className="text-gray-500">Comprehensive coverage for your transport operations</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {moduleGroups.flatMap((group) =>
              group.modules.map((module, idx) => {
                const groupColors = colorClasses[group.color];
                return (
                  <div
                    key={`${group.id}-${idx}`}
                    className={`${groupColors.light} rounded-lg p-3 text-center hover:shadow-md transition-shadow cursor-pointer`}
                  >
                    <Icon icon={module.icon} className={`w-6 h-6 ${groupColors.text} mx-auto mb-2`} />
                    <span className="text-xs font-medium text-gray-700 line-clamp-2">{module.name}</span>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AFMModules;
