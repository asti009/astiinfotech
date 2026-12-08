"use client";

import React from "react";
import { Icon } from "@iconify/react";

const whyAFM = [
  {
    icon: "mdi:tune-vertical",
    title: "Highly Configurable",
    description: "Every aspect of AFM can be tailored to your specific needs — from approval workflows to alert thresholds. No rigid, one-size-fits-all approach.",
    highlight: "100+ configurable parameters",
  },
  {
    icon: "mdi:arrow-expand-all",
    title: "Built to Scale",
    description: "Whether you have 100 employees or 50,000 across multiple cities, AFM scales effortlessly without compromising performance.",
    highlight: "Proven at enterprise scale",
  },
  {
    icon: "mdi:connection",
    title: "Fully Integrated",
    description: "Native integrations with HR systems, attendance tools, and enterprise platforms. No data silos, no manual syncing.",
    highlight: "SAP, Oracle, Workday & more",
  },
  {
    icon: "mdi:lightning-bolt",
    title: "Real-time Everything",
    description: "Live tracking, instant notifications, real-time dashboards. Every stakeholder gets up-to-the-second information.",
    highlight: "Zero lag operations",
  },
  {
    icon: "mdi:account-heart",
    title: "Employee-Centric",
    description: "Designed with the employee experience in mind — easy booking, transparent ETA, in-app safety features, and responsive support.",
    highlight: "95%+ employee satisfaction",
  },
  {
    icon: "mdi:lifebuoy",
    title: "Strong Support",
    description: "Dedicated implementation team, 24/7 technical support, and a customer success manager who understands your operations.",
    highlight: "24/7 support across timezones",
  },
];

const metrics = [
  { value: "40%", label: "Cost Reduction", icon: "mdi:trending-down" },
  { value: "90%", label: "Process Automation", icon: "mdi:robot" },
  { value: "100%", label: "Visibility", icon: "mdi:eye" },
  { value: "98%", label: "On-Time Performance", icon: "mdi:clock-check" },
];

const AFMBenefits = () => {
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
            <span className="text-sm font-medium text-white">Why AFM</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Why Choose <span className="text-primary">AFM?</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Six compelling reasons why leading enterprises trust AFM for their employee transport operations.
          </p>
        </div>

        {/* Why AFM Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {whyAFM.map((item, index) => (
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

       

        {/* Trusted By - Our Major Clients */}
        <div className="mt-16 pt-16 border-t border-white/10">
          <p className="text-center text-sm text-gray-500 mb-2">Our Major Clients Across Global Enterprises</p>
          <p className="text-center text-xs text-gray-600 mb-8">Leading global enterprises rely on AFM to run their daily employee transportation.</p>
          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 lg:gap-8 items-center justify-items-center">
            {[
              { name: "Broadridge", logo: "https://www.broadridge.com/_assets/images/logos/br-logo-teal.svg" },
              { name: "Sapiens", logo: "https://sapiens.com/wp-content/uploads/2023/01/sapiens-logo.svg" },
              { name: "Stellantis", logo: "https://www.stellantis.com/content/dam/stellantis-corporate/brand/logos/stellantis_official_logo.svg" },
              { name: "YouGov", logo: "https://business.yougov.com/hubfs/yougov-logo.svg" },
              { name: "BIG Language", logo: "https://biglanguage.com/wp-content/uploads/2023/01/BIG-Logo-RGB.svg" },
              { name: "Integreon", logo: "https://www.integreon.com/wp-content/uploads/2023/06/integreon-logo-dark.svg" },
              { name: "Innowia", logo: "https://www.innowia.com/images/logo.png" },
              { name: "Avalara", logo: "https://www.avalara.com/content/dam/avalara/public/images/logo/avalara-logo-green.svg" },
              { name: "Zee", logo: "https://www.zee.com/wp-content/themes/flavor/flavor/resources/static/images/logo.svg" },
              { name: "Boston Scientific", logo: "https://www.bostonscientific.com/content/dam/bostonscientific/logos/bsc-logo.svg" },
              { name: "Inshorts", logo: "https://www.inshorts.com/static/images/logo.png" },
              { name: "FIS", logo: "https://www.fisglobal.com/-/media/fisglobal/images/logo/fis-logo-green.svg" },
              { name: "Agilent", logo: "https://www.agilent.com/cs/library/logos/Agilent-Logo.svg" },
              { name: "Great Learning", logo: "https://www.greatlearning.in/images/gl-logo.svg" },
            ].map((company, i) => (
              <div key={i} className="bg-white/10 rounded-lg p-4 hover:bg-white/20 transition-colors h-16 w-full max-w-[140px] flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={company.logo} 
                  alt={company.name} 
                  className="h-8 max-w-[120px] object-contain filter brightness-0 invert opacity-80 hover:opacity-100 transition-opacity"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    if (target.parentElement) {
                      const span = document.createElement('span');
                      span.className = 'text-white/80 text-xs font-medium text-center';
                      span.textContent = company.name;
                      target.parentElement.appendChild(span);
                    }
                  }}
                />
              </div>
            ))}
            <div className="bg-primary/20 rounded-lg p-4 h-16 w-full max-w-[140px] flex items-center justify-center">
              <span className="text-primary font-bold text-lg">20+</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AFMBenefits;
