"use client";

import React from "react";
import { Icon } from "@iconify/react";

const whyIMPRINT = [
  {
    icon: "mdi:brain",
    title: "AI-Powered",
    description: "MOM transcription, NLP reporting, and AI lead scoring give you insights no other platform offers.",
    highlight: "Smart automation",
  },
  {
    icon: "mdi:lightning-bolt",
    title: "Real-time Everything",
    description: "Live location tracking, instant notifications, and real-time dashboards. Zero lag operations.",
    highlight: "Instant visibility",
  },
  {
    icon: "mdi:cellphone-link",
    title: "Mobile-First",
    description: "Purpose-built mobile apps for field agents and managers. Works offline, syncs when connected.",
    highlight: "iOS & Android",
  },
  {
    icon: "mdi:cog-sync",
    title: "Highly Configurable",
    description: "Custom forms, workflows, and reports tailored to your industry and processes.",
    highlight: "Flexible platform",
  },
  {
    icon: "mdi:earth",
    title: "Multi-Industry",
    description: "Proven across Banking, Pharma, FMCG, Telecom, Construction, and Logistics industries.",
    highlight: "6+ industries",
  },
  {
    icon: "mdi:headset",
    title: "Global Support",
    description: "24/7 support across 3 continents. Dedicated customer success managers for enterprise clients.",
    highlight: "100+ customers",
  },
];

const metrics = [
  { value: "20%+", label: "Productivity Increase", icon: "mdi:trending-up" },
  { value: "30%", label: "Cost Reduction", icon: "mdi:cash-minus" },
  { value: "100%", label: "Field Visibility", icon: "mdi:eye" },
  { value: "50%", label: "Less Paperwork", icon: "mdi:file-document-remove" },
];

const clients = [
  { name: "HDFC Bank", logo: "https://www.hdfcbank.com/content/api/contentstream-id/723fb80a-2dde-42a3-9793-7ae1be57c87f/0a9c4f7e-45a0-4f63-8f7f-6f8e8c8e8c8e" },
  { name: "ICICI Bank", logo: "https://www.icicibank.com/etc.clientlibs/icicibank/clientlibs/clientlib-base/resources/images/logo.svg" },
  { name: "Cipla", logo: "https://www.cipla.com/sites/default/files/2021-07/cipla-logo.svg" },
  { name: "Sun Pharma", logo: "https://www.sunpharma.com/sites/all/themes/sunpharma_theme/images/logo.png" },
  { name: "Dabur", logo: "https://www.dabur.com/img/dabur-logo.png" },
  { name: "Airtel", logo: "https://www.airtel.in/assets/images/airtel-logo.svg" },
  { name: "Vodafone Idea", logo: "https://www.myvi.in/content/dam/vodafoneideadigital/staticpages/vi-logo.svg" },
  { name: "L&T", logo: "https://www.larsentoubro.com/media/assets/images/lt-logo.svg" },
  { name: "Mahindra", logo: "https://www.mahindra.com/resources/images/mahindra-logo.svg" },
  { name: "Tata Motors", logo: "https://www.tatamotors.com/wp-content/themes/developer/images/tata-logo.svg" },
];

const IMPRINTBenefits = () => {
  return (
    <section className="bg-gray-900 py-20 lg:py-28 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-md px-4 py-2 mb-6">
            <Icon icon="mdi:star-shooting" className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-white">Why IMPRINT</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Why Choose <span className="text-primary">IMPRINT AI?</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Turn your field operations from a liability into a competitive advantage.
          </p>
        </div>

        {/* Why IMPRINT Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {whyIMPRINT.map((item, index) => (
            <div
              key={index}
              className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center mb-5">
                <Icon icon={item.icon} className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-primary transition-colors">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">{item.description}</p>
              <div className="flex items-center gap-2 text-sm">
                <Icon icon="mdi:check-circle" className="w-4 h-4 text-primary" />
                <span className="text-primary font-medium">{item.highlight}</span>
              </div>
            </div>
          ))}
        </div>

         

        {/* Trusted By */}
        <div className="mt-16 pt-16 border-t border-white/10">
          <p className="text-center text-sm text-gray-500 mb-2">Trusted by Industry Leaders</p>
          <p className="text-center text-xs text-gray-600 mb-8">100+ customers across 3 continents</p>
          <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-5 gap-6 items-center justify-items-center">
            {clients.map((client, i) => (
              <div key={i} className="bg-white/10 rounded-lg p-4 hover:bg-white/20 transition-colors h-16 w-full max-w-[140px] flex items-center justify-center">
                <span className="text-white/80 text-xs font-medium text-center">{client.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default IMPRINTBenefits;
