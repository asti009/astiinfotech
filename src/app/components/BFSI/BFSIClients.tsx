"use client";

import Image from "next/image";

const clients = [
  { name: "HDFC Life", logo: "/images/partner/hdfc-life.webp" },
  { name: "TCS", logo: "/images/partner/tcs.webp" },
  { name: "Alibaba", logo: "/images/partner/ali-baba.webp" },
  { name: "Partner 1", logo: "/images/partner/partner-1.webp" },
  { name: "Partner 2", logo: "/images/partner/partner-2.webp" },
  { name: "BYJU'S", logo: "/images/partner/byjus.webp" },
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
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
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
      </div>
    </section>
  );
};

export default BFSIClients;
