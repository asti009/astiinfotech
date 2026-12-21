"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";

const AstiAIHero = () => {
  return (
    <section className="relative bg-white overflow-hidden">
      {/* Subtle Background Pattern */}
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
            <li><span className="text-gray-900 font-medium">ASTI AI</span></li>
          </ol>
        </nav>

        {/* Hero Content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div 
            className="max-w-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center rounded-md gap-2 bg-primary/5 border border-primary/10 px-4 py-2 mb-6">
              <Icon icon="mdi:robot-happy-outline" className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">AI-Powered Assistant</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
              Meet ASTI AI
              <span className="block text-primary">Your Smart Assistant</span>
            </h1>

            <p className="text-lg lg:text-xl text-gray-600 mb-8 leading-relaxed">
              An intelligent chatbot that understands your questions and provides instant, 
              accurate answers from your knowledge base. Simple, fast, and always available.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mb-10">
              <Link 
                href="https://imprintai.astiinfotech.com/chat" 
                target="_blank"
                className="group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-sm select-none transition-all duration-300 ease-in-out border border-black bg-black text-white hover:bg-white hover:text-black font-medium h-12 pl-5 pr-2 text-sm"
              >
                <span>Try ASTI AI Now</span>
                <span className="bg-white group-hover:bg-black rounded-sm p-1.5 flex items-center justify-center transition-colors duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#df0a0a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </span>
              </Link>
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-gray-300 bg-white text-gray-900 hover:border-gray-900 font-medium h-12 px-6 text-sm transition-colors">
                <Icon icon="mdi:calendar" className="w-5 h-5" />
                <span>Book a Demo</span>
              </Link>
            </div>

            {/* Simple Features */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Icon icon="mdi:check-circle" className="w-5 h-5 text-green-600" />
                <span>Instant Responses</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon icon="mdi:check-circle" className="w-5 h-5 text-green-600" />
                <span>24/7 Available</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon icon="mdi:check-circle" className="w-5 h-5 text-green-600" />
                <span>Free to Try</span>
              </div>
            </div>
          </motion.div>

          {/* Right Content - Chat Preview */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="relative bg-white rounded-2xl border border-gray-200 shadow-xl overflow-hidden">
              {/* Chat Header */}
              <div className="bg-gray-50 px-5 py-4 border-b border-gray-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-rose-500 flex items-center justify-center">
                  <Icon icon="mdi:robot-happy-outline" className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">ASTI AI</div>
                  <div className="flex items-center gap-1 text-xs text-green-600">
                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                    Online
                  </div>
                </div>
              </div>

              {/* Chat Messages */}
              <div className="p-5 space-y-4 bg-gray-50/50 min-h-[300px]">
                {/* User Message */}
                <div className="flex justify-end">
                  <div className="bg-primary text-white rounded-2xl rounded-br-sm px-4 py-3 max-w-[80%]">
                    <p className="text-sm">How does employee transport management work?</p>
                  </div>
                </div>

                {/* AI Response */}
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-primary to-rose-500 flex items-center justify-center">
                    <Icon icon="mdi:robot-happy-outline" className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-white rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm border border-gray-100 max-w-[85%]">
                    <p className="text-sm text-gray-700 leading-relaxed">
                      Our AFM platform handles everything from roster creation and route optimization 
                      to real-time tracking. Employees can book rides via the app, and admins get 
                      complete visibility of all trips. Would you like to know more about specific features?
                    </p>
                  </div>
                </div>

                {/* Typing Indicator */}
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-primary to-rose-500 flex items-center justify-center">
                    <Icon icon="mdi:robot-happy-outline" className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-white rounded-2xl px-4 py-3 shadow-sm border border-gray-100">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 rounded-full bg-gray-300 animate-bounce" style={{ animationDelay: '0ms' }}></span>
                      <span className="w-2 h-2 rounded-full bg-gray-300 animate-bounce" style={{ animationDelay: '150ms' }}></span>
                      <span className="w-2 h-2 rounded-full bg-gray-300 animate-bounce" style={{ animationDelay: '300ms' }}></span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Chat Input */}
              <div className="p-4 border-t border-gray-100 bg-white">
                <div className="flex items-center gap-3">
                  <input 
                    type="text" 
                    placeholder="Ask anything..." 
                    className="flex-1 bg-gray-100 rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/20"
                    disabled
                  />
                  <button className="w-10 h-10 rounded-lg bg-primary text-white flex items-center justify-center hover:bg-primary/90 transition-colors">
                    <Icon icon="mdi:send" className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AstiAIHero;
