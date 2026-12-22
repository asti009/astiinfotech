"use client";
import React, { useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { OrbitingCircles } from "@/app/components/ui/orbiting-circles";

const Hero: React.FC = () => {
  const ref = useRef(null);

  // Animation variants
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
  };

  const fadeInLeft = {
    initial: { opacity: 0, x: -40 },
    animate: { opacity: 1, x: 0 },
  };

  const scaleIn = {
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1 },
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-grey via-white to-grey min-h-[90vh] lg:min-h-screen flex items-center">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4 pt-28 sm:pt-32 lg:pt-36 pb-16 lg:pb-20 relative z-10">
        <div className="grid grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* Text Content */}
          <div className="col-span-12 lg:col-span-6 order-2 lg:order-1">
            {/* Main Heading */}
            <motion.h1
              {...fadeInLeft}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-dark mb-0 font-semibold tracking-[-1.2px] text-[32px] leading-[38px] sm:text-[44px] sm:leading-[50px] md:text-[58px] md:leading-[64px]"
            >
              Future-ready{" "}
              <span className="relative inline-block">
                <span className="relative z-10">solutions</span>
              </span>
              {" "}for your business
            </motion.h1>

            {/* Subheading */}
            <motion.p
              {...fadeInUp}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg font-medium text-black/50 sm:py-1.875 py-5 max-w-xl"
            >
              We build smart software that helps businesses track their teams in the field, manage employee transportation, monitor school buses, and run workplaces more efficiently — all in real-time, from one platform.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              {...fadeInUp}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-8 sm:mb-10"
            >
              <Link 
                href="/services" 
                className="group inline-flex items-center justify-center gap-2 sm:gap-3 whitespace-nowrap rounded-sm select-none transition-all duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 border border-black bg-black text-white hover:bg-white hover:text-black font-medium h-11 sm:h-12 pl-4 sm:pl-5 pr-1.5 sm:pr-2 text-sm"
              >
                Browse our services
                <span className="bg-white group-hover:bg-black rounded-sm p-1 sm:p-1.5 flex items-center justify-center transition-colors duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#df0a0a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </span>
              </Link>
            </motion.div>

            {/* Stats Row */}
            <motion.div
              {...fadeInUp}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap items-center gap-6 sm:gap-8"
            >
              <div className="flex items-center gap-2">
                <span className="text-2xl sm:text-3xl font-bold text-primary">65+</span>
                <span className="text-xs sm:text-sm text-black/50 leading-tight">Enterprise<br />Clients</span>
              </div>
              <div className="w-px h-10 bg-black/10" />
              <div className="flex items-center gap-2">
                <span className="text-2xl sm:text-3xl font-bold text-primary">40k+</span>
                <span className="text-xs sm:text-sm text-black/50 leading-tight">Active<br />Users</span>
              </div>
              <div className="w-px h-10 bg-black/10 hidden sm:block" />
              <div className="hidden sm:flex items-center gap-2">
                <span className="text-2xl sm:text-3xl font-bold text-primary">99.9%</span>
                <span className="text-xs sm:text-sm text-black/50 leading-tight">Uptime<br />SLA</span>
              </div>
            </motion.div>
          </div>
          
          {/* Hero Visual - Orbiting Circles */}
          <div className="col-span-12 lg:col-span-6 order-1 lg:order-2 relative">
            <motion.div
              {...scaleIn}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative flex items-center justify-center h-[350px] sm:h-[400px] lg:h-[500px] w-full"
            >
              {/* Center Logo/Icon */}
              <div className="absolute z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-primary to-rose-600 flex items-center justify-center shadow-xl shadow-primary/30">
                <Icon icon="mdi:rocket-launch" className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
              </div>

              {/* Inner Orbit - Business Icons */}
              <OrbitingCircles radius={80} duration={25} speed={1}>
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white shadow-lg border border-gray-100 flex items-center justify-center">
                  <Icon icon="mdi:bus" className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                </div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white shadow-lg border border-gray-100 flex items-center justify-center">
                  <Icon icon="mdi:map-marker-path" className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
                </div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white shadow-lg border border-gray-100 flex items-center justify-center">
                  <Icon icon="mdi:account-group" className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
                </div>
              </OrbitingCircles>

              {/* Outer Orbit - Tech Icons (reverse direction) */}
              <OrbitingCircles radius={140} duration={30} reverse speed={1}>
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white shadow-lg border border-gray-100 flex items-center justify-center">
                  <Icon icon="mdi:chart-line" className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" />
                </div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white shadow-lg border border-gray-100 flex items-center justify-center">
                  <Icon icon="mdi:shield-check" className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                </div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white shadow-lg border border-gray-100 flex items-center justify-center">
                  <Icon icon="mdi:cog-sync" className="w-5 h-5 sm:w-6 sm:h-6 text-orange-500" />
                </div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white shadow-lg border border-gray-100 flex items-center justify-center">
                  <Icon icon="mdi:cellphone-link" className="w-5 h-5 sm:w-6 sm:h-6 text-teal-600" />
                </div>
              </OrbitingCircles>

              {/* Outermost Orbit - Solution Icons */}
              <OrbitingCircles radius={200} duration={40} speed={1} className="hidden lg:flex">
                <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl bg-white shadow-lg border border-gray-100 flex items-center justify-center">
                  <Icon icon="mdi:school-outline" className="w-6 h-6 sm:w-7 sm:h-7 text-indigo-600" />
                </div>
                <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl bg-white shadow-lg border border-gray-100 flex items-center justify-center">
                  <Icon icon="mdi:office-building" className="w-6 h-6 sm:w-7 sm:h-7 text-gray-700" />
                </div>
                <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl bg-white shadow-lg border border-gray-100 flex items-center justify-center">
                  <Icon icon="mdi:robot-happy-outline" className="w-6 h-6 sm:w-7 sm:h-7 text-primary" />
                </div>
                <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl bg-white shadow-lg border border-gray-100 flex items-center justify-center">
                  <Icon icon="mdi:truck-delivery" className="w-6 h-6 sm:w-7 sm:h-7 text-cyan-600" />
                </div>
                <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl bg-white shadow-lg border border-gray-100 flex items-center justify-center">
                  <Icon icon="mdi:hospital-building" className="w-6 h-6 sm:w-7 sm:h-7 text-rose-600" />
                </div>
              </OrbitingCircles>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
