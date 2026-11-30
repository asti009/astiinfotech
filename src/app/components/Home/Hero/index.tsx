"use client";
import React, { useRef } from "react";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import Image from "next/image";
import Link from "next/link";

const Hero: React.FC = () => {
  const ref = useRef(null);

  const fadeInUp = {
    initial: { y: 30, opacity: 0 },
    animate: { y: 0, opacity: 1 },
  };

  const fadeInRight = {
    initial: { x: 50, opacity: 0 },
    animate: { x: 0, opacity: 1 },
  };

  const stats = [
    { number: "150+", label: "Projects Delivered" },
    { number: "50+", label: "Happy Clients" },
    { number: "10+", label: "Years Experience" },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-darklight dark:via-darkmode dark:to-darklight pt-32 lg:pt-40 pb-16 lg:pb-24">
      {/* Background Pattern */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 -left-20 w-60 h-60 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-40 h-40 bg-orange-500/5 rounded-full blur-2xl"></div>
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      </div>

      <div className="container mx-auto px-4 lg:px-6 relative z-10">
        <div className="grid grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="col-span-12 lg:col-span-6 order-2 lg:order-1">
            <motion.div
              initial="initial"
              animate="animate"
              transition={{ staggerChildren: 0.15 }}
            >
              {/* Badge */}
              <motion.div 
                variants={fadeInUp}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 bg-primary/10 dark:bg-primary/20 text-primary px-4 py-2 rounded-full mb-6"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                <span className="text-sm font-semibold">Trusted by 50+ Companies</span>
              </motion.div>

              {/* Heading */}
              <motion.h1 
                variants={fadeInUp}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-gray-900 dark:text-white font-bold tracking-tight text-3xl sm:text-4xl md:text-5xl lg:text-[56px] lg:leading-[1.1] mb-6"
              >
                Build Innovative
                <span className="relative">
                  <span className="relative z-10 text-primary"> Apps </span>
                  <svg className="absolute -bottom-2 left-0 w-full h-3 text-primary/20" viewBox="0 0 100 12" preserveAspectRatio="none">
                    <path d="M0,8 Q25,0 50,8 T100,8" stroke="currentColor" strokeWidth="4" fill="none"/>
                  </svg>
                </span>
                For Your Business
              </motion.h1>

              {/* Description */}
              <motion.p 
                variants={fadeInUp}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-base sm:text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-8 max-w-xl"
              >
                Build smarter, move faster, and grow stronger with custom apps designed to support your business every step of the way. We transform ideas into powerful digital solutions.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div 
                variants={fadeInUp}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-wrap items-center gap-4 mb-10"
              >
                <Link 
                  href="/services" 
                  className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white font-semibold px-6 py-3.5 rounded-xl transition-all duration-300 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5"
                >
                  Explore Services
                  <Icon icon="solar:arrow-right-linear" className="w-5 h-5" />
                </Link>
                <Link 
                  href="/contact" 
                  className="inline-flex items-center gap-2 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-white font-semibold px-6 py-3.5 rounded-xl border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:-translate-y-0.5"
                >
                  <Icon icon="solar:phone-calling-linear" className="w-5 h-5" />
                  Let's Talk
                </Link>
              </motion.div>

              {/* Stats */}
              <motion.div 
                variants={fadeInUp}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex flex-wrap items-center gap-6 lg:gap-10 pt-6 border-t border-gray-200 dark:border-gray-700"
              >
                {stats.map((stat, index) => (
                  <div key={index} className="text-center sm:text-left">
                    <div className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                      {stat.number}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>

          {/* Right Image */}
          <div className="col-span-12 lg:col-span-6 order-1 lg:order-2">
            <motion.div
              initial="initial"
              animate="animate"
              variants={fadeInRight}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
            >
              {/* Decorative Elements */}
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary/10 rounded-2xl -z-10"></div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-orange-500/10 rounded-full -z-10"></div>
              
              {/* Main Image Container */}
              <div className="relative bg-gradient-to-br from-primary/5 to-orange-500/5 rounded-3xl p-4 lg:p-6">
                <div className="relative overflow-hidden rounded-2xl bg-white dark:bg-gray-800 shadow-2xl">
                  <Image
                    src="/images/hero/htohero.webp"
                    alt="Innovative Business Solutions"
                    width={700}
                    height={600}
                    className="w-full h-auto object-cover"
                    priority
                  />
                </div>

                {/* Floating Card 1 */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  className="absolute -left-4 lg:-left-8 top-1/4 bg-white dark:bg-gray-800 rounded-xl shadow-xl p-4 hidden sm:block"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                      <Icon icon="solar:check-circle-bold" className="w-6 h-6 text-green-500" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-gray-900 dark:text-white">99.9% Uptime</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">Reliability Guaranteed</div>
                    </div>
                  </div>
                </motion.div>

                {/* Floating Card 2 */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 1 }}
                  className="absolute -right-4 lg:-right-8 bottom-1/4 bg-white dark:bg-gray-800 rounded-xl shadow-xl p-4 hidden sm:block"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <Icon icon="solar:users-group-rounded-bold" className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-gray-900 dark:text-white">24/7 Support</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">Always Available</div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Trusted By Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-16 lg:mt-24"
        >
          <p className="text-center text-sm font-medium text-gray-500 dark:text-gray-400 mb-8">
            TRUSTED BY LEADING COMPANIES
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-16 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
            <Image src="/images/info/google.svg" alt="Google" width={100} height={32} className="h-6 w-auto" />
            <Image src="/images/info/microsoft.svg" alt="Microsoft" width={100} height={32} className="h-6 w-auto" />
            <Image src="/images/info/amazon.svg" alt="Amazon" width={100} height={32} className="h-6 w-auto" />
            <Image src="/images/info/unique.svg" alt="Partner" width={100} height={32} className="h-6 w-auto" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
