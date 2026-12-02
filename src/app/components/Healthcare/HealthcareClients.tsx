"use client";

import Image from "next/image";

const clients = [
  { name: "HDFC Life", logo: "/images/partner/hdfc-life.webp" },
  { name: "BYJU'S", logo: "/images/partner/byjus.webp" },
  { name: "TCS", logo: "/images/partner/tcs.webp" },
  { name: "Alibaba", logo: "/images/partner/ali-baba.webp" },
  { name: "Partner 1", logo: "/images/partner/partner-1.webp" },
  { name: "Partner 2", logo: "/images/partner/partner-2.webp" },
];

const HealthcareClients = () => {
  return (
    <section className="bg-gray-50 py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 max-w-3xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-2 h-2 rounded-full bg-primary" />
            <span className="text-sm font-medium text-gray-500 tracking-wider uppercase">
              Clients
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Built With Healthcare Teams and Trusted by Healthtech Leaders
          </h2>
          <p className="text-lg text-gray-600">
            Clients across nutrition coaching, oncology technology, and healthcare information services value engineering quality, communication, and delivery ownership.
          </p>
        </div>

        {/* Client Logos */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {clients.map((client, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 flex items-center justify-center h-24 border border-gray-100 hover:border-primary/20 hover:shadow-md transition-all"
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
      </div>
    </section>
  );
};

export default HealthcareClients;
