"use client";

import React from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";

const IMPRINTCTA = () => {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-md overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")`,
              backgroundSize: '30px 30px',
            }} />
          </div>

          {/* Gradient Overlay */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/20 to-transparent"></div>

          <div className="relative px-8 py-16 lg:px-16 lg:py-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div>
                <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-md px-4 py-2 mb-6">
                  <Icon icon="mdi:rocket-launch" className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium text-white">Get Started</span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                  Ready to Transform Your <span className="text-primary">Field Operations?</span>
                </h2>

                <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                  Join 100+ enterprises across 3 continents that have turned their field operations 
                  into a competitive advantage with IMPRINT AI.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-wrap gap-4">
                  <Link
                    href="https://www.imprintai.us"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-sm select-none transition-all duration-300 ease-in-out border border-white bg-white text-black hover:bg-transparent hover:text-white font-medium h-12 pl-5 pr-2 text-sm"
                  >
                    <span>Visit IMPRINT AI</span>
                    <span className="bg-black group-hover:bg-white rounded-sm p-1.5 flex items-center justify-center transition-colors duration-300">
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#df0a0a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M12 5l7 7-7 7"/>
                      </svg>
                    </span>
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-white/30 text-white hover:bg-white/10 font-medium h-12 px-6 text-sm transition-colors"
                  >
                    <Icon icon="mdi:calendar" className="w-5 h-5" />
                    <span>Schedule Demo</span>
                  </Link>
                </div>

                {/* Trust Badges */}
                <div className="flex items-center gap-6 mt-10 pt-8 border-t border-white/10">
                  <div className="flex items-center gap-2">
                    <Icon icon="mdi:clock-fast" className="w-5 h-5 text-primary" />
                    <span className="text-sm text-gray-400">Quick Setup</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon icon="mdi:headset" className="w-5 h-5 text-primary" />
                    <span className="text-sm text-gray-400">Free Demo</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon icon="mdi:shield-check" className="w-5 h-5 text-primary" />
                    <span className="text-sm text-gray-400">SOC 2 Compliant</span>
                  </div>
                </div>
              </div>

              {/* Right - Feature Highlights */}
              <div className="hidden lg:block">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: "mdi:crosshairs-gps", title: "Live Tracking", desc: "Real-time visibility" },
                    { icon: "mdi:brain", title: "AI Insights", desc: "Smart automation" },
                    { icon: "mdi:cellphone", title: "Mobile Apps", desc: "Agent & Manager" },
                    { icon: "mdi:chart-areaspline", title: "Analytics", desc: "Actionable reports" },
                  ].map((item, i) => (
                    <div key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-md p-5 hover:bg-white/10 transition-colors group">
                      <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors">
                        <Icon icon={item.icon} className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="text-white font-semibold mb-1">{item.title}</h3>
                      <p className="text-sm text-gray-400">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IMPRINTCTA;
