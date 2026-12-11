"use client";

import React from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";

const VMSHero = () => {
  return (
    <section className="relative bg-gradient-to-b from-gray-50 to-white pt-28 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <ol className="flex items-center gap-2 text-sm">
            <li>
              <Link href="/" className="text-gray-500 hover:text-gray-900 transition-colors">
                Home
              </Link>
            </li>
            <li className="text-gray-400">/</li>
            <li>
              <Link href="/solutions" className="text-gray-500 hover:text-gray-900 transition-colors">
                Solutions
              </Link>
            </li>
            <li className="text-gray-400">/</li>
            <li>
              <span className="text-gray-900 font-medium">Visitor Management</span>
            </li>
          </ol>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center rounded-full gap-2 bg-primary/10 border border-primary/20 px-4 py-2 mb-6">
              <Icon icon="mdi:badge-account-horizontal" className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Smart Visitor Experience</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Visitor Management
              <span className="text-primary block">System</span>
            </h1>

            <p className="text-lg lg:text-xl text-gray-600 mb-6 leading-relaxed">
              Transform your front desk with digital visitor registration, pre-registration, 
              instant badge printing, and real-time host notifications.
            </p>

            <p className="text-gray-500 mb-8">
              Create a professional first impression while ensuring security compliance. 
              Track every visitor, manage watchlists, and maintain complete audit trails.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mb-10">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-sm select-none transition-all duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 border border-black bg-black text-white hover:bg-white hover:text-black font-medium h-12 pl-5 pr-2 text-sm"
              >
                <span>Request Demo</span>
                <span className="bg-white group-hover:bg-black rounded-sm p-1.5 flex items-center justify-center transition-colors duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#df0a0a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </span>
              </Link>
              <Link
                href="#features"
                className="group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-sm select-none transition-all duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 border border-gray-300 bg-white text-gray-900 hover:border-black hover:bg-gray-50 font-medium h-12 pl-5 pr-2 text-sm"
              >
                <span>See How It Works</span>
                <span className="bg-gray-100 group-hover:bg-gray-200 rounded-sm p-1.5 flex items-center justify-center transition-colors duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#df0a0a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </span>
              </Link>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative">
            <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl p-8 lg:p-12">
              {/* Mock Visitor Kiosk UI */}
              <div className="bg-white rounded-xl shadow-xl p-6 max-w-sm mx-auto">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon icon="mdi:account-check" className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">Welcome</h3>
                  <p className="text-sm text-gray-500">Please check in</p>
                </div>
                <div className="space-y-3">
                  <button className="w-full bg-primary text-white py-3 rounded-lg font-medium flex items-center justify-center gap-2">
                    <Icon icon="mdi:qrcode-scan" className="w-5 h-5" />
                    Scan QR Code
                  </button>
                  <button className="w-full bg-gray-100 text-gray-700 py-3 rounded-lg font-medium flex items-center justify-center gap-2">
                    <Icon icon="mdi:keyboard" className="w-5 h-5" />
                    Manual Entry
                  </button>
                </div>
              </div>
            </div>

            {/* Floating Badge - Check In */}
            <div className="absolute -bottom-4 left-4 bg-white rounded-xl shadow-lg p-3 border border-gray-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <Icon icon="mdi:check-circle" className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <div className="text-xs text-gray-500">Visitor Checked In</div>
                  <div className="text-sm font-medium text-gray-900">John Smith, 9:15 AM</div>
                </div>
              </div>
            </div>

            {/* Floating Badge - Host Notification */}
            <div className="absolute top-4 right-4 bg-white rounded-xl shadow-lg p-3 border border-gray-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon icon="mdi:bell-ring" className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-xs text-gray-500">Host Notified</div>
                  <div className="text-sm font-medium text-gray-900">SMS & Email Sent</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VMSHero;
