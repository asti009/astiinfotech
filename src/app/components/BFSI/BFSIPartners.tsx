"use client";

import Image from "next/image";

const partners = [
  {
    name: "AWS",
    badge: "Consulting Partner",
    description: "Cloud infrastructure, deployment, monitoring, and scaling for BFSI platforms.",
    logo: "/images/info/amazon.svg",
  },
  {
    name: "Microsoft",
    badge: "Technology Partner",
    description: "Azure cloud services, enterprise integration, and security solutions.",
    logo: "/images/info/microsoft.svg",
  },
  {
    name: "Google Cloud",
    badge: "Cloud Partner",
    description: "Data analytics, machine learning, and financial services capabilities.",
    logo: "/images/info/google.svg",
  },
  {
    name: "OpenAI",
    badge: "AI Partner",
    description: "Models and APIs for evaluated AI-assisted financial workflows.",
    logo: "/images/partner/partner-1.webp",
  },
];

const BFSIPartners = () => {
  return (
    <section className="bg-gray-50 py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 max-w-3xl">
          <div className="mb-6">
            <span className="m-0 inline-flex items-center gap-2.5 rounded-[2px] border border-gray-200 bg-white px-3 py-1.5 text-[13px] font-medium text-gray-600">
              Partners
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Trusted Technology Partners That Strengthen our BFSI Solutions
          </h2>
          <p className="text-lg text-gray-600">
            We work with leading technology partners to develop secure, scalable, and production-ready solutions for banking, insurance, fintech, and financial services teams.
          </p>
        </div>

        {/* Partners Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-6 hover:shadow-xl border border-gray-100 hover:border-primary/20 transition-all duration-300"
            >
              {/* Logo */}
              <div className="h-16 flex items-center mb-4">
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  width={120}
                  height={48}
                  className="max-h-12 w-auto object-contain"
                />
              </div>

              {/* Badge */}
              <span className="inline-block text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full mb-3">
                {partner.badge}
              </span>

              {/* Name */}
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {partner.name}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-600">
                {partner.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BFSIPartners;
