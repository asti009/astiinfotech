"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Icon } from "@iconify/react";

const WorkspaceHero = () => {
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
              <span className="text-gray-900 font-medium">Desk & Parking</span>
            </li>
          </ol>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center rounded-full gap-2 bg-primary/10 border border-primary/20 px-4 py-2 mb-6">
              <Icon icon="mdi:desk" className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Smart Workspace</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Desk & Parking
              <span className="text-primary block">Management</span>
            </h1>

            <p className="text-lg lg:text-xl text-gray-600 mb-6 leading-relaxed">
              Empower your hybrid workforce with smart desk booking and parking reservation. 
              Give employees the flexibility to choose where they work while optimizing your real estate.
            </p>

            <p className="text-gray-500 mb-8">
              Eliminate manual scheduling, prevent double bookings, and get real-time insights 
              into space utilization. Perfect for modern hybrid workplaces.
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

          {/* Right Visual - Hero Image */}
          <div className="relative">
            <div className="relative">
              <Image
                src="/images/hero/workspaceheroimage.svg"
                alt="Desk & Parking Management - Smart workspace booking solution"
                width={600}
                height={500}
                className="w-full h-auto"
                priority
              />
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-4 left-4 bg-white rounded-xl shadow-lg p-3 border border-gray-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <Icon icon="mdi:check-circle" className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <div className="text-xs text-gray-500">Booking Confirmed</div>
                  <div className="text-sm font-medium text-gray-900">Desk D-12, 9 AM</div>
                </div>
              </div>
            </div>

            {/* Floating Badge - Parking */}
            <div className="absolute top-4 right-4 bg-white rounded-xl shadow-lg p-3 border border-gray-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon icon="mdi:car" className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-xs text-gray-500">Parking Reserved</div>
                  <div className="text-sm font-medium text-gray-900">Spot P-24</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkspaceHero;
