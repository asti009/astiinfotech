"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";

const stats = [
  { value: "10x", label: "Faster Insights" },
  { value: "85%", label: "Cost Reduction" },
  { value: "99.9%", label: "Accuracy" },
  { value: "24/7", label: "Availability" },
];

const AstiAIHero = () => {
  return (
    <section className="relative bg-gradient-to-b from-gray-900 via-gray-900 to-black overflow-hidden min-h-screen flex items-center">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.15]" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }} />
        
        {/* Gradient Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[128px] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[150px]" />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [-20, 20, -20],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 lg:pt-36 lg:pb-24 relative z-10">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <ol className="flex items-center gap-2 text-sm">
            <li>
              <Link href="/" className="text-gray-400 hover:text-white transition-colors">Home</Link>
            </li>
            <li className="text-gray-600">/</li>
            <li>
              <Link href="/solutions" className="text-gray-400 hover:text-white transition-colors">Solutions</Link>
            </li>
            <li className="text-gray-600">/</li>
            <li><span className="text-white font-medium">ASTI AI</span></li>
          </ol>
        </nav>

        {/* Hero Content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div 
            className="max-w-xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div 
              className="inline-flex items-center rounded-full gap-2 bg-white/5 backdrop-blur-sm border border-white/10 px-4 py-2 mb-6"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span className="text-sm font-medium text-white/90">Powered by Advanced AI</span>
            </motion.div>

            <motion.h1 
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Intelligent Automation
              <span className="block bg-gradient-to-r from-primary via-pink-500 to-purple-500 bg-clip-text text-transparent">
                for Your Enterprise
              </span>
            </motion.h1>

            <motion.p 
              className="text-lg lg:text-xl text-gray-400 mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Transform your business operations with ASTI AI — our cutting-edge artificial intelligence 
              platform that automates complex workflows, delivers predictive insights, and drives 
              intelligent decision-making across your enterprise.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div 
              className="flex flex-wrap gap-4 mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <Link href="/contact" className="group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-sm select-none transition-all duration-300 ease-in-out bg-primary hover:bg-primary/90 text-white font-medium h-12 pl-5 pr-2 text-sm shadow-lg shadow-primary/25">
                <span>Get Early Access</span>
                <span className="bg-white/20 group-hover:bg-white/30 rounded-sm p-1.5 flex items-center justify-center transition-colors duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </span>
              </Link>
              <Link href="#capabilities" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-white/20 bg-white/5 backdrop-blur-sm text-white hover:bg-white/10 font-medium h-12 px-6 text-sm transition-colors">
                <Icon icon="mdi:play-circle-outline" className="w-5 h-5" />
                <span>Watch Demo</span>
              </Link>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div 
              className="flex flex-wrap items-center gap-6 text-sm text-gray-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <div className="flex items-center gap-2">
                <Icon icon="mdi:shield-check" className="w-5 h-5 text-green-500" />
                <span>Enterprise Security</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon icon="mdi:lock" className="w-5 h-5 text-green-500" />
                <span>GDPR Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon icon="mdi:check-decagram" className="w-5 h-5 text-green-500" />
                <span>SOC 2 Type II</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - AI Visualization */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {/* AI Brain Visualization */}
            <div className="relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-xl rounded-2xl border border-white/10 p-8 overflow-hidden">
              {/* Central AI Core */}
              <div className="relative h-80 flex items-center justify-center">
                {/* Orbiting Rings */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div 
                    className="absolute w-64 h-64 rounded-full border border-white/10"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  />
                  <motion.div 
                    className="absolute w-48 h-48 rounded-full border border-primary/30"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  />
                  <motion.div 
                    className="absolute w-32 h-32 rounded-full border border-purple-500/30"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  />
                </div>

                {/* Central Icon */}
                <motion.div 
                  className="relative z-10 w-24 h-24 rounded-2xl bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center shadow-2xl shadow-primary/30"
                  animate={{ 
                    boxShadow: [
                      "0 25px 50px -12px rgba(223, 10, 10, 0.3)",
                      "0 25px 50px -12px rgba(168, 85, 247, 0.3)",
                      "0 25px 50px -12px rgba(223, 10, 10, 0.3)",
                    ]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <Icon icon="mdi:brain" className="w-12 h-12 text-white" />
                </motion.div>

                {/* Floating Feature Cards */}
                <motion.div 
                  className="absolute top-4 left-4 bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/10"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <div className="flex items-center gap-2">
                    <Icon icon="mdi:chart-line" className="w-5 h-5 text-primary" />
                    <span className="text-xs text-white font-medium">Predictive Analytics</span>
                  </div>
                </motion.div>

                <motion.div 
                  className="absolute top-4 right-4 bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/10"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                >
                  <div className="flex items-center gap-2">
                    <Icon icon="mdi:robot" className="w-5 h-5 text-purple-500" />
                    <span className="text-xs text-white font-medium">Auto Processing</span>
                  </div>
                </motion.div>

                <motion.div 
                  className="absolute bottom-4 left-4 bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/10"
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                >
                  <div className="flex items-center gap-2">
                    <Icon icon="mdi:shield-check" className="w-5 h-5 text-green-500" />
                    <span className="text-xs text-white font-medium">Smart Security</span>
                  </div>
                </motion.div>

                <motion.div 
                  className="absolute bottom-4 right-4 bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/10"
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
                >
                  <div className="flex items-center gap-2">
                    <Icon icon="mdi:cog-sync" className="w-5 h-5 text-blue-500" />
                    <span className="text-xs text-white font-medium">Auto Optimization</span>
                  </div>
                </motion.div>
              </div>

              {/* Status Bar */}
              <div className="mt-6 pt-6 border-t border-white/10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </span>
                    <span className="text-sm text-gray-400">AI Engine Active</span>
                  </div>
                  <div className="text-xs text-gray-500">Processing 2.4M requests/day</div>
                </div>
              </div>
            </div>

            {/* Floating Notification */}
            <motion.div 
              className="absolute -top-4 -right-4 bg-white rounded-xl shadow-2xl p-3 border border-gray-100"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 }}
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center">
                  <Icon icon="mdi:lightning-bolt" className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-gray-900">AI Insight Ready</div>
                  <div className="text-[10px] text-gray-500">New prediction available</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats Bar */}
        <motion.div 
          className="mt-20 pt-12 border-t border-white/10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div 
                key={index} 
                className="text-center group"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.9 + index * 0.1 }}
              >
                <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent group-hover:from-primary group-hover:to-purple-500 transition-all duration-300">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AstiAIHero;
