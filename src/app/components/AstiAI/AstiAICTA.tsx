"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Icon } from "@iconify/react";
import Link from "next/link";

const AstiAICTA = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 lg:py-28 bg-gradient-to-br from-gray-900 via-gray-900 to-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[200px]" />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[150px]" />
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)`,
        backgroundSize: '50px 50px',
      }} />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Badge */}
          <motion.div 
            className="inline-flex items-center rounded-full gap-2 bg-white/5 backdrop-blur-sm border border-white/10 px-4 py-2 mb-8"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-sm font-medium text-white/90">Limited Early Access Available</span>
          </motion.div>

          {/* Heading */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Ready to Transform Your
            <span className="block bg-gradient-to-r from-primary via-pink-500 to-purple-500 bg-clip-text text-transparent">
              Business with AI?
            </span>
          </h2>

          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            Join leading enterprises already using ASTI AI to automate operations, 
            gain predictive insights, and drive intelligent decision-making.
          </p>

          {/* CTA Buttons */}
          <motion.div 
            className="flex flex-wrap gap-4 justify-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Link 
              href="/contact" 
              className="group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-sm select-none transition-all duration-300 ease-in-out bg-primary hover:bg-primary/90 text-white font-medium h-14 pl-6 pr-3 text-base shadow-lg shadow-primary/30"
            >
              <span>Get Early Access</span>
              <span className="bg-white/20 group-hover:bg-white/30 rounded-sm p-2 flex items-center justify-center transition-colors duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </span>
            </Link>
            <Link 
              href="/contact" 
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-white/20 bg-white/5 backdrop-blur-sm text-white hover:bg-white/10 font-medium h-14 px-8 text-base transition-colors"
            >
              <Icon icon="mdi:calendar" className="w-5 h-5" />
              <span>Schedule Demo</span>
            </Link>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div 
            className="flex flex-wrap items-center justify-center gap-8 text-sm text-gray-500"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="flex items-center gap-2">
              <Icon icon="mdi:check-circle" className="w-5 h-5 text-green-500" />
              <span className="text-gray-400">No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <Icon icon="mdi:check-circle" className="w-5 h-5 text-green-500" />
              <span className="text-gray-400">Free 30-day trial</span>
            </div>
            <div className="flex items-center gap-2">
              <Icon icon="mdi:check-circle" className="w-5 h-5 text-green-500" />
              <span className="text-gray-400">Dedicated onboarding</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Logos */}
        <motion.div 
          className="mt-16 pt-12 border-t border-white/10"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <p className="text-center text-sm text-gray-500 mb-8">
            Trusted by forward-thinking enterprises
          </p>
          <div className="flex flex-wrap items-center justify-center gap-12 opacity-50">
            <Icon icon="simple-icons:sap" className="w-16 h-8 text-white" />
            <Icon icon="simple-icons:oracle" className="w-20 h-8 text-white" />
            <Icon icon="simple-icons:salesforce" className="w-24 h-8 text-white" />
            <Icon icon="simple-icons:microsoft" className="w-24 h-8 text-white" />
            <Icon icon="simple-icons:google" className="w-20 h-8 text-white" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AstiAICTA;
