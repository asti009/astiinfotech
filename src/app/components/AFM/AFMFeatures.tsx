"use client";

import React, { useState } from "react";
import { Icon } from "@iconify/react";

const roleFeatures = [
  {
    id: "roster",
    icon: "mdi:calendar-multiselect",
    title: "Smart Roster",
    subtitle: "For Transport Managers",
    description: "Intelligent roster creation with auto-optimization, shift templates, and bulk upload capabilities.",
    features: [
      { icon: "mdi:brain", text: "AI-powered route optimization" },
      { icon: "mdi:file-upload", text: "Bulk roster upload via Excel" },
      { icon: "mdi:content-copy", text: "Shift templates & cloning" },
      { icon: "mdi:calendar-sync", text: "Recurring roster automation" },
      { icon: "mdi:swap-horizontal", text: "Easy employee swaps" },
      { icon: "mdi:alert", text: "Conflict detection & alerts" },
      { icon: "mdi:chart-timeline", text: "Capacity planning view" },
      { icon: "mdi:history", text: "Version history & rollback" },
    ],
  },
  {
    id: "employee",
    icon: "mdi:account-circle",
    title: "Employee App",
    subtitle: "For Employees",
    description: "User-friendly mobile app that puts employees in control of their transport experience.",
    features: [
      { icon: "mdi:map-marker-path", text: "Live vehicle tracking with ETA" },
      { icon: "mdi:calendar-check", text: "One-tap trip booking" },
      { icon: "mdi:calendar-remove", text: "Easy cancellation & reschedule" },
      { icon: "mdi:message-alert", text: "Push notifications & SMS alerts" },
      { icon: "mdi:alert-octagon", text: "In-app SOS button" },
      { icon: "mdi:star-box", text: "Rate rides & provide feedback" },
      { icon: "mdi:car-multiple", text: "Ad-hoc ride requests" },
      { icon: "mdi:history", text: "Trip history & receipts" },
    ],
  },
  {
    id: "driver",
    icon: "mdi:steering",
    title: "Driver App",
    subtitle: "For Drivers",
    description: "Everything drivers need to complete trips efficiently with minimal friction.",
    features: [
      { icon: "mdi:navigation", text: "Turn-by-turn navigation" },
      { icon: "mdi:account-check", text: "Digital attendance marking" },
      { icon: "mdi:qrcode-scan", text: "QR/OTP-based employee verification" },
      { icon: "mdi:phone", text: "One-tap call to employee" },
      { icon: "mdi:alert-circle", text: "Issue reporting with photos" },
      { icon: "mdi:file-document", text: "Document upload (RC, license, etc.)" },
      { icon: "mdi:gas-station", text: "Fuel & expense logging" },
      { icon: "mdi:wifi-off", text: "Offline mode support" },
    ],
  },
  {
    id: "vendor",
    icon: "mdi:domain",
    title: "Vendor Portal",
    subtitle: "For Transport Partners",
    description: "Dedicated dashboard for vendors to manage their fleet and driver operations.",
    features: [
      { icon: "mdi:bus-multiple", text: "Fleet overview & status" },
      { icon: "mdi:account-group", text: "Driver roster management" },
      { icon: "mdi:calendar-clock", text: "Duty assignments & schedules" },
      { icon: "mdi:file-certificate", text: "Document compliance tracking" },
      { icon: "mdi:currency-inr", text: "Invoice & billing view" },
      { icon: "mdi:chart-bar", text: "Performance metrics" },
      { icon: "mdi:bell-cog", text: "Alert configuration" },
      { icon: "mdi:message-text", text: "Communication with admin" },
    ],
  },
];

const AFMFeatures = () => {
  const [activeRole, setActiveRole] = useState(roleFeatures[0].id);
  const active = roleFeatures.find((r) => r.id === activeRole) || roleFeatures[0];

  return (
    <section className="bg-[#fafafa] py-20 lg:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-md px-4 py-2 mb-6">
            <Icon icon="mdi:star-four-points" className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-gray-600">Role-Based Features</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Features for <span className="text-primary">Every Stakeholder</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Tailored experiences for transport managers, employees, drivers, and vendors — each designed for their specific needs.
          </p>
        </div>

        {/* Role Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {roleFeatures.map((role) => {
            const isActive = role.id === activeRole;
            return (
              <button
                key={role.id}
                onClick={() => setActiveRole(role.id)}
                className={`group flex items-center gap-2 px-5 py-3 rounded-lg font-medium text-sm transition-all duration-300 ${
                  isActive
                    ? "bg-primary/10 text-primary shadow-md"
                    : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200"
                }`}
              >
                <Icon icon={role.icon} className={`w-5 h-5 ${isActive ? "text-primary" : "text-gray-400 group-hover:text-gray-600"}`} />
                <span>{role.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Role Content */}
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
          <div className="grid lg:grid-cols-2">
            {/* Left - Info */}
            <div className="p-8 lg:p-12">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-6">
                <Icon icon={active.icon} className="w-8 h-8 text-primary" />
              </div>

              <p className="text-sm font-medium text-primary mb-2">{active.subtitle}</p>
              <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">{active.title}</h3>
              <p className="text-gray-600 mb-8 leading-relaxed">{active.description}</p>

              {/* Features Grid */}
              <div className="grid sm:grid-cols-2 gap-3">
                {active.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors group">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon icon={feature.icon} className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-sm text-gray-700 group-hover:text-gray-900">{feature.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right - Visual Preview */}
            <div className="bg-gradient-to-br from-primary/10 to-primary/5 p-8 lg:p-12 flex items-center justify-center">
              <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-sm w-full">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Icon icon={active.icon} className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-xs font-medium text-gray-400">{active.title}</span>
                </div>

                {/* Smart Roster Preview */}
                {active.id === "roster" && (
                  <div className="space-y-4">
                    <div className="bg-gray-50 rounded-xl p-4">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-medium text-gray-700">Today&apos;s Roster</span>
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">Published</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-center text-xs">
                        <div className="bg-white rounded-lg py-2"><div className="font-bold text-gray-900">24</div><div className="text-gray-500">Routes</div></div>
                        <div className="bg-white rounded-lg py-2"><div className="font-bold text-gray-900">450</div><div className="text-gray-500">Employees</div></div>
                        <div className="bg-white rounded-lg py-2"><div className="font-bold text-gray-900">32</div><div className="text-gray-500">Vehicles</div></div>
                      </div>
                    </div>
                    <button className="w-full bg-gray-900 text-white text-sm font-medium py-3 rounded-lg">Create New Roster</button>
                  </div>
                )}

                {/* Employee App Preview */}
                {active.id === "employee" && (
                  <div className="space-y-4">
                    <div className="bg-green-50 rounded-xl p-4 text-center">
                      <Icon icon="mdi:bus" className="w-10 h-10 text-green-600 mx-auto mb-2" />
                      <div className="font-medium text-gray-900">Your ride is on the way</div>
                      <div className="text-sm text-gray-500">KA-01-AB-1234 • ETA: 5 mins</div>
                    </div>
                    <div className="flex items-center gap-3 bg-gray-50 rounded-lg px-4 py-3">
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                        <Icon icon="mdi:account" className="w-4 h-4 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-medium text-gray-900">Ramesh Kumar</div>
                        <div className="text-xs text-gray-500">Driver</div>
                      </div>
                      <Icon icon="mdi:phone" className="w-5 h-5 text-primary" />
                    </div>
                    <button className="w-full bg-red-600 text-white text-sm font-medium py-3 rounded-lg flex items-center justify-center gap-2">
                      <Icon icon="mdi:alert-octagon" className="w-5 h-5" />
                      SOS
                    </button>
                  </div>
                )}

                {/* Driver App Preview */}
                {active.id === "driver" && (
                  <div className="space-y-4">
                    <div className="bg-blue-50 rounded-xl p-4">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                        <span className="text-sm font-medium text-gray-700">Trip in Progress</span>
                      </div>
                      <div className="text-xs text-gray-500 mb-2">Next Stop</div>
                      <div className="font-medium text-gray-900">Priya Sharma • HSR Layout</div>
                      <div className="mt-2 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full w-2/3 bg-primary rounded-full"></div>
                      </div>
                      <div className="flex justify-between text-xs text-gray-500 mt-1">
                        <span>5/8 picked</span>
                        <span>ETA: 3 mins</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="flex-1 bg-gray-900 text-white text-xs font-medium py-2.5 rounded-lg">Navigate</button>
                      <button className="flex-1 bg-gray-100 text-gray-700 text-xs font-medium py-2.5 rounded-lg">Call</button>
                    </div>
                  </div>
                )}

                {/* Vendor Portal Preview */}
                {active.id === "vendor" && (
                  <div className="space-y-4">
                    <div className="text-center py-2">
                      <div className="text-3xl font-bold text-gray-900 mb-1">₹4,25,000</div>
                      <div className="text-xs text-gray-500">Pending Invoice Amount</div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-center text-xs">
                      <div className="bg-green-50 rounded-lg py-3"><div className="font-bold text-green-700">28</div><div className="text-gray-500">Active Vehicles</div></div>
                      <div className="bg-blue-50 rounded-lg py-3"><div className="font-bold text-blue-700">42</div><div className="text-gray-500">Drivers</div></div>
                      <div className="bg-orange-50 rounded-lg py-3"><div className="font-bold text-orange-700">3</div><div className="text-gray-500">Docs Expiring</div></div>
                      <div className="bg-purple-50 rounded-lg py-3"><div className="font-bold text-purple-700">98%</div><div className="text-gray-500">SLA Score</div></div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AFMFeatures;
