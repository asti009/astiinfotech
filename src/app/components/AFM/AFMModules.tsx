"use client";

import React, { useState } from "react";
import { Icon } from "@iconify/react";

const modules = [
  {
    id: "transport",
    icon: "mdi:bus-multiple",
    title: "Vehicle Management",
    subtitle: "Smart Employee Transport",
    description: "Complete fleet management solution for employee transportation with real-time tracking, route optimization, and automated scheduling.",
    features: [
      { icon: "mdi:map-marker-path", text: "AI-powered route optimization" },
      { icon: "mdi:clock-fast", text: "Real-time vehicle tracking" },
      { icon: "mdi:calendar-clock", text: "Automated trip scheduling" },
      { icon: "mdi:account-group", text: "Driver & vendor management" },
      { icon: "mdi:chart-timeline-variant", text: "Cost analytics dashboard" },
      { icon: "mdi:bell-ring", text: "Push notifications for ETA" },
    ],
    color: "primary",
    stats: { trips: "10K+", vehicles: "500+", cities: "50+" },
  },
  {
    id: "meal",
    icon: "mdi:food-fork-drink",
    title: "Meal Management",
    subtitle: "Corporate Catering Simplified",
    description: "Digital cafeteria management with pre-ordering, dietary preferences, meal credits, and comprehensive vendor coordination.",
    features: [
      { icon: "mdi:food-apple", text: "Dietary preference tracking" },
      { icon: "mdi:credit-card", text: "Meal credit & wallet system" },
      { icon: "mdi:qrcode-scan", text: "QR-based meal redemption" },
      { icon: "mdi:chart-pie", text: "Consumption analytics" },
      { icon: "mdi:store", text: "Multi-vendor support" },
      { icon: "mdi:leaf", text: "Waste reduction tracking" },
    ],
    color: "blue",
    stats: { meals: "1M+", vendors: "100+", savings: "30%" },
  },
  {
    id: "desk",
    icon: "mdi:desk-lamp",
    title: "Desk Booking",
    subtitle: "Hybrid Workspace Solution",
    description: "Flexible desk and meeting room booking system designed for modern hybrid workplaces with real-time availability.",
    features: [
      { icon: "mdi:floor-plan", text: "Interactive floor maps" },
      { icon: "mdi:magnify", text: "Smart desk search & filters" },
      { icon: "mdi:account-multiple", text: "Team neighborhood booking" },
      { icon: "mdi:chart-bar", text: "Occupancy analytics" },
      { icon: "mdi:calendar-sync", text: "Calendar integration" },
      { icon: "mdi:contactless-payment", text: "Touchless check-in" },
    ],
    color: "green",
    stats: { desks: "25K+", bookings: "500K+", offices: "200+" },
  },
  {
    id: "visitor",
    icon: "mdi:badge-account-horizontal",
    title: "Visitor Management",
    subtitle: "Secure Guest Experience",
    description: "Streamlined visitor registration, pre-approval workflows, badge printing, and compliance tracking.",
    features: [
      { icon: "mdi:account-plus", text: "Pre-registration portal" },
      { icon: "mdi:printer-check", text: "Auto badge printing" },
      { icon: "mdi:shield-account", text: "NDA & compliance forms" },
      { icon: "mdi:message-text", text: "Host notifications" },
      { icon: "mdi:history", text: "Visit history tracking" },
      { icon: "mdi:block-helper", text: "Watchlist screening" },
    ],
    color: "purple",
    stats: { visitors: "2M+", companies: "300+", compliance: "100%" },
  },
  {
    id: "parking",
    icon: "mdi:parking",
    title: "Parking Management",
    subtitle: "Smart Parking Solutions",
    description: "Intelligent parking slot allocation, reservation system, and real-time availability tracking.",
    features: [
      { icon: "mdi:car-parking-lights", text: "Real-time slot availability" },
      { icon: "mdi:calendar-check", text: "Advance booking system" },
      { icon: "mdi:ev-station", text: "EV charging integration" },
      { icon: "mdi:camera", text: "ANPR-based entry/exit" },
      { icon: "mdi:chart-donut", text: "Utilization reports" },
      { icon: "mdi:wheelchair-accessibility", text: "Accessible spot management" },
    ],
    color: "orange",
    stats: { spots: "15K+", reservations: "1M+", campuses: "150+" },
  },

];

const colorClasses: Record<string, { bg: string; text: string; gradient: string }> = {
  primary: { bg: "bg-primary/10", text: "text-primary", gradient: "from-primary/20 to-primary/5" },
  blue: { bg: "bg-blue-100", text: "text-blue-600", gradient: "from-blue-100 to-blue-50" },
  green: { bg: "bg-green-100", text: "text-green-600", gradient: "from-green-100 to-green-50" },
  purple: { bg: "bg-purple-100", text: "text-purple-600", gradient: "from-purple-100 to-purple-50" },
  orange: { bg: "bg-orange-100", text: "text-orange-600", gradient: "from-orange-100 to-orange-50" },
  red: { bg: "bg-red-100", text: "text-red-600", gradient: "from-red-100 to-red-50" },
};

const AFMModules = () => {
  const [activeModule, setActiveModule] = useState(modules[0].id);
  const active = modules.find((m) => m.id === activeModule) || modules[0];
  const colors = colorClasses[active.color];

  return (
    <section id="modules" className="bg-[#fafafa] py-20 lg:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center rounded-md gap-2 bg-white border border-gray-200  px-4 py-2 mb-6">
            <Icon icon="mdi:view-module" className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-gray-600">Platform Modules</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            One Platform, <span className="text-primary">Endless Possibilities</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Six powerful modules working seamlessly together to transform your facility management operations.
          </p>
        </div>

        {/* Module Tabs */}
        <div className="flex flex-wrap rounded-md justify-center gap-3 mb-12">
          {modules.map((module) => {
            const isActive = module.id === activeModule;
            const moduleColors = colorClasses[module.color];
            return (
              <button
                key={module.id}
                onClick={() => setActiveModule(module.id)}
                className={`group flex items-center gap-2 px-5 py-3   font-medium text-sm transition-all duration-300 ${
                  isActive
                    ? `${moduleColors.bg} ${moduleColors.text} shadow-md`
                    : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200"
                }`}
              >
                <Icon icon={module.icon} className={`w-5 h-5 ${isActive ? moduleColors.text : "text-gray-400 group-hover:text-gray-600"}`} />
                <span>{module.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Module Content */}
        <div className="bg-white rounded-md  shadow-xl border border-gray-100 overflow-hidden">
          <div className="grid lg:grid-cols-2">
            {/* Left - Info */}
            <div className="p-8 lg:p-12">
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl ${colors.bg} mb-6`}>
                <Icon icon={active.icon} className={`w-8 h-8 ${colors.text}`} />
              </div>
              
              <p className={`text-sm font-medium ${colors.text} mb-2`}>{active.subtitle}</p>
              <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">{active.title}</h3>
              <p className="text-gray-600 mb-8 leading-relaxed">{active.description}</p>

              {/* Features List */}
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                {active.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors group">
                    <div className={`w-8 h-8 rounded-lg ${colors.bg} flex items-center justify-center flex-shrink-0`}>
                      <Icon icon={feature.icon} className={`w-4 h-4 ${colors.text}`} />
                    </div>
                    <span className="text-sm text-gray-700 group-hover:text-gray-900">{feature.text}</span>
                  </div>
                ))}
              </div>

              {/* Stats */}
              <div className="flex items-center gap-6 pt-6 border-t border-gray-100">
                {Object.entries(active.stats).map(([key, value], index) => (
                  <div key={index}>
                    <div className={`text-2xl font-bold ${colors.text}`}>{value}</div>
                    <div className="text-xs text-gray-500 capitalize">{key}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right - Visual */}
            <div className={`bg-gradient-to-br ${colors.gradient} p-8 lg:p-12 flex items-center justify-center relative overflow-hidden`}>
              <div className="relative z-10 w-full max-w-sm">
                <div className="bg-white rounded-2xl shadow-2xl p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-10 h-10 rounded-xl ${colors.bg} flex items-center justify-center`}>
                      <Icon icon={active.icon} className={`w-5 h-5 ${colors.text}`} />
                    </div>
                    <span className="text-xs font-medium text-gray-400">Live Demo</span>
                  </div>

                  {/* Transport Module UI */}
                  {active.id === "transport" && (
                    <div className="space-y-4">
                      <div className="bg-gray-50 rounded-xl p-4">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                          <span className="text-sm font-medium">Route #TR-2847</span>
                        </div>
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span>Office → Whitefield</span>
                          <span>ETA: 12 mins</span>
                        </div>
                        <div className="mt-3 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div className="h-full w-3/4 bg-primary rounded-full"></div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <div className="flex-1 bg-gray-100 rounded-lg p-3 text-center">
                          <div className="text-lg font-bold text-gray-900">24</div>
                          <div className="text-[10px] text-gray-500">Passengers</div>
                        </div>
                        <div className="flex-1 bg-gray-100 rounded-lg p-3 text-center">
                          <div className="text-lg font-bold text-gray-900">8.5</div>
                          <div className="text-[10px] text-gray-500">km Left</div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Meal Module UI */}
                  {active.id === "meal" && (
                    <div className="space-y-4">
                      <div className="text-center py-4">
                        <div className="text-3xl font-bold text-gray-900 mb-1">₹850</div>
                        <div className="text-xs text-gray-500">Meal Credits Balance</div>
                      </div>
                      <div className="space-y-2">
                        {["Veg Thali - ₹120", "Pasta Bowl - ₹150", "Salad Bar - ₹80"].map((item, i) => (
                          <div key={i} className="flex items-center justify-between bg-gray-50 rounded-lg px-4 py-3">
                            <span className="text-sm text-gray-700">{item}</span>
                            <button className="text-xs text-blue-600 font-medium">Add</button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Desk Module UI */}
                  {active.id === "desk" && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-5 gap-1">
                        {Array.from({ length: 15 }).map((_, i) => (
                          <div
                            key={i}
                            className={`aspect-square rounded-md ${
                              [2, 5, 7, 11, 13].includes(i) ? "bg-green-100 border-2 border-green-300"
                              : [0, 3, 8, 12].includes(i) ? "bg-gray-200"
                              : "bg-primary/20 border-2 border-primary/30"
                            }`}
                          />
                        ))}
                      </div>
                      <div className="flex items-center justify-center gap-4 text-xs">
                        <div className="flex items-center gap-1"><div className="w-3 h-3 rounded bg-green-100 border border-green-300"></div><span>Available</span></div>
                        <div className="flex items-center gap-1"><div className="w-3 h-3 rounded bg-primary/20 border border-primary/30"></div><span>Booked</span></div>
                      </div>
                      <button className="w-full bg-gray-900 text-white text-sm font-medium py-3 rounded-lg">Book Desk D-15</button>
                    </div>
                  )}

                  {/* Visitor Module UI */}
                  {active.id === "visitor" && (
                    <div className="space-y-4">
                      <div className="text-center py-2">
                        <div className="w-16 h-16 rounded-full bg-purple-100 mx-auto mb-3 flex items-center justify-center">
                          <Icon icon="mdi:account" className="w-8 h-8 text-purple-600" />
                        </div>
                        <div className="font-medium text-gray-900">John Smith</div>
                        <div className="text-xs text-gray-500">Visitor • Meeting with HR</div>
                      </div>
                      <div className="bg-gray-50 rounded-xl p-4 text-center">
                        <div className="text-xs text-gray-500 mb-2">Badge #</div>
                        <div className="text-2xl font-mono font-bold text-purple-600">V-2847</div>
                      </div>
                      <div className="flex gap-2 text-xs">
                        <div className="flex-1 bg-green-100 text-green-700 rounded-lg py-2 text-center font-medium">ID Verified</div>
                        <div className="flex-1 bg-blue-100 text-blue-700 rounded-lg py-2 text-center font-medium">NDA Signed</div>
                      </div>
                    </div>
                  )}

                  {/* Parking Module UI */}
                  {active.id === "parking" && (
                    <div className="space-y-4">
                      <div className="bg-orange-50 rounded-xl p-4 text-center">
                        <Icon icon="mdi:car" className="w-10 h-10 text-orange-600 mx-auto mb-2" />
                        <div className="font-medium text-gray-900">Spot A-24</div>
                        <div className="text-xs text-gray-500">Reserved until 7:00 PM</div>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-center text-xs">
                        <div className="bg-gray-50 rounded-lg py-2"><div className="font-bold text-gray-900">12</div><div className="text-gray-500">Available</div></div>
                        <div className="bg-gray-50 rounded-lg py-2"><div className="font-bold text-gray-900">3</div><div className="text-gray-500">EV Spots</div></div>
                        <div className="bg-gray-50 rounded-lg py-2"><div className="font-bold text-gray-900">2</div><div className="text-gray-500">Accessible</div></div>
                      </div>
                    </div>
                  )}

                  {/* Maintenance Module UI */}
                  {active.id === "maintenance" && (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        {[
                          { status: "In Progress", title: "AC Repair - Floor 3", color: "yellow" },
                          { status: "Scheduled", title: "Elevator Maintenance", color: "blue" },
                          { status: "Completed", title: "Plumbing Fix", color: "green" },
                        ].map((ticket, i) => (
                          <div key={i} className="flex items-center gap-3 bg-gray-50 rounded-lg px-4 py-3">
                            <div className={`w-2 h-2 rounded-full ${ticket.color === "yellow" ? "bg-yellow-500" : ticket.color === "blue" ? "bg-blue-500" : "bg-green-500"}`}></div>
                            <div className="flex-1">
                              <div className="text-sm font-medium text-gray-900">{ticket.title}</div>
                              <div className="text-xs text-gray-500">{ticket.status}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                      <button className="w-full bg-red-600 text-white text-sm font-medium py-3 rounded-lg">+ Raise Ticket</button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AFMModules;
