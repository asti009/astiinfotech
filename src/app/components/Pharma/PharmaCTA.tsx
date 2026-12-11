"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Icon } from "@iconify/react";

const PharmaCTA: React.FC = () => {
  return (
    <section className="py-16 lg:py-24 bg-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Icon */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6"
          >
            <Icon icon="mdi:pill" className="w-8 h-8 text-primary" />
          </motion.div>

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4"
          >
            Bring Your Pharma Field Team Together with{" "}
            <span className="text-primary">IMPRINT</span>
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-white/60 text-lg mb-8 max-w-2xl mx-auto"
          >
            Book a personalized walkthrough to explore the platform against your team's territory structure, 
            reporting requirements and field management workflows.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-sm transition-all duration-300 border border-primary bg-primary text-white hover:bg-primary/90 font-medium h-12 px-8 text-sm"
            >
              Schedule a Demo
              <span className="bg-white/20 group-hover:bg-white/30 rounded-sm p-1.5 flex items-center justify-center transition-colors duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </span>
            </Link>
            <Link
              href="/solutions/imprint"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm transition-all duration-300 border border-white/20 bg-transparent text-white hover:bg-white/10 font-medium h-12 px-6 text-sm"
            >
              <Icon icon="mdi:information-outline" className="w-5 h-5" />
              Learn More About IMPRINT
            </Link>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-6 mt-10 pt-8 border-t border-white/10"
          >
            <div className="flex items-center gap-2 text-white/50">
              <Icon icon="mdi:check-decagram" className="w-5 h-5 text-green-500" />
              <span className="text-sm">ISO 27001 Certified</span>
            </div>
            <div className="flex items-center gap-2 text-white/50">
              <Icon icon="mdi:shield-check" className="w-5 h-5 text-green-500" />
              <span className="text-sm">SOC 2 Compliant</span>
            </div>
            <div className="flex items-center gap-2 text-white/50">
              <Icon icon="mdi:lock-check" className="w-5 h-5 text-green-500" />
              <span className="text-sm">Enterprise Grade Security</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PharmaCTA;
