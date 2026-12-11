"use client";
import React, { useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@iconify/react";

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
        {/* Gradient Orbs */}
       
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
        
        {/* Decorative Corner Elements */}
         

        

        

        {/* Decorative Circle Rings */}
        <div className="hidden lg:block absolute top-1/2 -left-24 -translate-y-1/2">
          <motion.div
            initial={{ opacity: 0, rotate: 0 }}
            animate={{ opacity: 0.3, rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="w-48 h-48 border border-dashed border-primary/10 rounded-full"
          />
        </div>
        <div className="hidden lg:block absolute top-1/3 -right-20">
          <motion.div
            initial={{ opacity: 0, rotate: 0 }}
            animate={{ opacity: 0.2, rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="w-40 h-40 border border-dashed border-primary/10 rounded-full"
          />
        </div>

         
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
                {/* Underline accent */}
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  className="absolute -bottom-1 left-0 w-full h-1 bg-primary/20 origin-left"
                />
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
          
          {/* Hero Visual */}
          <div className="col-span-12 lg:col-span-6 order-1 lg:order-2 relative">
            <motion.div
              {...scaleIn}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              {/* Decorative frame behind image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="absolute -inset-4 "
              />
              
             

              {/* Main Image */}
              <div className="relative rounded-lg overflow-hidden shadow-2xl shadow-black/10">
                <Image
                  src="/images/hero/htohero.webp"
                  alt="Asti Infotech - AI-powered business solutions dashboard"
                  width={700}
                  height={500}
                  className="w-full h-auto"
                  priority
                />
                
                {/* Subtle gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-transparent" />
              </div>

              {/* Floating badge */}
              

              {/* Floating tech badge */}
              
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator - Desktop only */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="hidden lg:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="text-xs text-black/40 uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 border-2 border-black/20 rounded-full flex items-start justify-center p-1"
        >
          <motion.div className="w-1.5 h-2.5 bg-black/30 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
