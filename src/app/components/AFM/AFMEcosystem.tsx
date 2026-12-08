"use client";

import React from "react";
import { Icon } from "@iconify/react";

const ecosystemComponents = [
  {
    id: "admin",
    icon: "mdi:monitor-dashboard",
    title: "Admin Portal",
    subtitle: "Command Center",
    description: "Web-based dashboard for transport managers to plan, monitor, and control all operations in real-time.",
    features: ["Roster creation & management", "Real-time trip monitoring", "Vendor & driver management", "Reports & analytics"],
    color: "primary",
  },
  {
    id: "employee",
    icon: "mdi:cellphone",
    title: "Employee App",
    subtitle: "iOS & Android",
    description: "Mobile app for employees to book rides, track their vehicle, raise requests, and provide feedback.",
    features: ["Trip booking & scheduling", "Live vehicle tracking", "ETA notifications", "In-app SOS"],
    color: "blue",
  },
  {
    id: "driver",
    icon: "mdi:steering",
    title: "Driver App",
    subtitle: "iOS & Android",
    description: "Driver-focused mobile app for route navigation, attendance marking, and real-time communication.",
    features: ["Route navigation", "Employee pickup/drop", "Attendance marking", "Issue reporting"],
    color: "green",
  },
  {
    id: "vendor",
    icon: "mdi:domain",
    title: "Vendor Portal",
    subtitle: "Partner Dashboard",
    description: "Dedicated portal for transport vendors to manage their fleet, drivers, and view billing information.",
    features: ["Vehicle assignment", "Driver allocation", "Invoice tracking", "Performance reports"],
    color: "purple",
  },
  {
    id: "tracking",
    icon: "mdi:crosshairs-gps",
    title: "GPS Tracking",
    subtitle: "Real-time",
    description: "Live tracking of all vehicles with geo-fencing, speed monitoring, and route deviation alerts.",
    features: ["Live location tracking", "Geo-fence alerts", "Speed monitoring", "Route replay"],
    color: "orange",
  },
  {
    id: "reports",
    icon: "mdi:chart-box",
    title: "Reports & Analytics",
    subtitle: "Business Intelligence",
    description: "Comprehensive reporting suite with customizable dashboards and automated report generation.",
    features: ["Custom dashboards", "Scheduled reports", "Export to Excel/PDF", "Trend analysis"],
    color: "teal",
  },
];

const colorClasses: Record<string, { bg: string; text: string; gradient: string; light: string }> = {
  primary: { bg: "bg-primary", text: "text-primary", gradient: "from-primary to-primary/70", light: "bg-primary/10" },
  blue: { bg: "bg-blue-600", text: "text-blue-600", gradient: "from-blue-600 to-blue-400", light: "bg-blue-50" },
  green: { bg: "bg-green-600", text: "text-green-600", gradient: "from-green-600 to-green-400", light: "bg-green-50" },
  purple: { bg: "bg-purple-600", text: "text-purple-600", gradient: "from-purple-600 to-purple-400", light: "bg-purple-50" },
  orange: { bg: "bg-orange-600", text: "text-orange-600", gradient: "from-orange-600 to-orange-400", light: "bg-orange-50" },
  teal: { bg: "bg-teal-600", text: "text-teal-600", gradient: "from-teal-600 to-teal-400", light: "bg-teal-50" },
};

const AFMEcosystem = () => {
  return (
    <section className="bg-gray-900 py-20 lg:py-28 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-md px-4 py-2 mb-6">
            <Icon icon="mdi:molecule" className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-white">Complete Solution</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            The Complete <span className="text-primary">AFM Ecosystem</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Six interconnected components working together to deliver a seamless transport management experience.
          </p>
        </div>

        {/* Ecosystem Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ecosystemComponents.map((component, index) => {
            const colors = colorClasses[component.color];
            return (
              <div
                key={index}
                className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300"
              >
                {/* Header */}
                <div className="flex items-start gap-4 mb-5">
                  <div className={`w-14 h-14 rounded-2xl ${colors.light} flex items-center justify-center flex-shrink-0`}>
                    <Icon icon={component.icon} className={`w-7 h-7 ${colors.text}`} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white group-hover:text-primary transition-colors">{component.title}</h3>
                    <span className="text-sm text-gray-500">{component.subtitle}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-400 text-sm mb-5 leading-relaxed">{component.description}</p>

                {/* Features */}
                <div className="space-y-2">
                  {component.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm">
                      <Icon icon="mdi:check-circle" className={`w-4 h-4 ${colors.text} flex-shrink-0`} />
                      <span className="text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Center Connection Visual */}
        <div className="mt-16 flex justify-center">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-primary/50 flex items-center justify-center shadow-lg shadow-primary/20">
              <span className="text-white font-bold text-xl">AFM</span>
            </div>
            {/* Connecting dots */}
            <div className="absolute -inset-8">
              <div className="w-full h-full border-2 border-dashed border-primary/30 rounded-full animate-spin" style={{ animationDuration: "30s" }}></div>
            </div>
          </div>
        </div>

        {/* Integration Note */}
        <div className="mt-12 text-center">
          <p className="text-gray-400 max-w-2xl mx-auto">
            All components are fully integrated and sync in real-time, ensuring everyone — from admin to driver — 
            works with the same accurate, up-to-date information.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AFMEcosystem;
