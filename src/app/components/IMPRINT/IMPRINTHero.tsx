"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Icon } from "@iconify/react";

// const stats = [
//   { value: "100+", label: "Customers" },
//   { value: "1000+", label: "Sales Managers" },
//   { value: "3", label: "Continents" },
//   { value: "20%+", label: "Efficiency Gain" },
// ];

const IMPRINTHero = () => {
  return (
    <section className="relative bg-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 lg:pt-36 lg:pb-24 relative">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <ol className="flex items-center gap-2 text-sm">
            <li>
              <Link href="/" className="text-gray-500 hover:text-gray-900 transition-colors">Home</Link>
            </li>
            <li className="text-gray-400">/</li>
            <li>
              <Link href="/solutions" className="text-gray-500 hover:text-gray-900 transition-colors">Solutions</Link>
            </li>
            <li className="text-gray-400">/</li>
            <li><span className="text-gray-900 font-medium">IMPRINT AI</span></li>
          </ol>
        </nav>

        {/* Hero Content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="max-w-xl">
            <div className="inline-flex items-center rounded-md gap-2 bg-primary/5 border border-primary/10 px-4 py-2 mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              <span className="text-sm font-medium text-primary">AI-Powered Solution</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Real-Time Field
              <span className="block text-primary">Workforce Management</span>
            </h1>

            <p className="text-lg lg:text-xl text-gray-600 mb-4 leading-relaxed">
              Turn your field operations from a liability into a competitive advantage.
            </p>
            <p className="text-base text-gray-500 mb-8 leading-relaxed">
              Track field staff in real-time, streamline attendance, plan routes, manage expenses 
              and gain actionable insights with AI-powered field workforce management.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mb-12">
              <Link href="https://www.imprintai.us" target="_blank" rel="noopener noreferrer" className="group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-sm select-none transition-all duration-300 ease-in-out border border-black bg-black text-white hover:bg-white hover:text-black font-medium h-12 pl-5 pr-2 text-sm">
                <span>Visit IMPRINT AI</span>
                <span className="bg-white group-hover:bg-black rounded-sm p-1.5 flex items-center justify-center transition-colors duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#df0a0a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </span>
              </Link>
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-gray-300 bg-white text-gray-900 hover:border-gray-900 font-medium h-12 px-6 text-sm transition-colors">
                <Icon icon="mdi:calendar" className="w-5 h-5" />
                <span>Schedule Demo</span>
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <Icon icon="mdi:shield-check" className="w-5 h-5 text-green-600" />
                <span>SOC 2 Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon icon="mdi:earth" className="w-5 h-5 text-blue-600" />
                <span>3 Continents</span>
              </div>
            </div>
          </div>

          {/* Right Content - Dashboard Preview */}
          <div className="relative">
            <div className="relative bg-white rounded-md shadow-2xl border border-gray-100 overflow-hidden">
              <div className="bg-gray-50 px-4 py-3 border-b border-gray-100 flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="flex-1 ml-4">
                  <div className="bg-white rounded-md px-3 py-1.5 text-xs text-gray-400 max-w-xs">imprintai.us</div>
                </div>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl p-4">
                    <Icon icon="mdi:account-multiple" className="w-8 h-8 text-primary mb-2" />
                    <div className="text-2xl font-bold text-gray-900">156</div>
                    <div className="text-xs text-gray-500">Field Agents</div>
                  </div>
                  <div className="bg-gradient-to-br from-blue-100 to-blue-50 rounded-xl p-4">
                    <Icon icon="mdi:map-marker-check" className="w-8 h-8 text-blue-600 mb-2" />
                    <div className="text-2xl font-bold text-gray-900">89</div>
                    <div className="text-xs text-gray-500">Visits Today</div>
                  </div>
                  <div className="bg-gradient-to-br from-green-100 to-green-50 rounded-xl p-4">
                    <Icon icon="mdi:check-circle" className="w-8 h-8 text-green-600 mb-2" />
                    <div className="text-2xl font-bold text-gray-900">94%</div>
                    <div className="text-xs text-gray-500">Task Done</div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-xl p-4 mb-4">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-medium text-gray-700">Live Field Activity</span>
                    <span className="text-xs text-gray-400">Real-time</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                      <span className="text-sm text-gray-600 flex-1">Rahul - Customer visit at MG Road</span>
                      <span className="text-xs text-gray-400">2m ago</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-blue-500 animate-pulse"></div>
                      <span className="text-sm text-gray-600 flex-1">Priya - Meeting started at HSR</span>
                      <span className="text-xs text-gray-400">5m ago</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                      <span className="text-sm text-gray-600 flex-1">Amit - En route to Whitefield</span>
                      <span className="text-xs text-gray-400">8m ago</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 bg-gray-900 text-white text-xs font-medium py-2.5 rounded-lg">View Map</button>
                  <button className="flex-1 bg-gray-100 text-gray-700 text-xs font-medium py-2.5 rounded-lg">Assign Task</button>
                  <button className="flex-1 bg-gray-100 text-gray-700 text-xs font-medium py-2.5 rounded-lg">Reports</button>
                </div>
              </div>
            </div>

            {/* Floating Notification */}
            <div className="absolute -top-4 -right-4 bg-white rounded-xl shadow-lg p-3 border border-gray-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                  <Icon icon="mdi:check" className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <div className="text-xs font-medium text-gray-900">Visit Completed</div>
                  <div className="text-[10px] text-gray-500">Lead converted</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        
      </div>
    </section>
  );
};

export default IMPRINTHero;
