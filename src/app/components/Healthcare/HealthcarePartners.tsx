"use client";

import Image from "next/image";

const partners = [
  {
    name: "OpenAI",
    badge: "OpenAI Partner",
    description: "Models and APIs for evaluated AI-assisted workflows.",
    logo: "/images/partner/partner-1.webp",
  },
  {
    name: "AWS",
    badge: "Consulting Partner",
    description: "Cloud infrastructure, deployment, monitoring, and scaling.",
    logo: "/images/partner/partner-2.webp",
  },
  {
    name: "Microsoft",
    badge: "Technology Partner",
    description: "Azure cloud services and enterprise integration solutions.",
    logo: "/images/info/microsoft.svg",
  },
  {
    name: "Google Cloud",
    badge: "Cloud Partner",
    description: "Healthcare data analytics and machine learning capabilities.",
    logo: "/images/info/google.svg",
  },
];

const HealthcarePartners = () => {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 max-w-3xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-2 h-2 rounded-full bg-primary" />
            <span className="text-sm font-medium text-gray-500 tracking-wider uppercase">
              Partners
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Trusted Technology Partners for Healthcare Engineering
          </h2>
          <p className="text-lg text-gray-600">
            We work with leading technology partners to build healthcare platforms that support connected care, protect sensitive data, and scale with the needs of patients, providers, and care teams.
          </p>
        </div>

        {/* Partners Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="group bg-gray-50 rounded-2xl p-6 hover:bg-white hover:shadow-xl border border-transparent hover:border-gray-100 transition-all duration-300"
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

export default HealthcarePartners;
