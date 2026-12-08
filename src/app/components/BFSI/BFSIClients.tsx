"use client";

import Image from "next/image";
import { Icon } from "@iconify/react";

const clients = [
  { name: "HDFC Life", logo: "/images/partner/hdfc-life.webp" },
  { name: "TCS", logo: "/images/partner/tcs.webp" },
  { name: "Alibaba", logo: "/images/partner/ali-baba.webp" },
  { name: "Partner 1", logo: "/images/partner/partner-1.webp" },
  { name: "Partner 2", logo: "/images/partner/partner-2.webp" },
  { name: "BYJU'S", logo: "/images/partner/byjus.webp" },
];

const testimonials = [
  {
    quote: "Video KYC solution helped us accomplish the entire onboarding process in less than 5 minutes. We saved costs of field operations by 92% and reduced customer drop-offs by 25%.",
    name: "Vikram Joshi",
    company: "Digital Banking Head, SecureBank",
    rating: 5,
  },
  {
    quote: "Their secure fintech applications met all our compliance requirements. End-to-end encryption and 98% reduction in paper records made our audits seamless.",
    name: "Meera Krishnan",
    company: "Compliance Officer, TrustFinance",
    rating: 5,
  },
  {
    quote: "IMPRINT provides 100% transparency on our field operations. Nearly 90% of processes are now automated, significantly improving efficiency.",
    name: "Anil Deshmukh",
    company: "Branch Manager, NationalInsure",
    rating: 5,
  },
];

const BFSIClients = () => {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 max-w-3xl">
          <div className="mb-6">
            <span className="m-0 inline-flex items-center gap-2.5 rounded-[2px] border border-gray-200 bg-gray-50 px-3 py-1.5 text-[13px] font-medium text-gray-600">
              Clients
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Built With BFSI Teams, Trusted by Digital Founders
          </h2>
          <p className="text-lg text-gray-600">
            From neobanking and mortgage fintech to investment advisory platforms, BFSI teams work with Asti Infotech for engineering depth, product ownership, and delivery that feels integrated with their own teams.
          </p>
        </div>

        {/* Client Logos */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 mb-16">
          {clients.map((client, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl p-6 flex items-center justify-center h-24 border border-gray-100 hover:border-primary/20 hover:shadow-md transition-all"
            >
              <Image
                src={client.logo}
                alt={client.name}
                width={120}
                height={40}
                className="max-h-10 w-auto object-contain grayscale hover:grayscale-0 transition-all"
              />
            </div>
          ))}
        </div>

        {/* Testimonials Section */}
        <div className="border-t border-gray-100 pt-12">
          <h3 className="text-xl font-semibold text-gray-900 mb-8">What BFSI Clients Say</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl p-6 border border-gray-100 hover:shadow-md transition-all"
              >
                {/* Rating Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Icon key={i} icon="mdi:star" className="w-4 h-4 text-yellow-500" />
                  ))}
                </div>
                
                {/* Quote */}
                <p className="text-gray-700 text-sm leading-relaxed mb-4">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                
                {/* Source */}
                <div className="text-xs">
                  <p className="font-medium text-gray-900">{testimonial.name}</p>
                  <p className="text-gray-500">{testimonial.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BFSIClients;
