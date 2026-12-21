"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Icon } from "@iconify/react";
import Link from "next/link";

const AstiAICTA = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 lg:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 lg:p-12 text-center relative overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
              backgroundSize: '30px 30px',
            }} />
          </div>

          <div className="relative z-10 max-w-2xl mx-auto">
            <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center mx-auto mb-6">
              <Icon icon="mdi:robot-happy-outline" className="w-8 h-8 text-primary" />
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Try ASTI AI?
            </h2>
            
            <p className="text-lg text-gray-300 mb-8">
              Start chatting now and experience the power of AI-assisted answers. 
              No sign-up required.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <Link 
                href="https://imprintai.astiinfotech.com/chat" 
                target="_blank"
                className="group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-sm select-none transition-all duration-300 ease-in-out bg-primary hover:bg-primary/90 text-white font-medium h-12 pl-5 pr-2 text-sm"
              >
                <span>Start Chatting</span>
                <span className="bg-white/20 group-hover:bg-white/30 rounded-sm p-1.5 flex items-center justify-center transition-colors duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </span>
              </Link>
              <Link 
                href="/contact" 
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-white/30 text-white hover:bg-white/10 font-medium h-12 px-6 text-sm transition-colors"
              >
                Contact Sales
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AstiAICTA;
