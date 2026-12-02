"use client";

import Link from "next/link";

const heroStats = [
  { label: "Daily Transaction Volume", value: "50M+" },
  { label: "Active Users", value: "50L+" },
  { label: "Latency Reduction", value: "56%" },
  { label: "System Uptime", value: "99.9%" },
  { label: "Conversion Improvement", value: "+60%" },
];

const BFSIHero = () => {
  return (
    <section className="relative bg-white pt-28 lg:pt-36 pb-16 lg:pb-24 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-50/50 to-transparent pointer-events-none" />
      
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          {/* Label */}
          <div className="mb-6">
            <span className="m-0 inline-flex items-center gap-2.5 rounded-[2px] border border-gray-200 bg-gray-50 px-3 py-1.5 text-[13px] font-medium text-gray-600">
              Services
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
            AI-Powered BFSI Product Engineering Services
          </h1>

          {/* Description */}
          <p className="text-lg sm:text-xl text-gray-600 leading-relaxed mb-8 max-w-3xl">
            Build banking and finance enterprise solutions that can handle scale, regulation, and AI adoption together. We help banks, insurers, fintechs, and financial platforms modernize legacy infrastructure, launch secure digital products, and improve production performance across critical financial workflows.
          </p>

          {/* CTA Button - Same style as Home Hero */}
          <Link 
            href="/contact" 
            className="group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-sm select-none transition-all duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 border border-black bg-black text-white hover:bg-white hover:text-black font-medium h-12 pl-5 pr-2 text-sm"
          >
            Talk to Our BFSI Experts
            <span className="bg-white group-hover:bg-black rounded-sm p-1.5 flex items-center justify-center transition-colors duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#df0a0a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </span>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6">
          {heroStats.map((stat, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl p-5 border border-gray-100 hover:border-primary/20 hover:shadow-md transition-all"
            >
              <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">
                {stat.value}
              </div>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BFSIHero;
