"use client";

import React from "react";
import { Icon } from "@iconify/react";

const benefits = [
  { metric: "40%", label: "Cost Reduction", description: "Average savings in facility management operational costs.", icon: "mdi:trending-down" },
  { metric: "3x", label: "Faster Processing", description: "Improvement in service request resolution time.", icon: "mdi:lightning-bolt" },
  { metric: "95%", label: "Employee Satisfaction", description: "Reported satisfaction rate with the seamless experience.", icon: "mdi:emoticon-happy" },
  { metric: "60%", label: "Time Saved", description: "Reduction in administrative overhead for facility managers.", icon: "mdi:clock-check" },
];

const AFMBenefits = () => {
  return (
    <section className="bg-gray-900 py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 mb-6">
            <Icon icon="mdi:chart-line" className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-white">Proven Results</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Measurable Impact on Your <span className="text-primary">Bottom Line</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">Join 500+ enterprises that have transformed their facility operations with AFM.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {benefits.map((benefit, index) => (
            <div key={index} className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-md p-6 hover:bg-white/10 transition-all duration-300">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                  <Icon icon={benefit.icon} className="w-5 h-5 text-primary" />
                </div>
              </div>
              <div className="text-4xl lg:text-5xl font-bold text-white mb-2 group-hover:text-primary transition-colors">{benefit.metric}</div>
              <div className="text-lg font-semibold text-white mb-2">{benefit.label}</div>
              <p className="text-sm text-gray-400">{benefit.description}</p>
            </div>
          ))}
        </div>

        {/* Testimonial */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-md p-8 lg:p-12">
            <div className="flex items-start gap-6">
              <div className="hidden lg:block">
                <Icon icon="mdi:format-quote-open" className="w-16 h-16 text-primary/30" />
              </div>
              <div className="flex-1">
                <p className="text-xl lg:text-2xl text-white font-light leading-relaxed mb-8">
                  "AFM transformed how we manage our 5 campuses. The unified platform eliminated 12 different tools and reduced our operational costs by 35% in the first year."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-lg">PS</div>
                  <div>
                    <div className="text-white font-semibold">Priya Sharma</div>
                    <div className="text-gray-400 text-sm">Head of Facilities</div>
                    <div className="text-primary text-sm">Fortune 500 Tech Company</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Logos */}
        <div className="mt-16 pt-16 border-t border-white/10">
          <p className="text-center text-sm text-gray-500 mb-8">Trusted by leading enterprises</p>
          <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-16 opacity-50">
            {["TCS", "Infosys", "Wipro", "HCL", "Tech Mahindra", "L&T"].map((company, i) => (
              <div key={i} className="text-white/60 font-semibold text-lg hover:text-white transition-colors">{company}</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AFMBenefits;
