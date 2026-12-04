"use client";

import Link from "next/link";
import { Icon } from "@iconify/react";

interface IndustryCTAProps {
  title: string;
  description: string;
  primaryCTA?: {
    text: string;
    href: string;
  };
  secondaryCTA?: {
    text: string;
    href: string;
  };
}

const IndustryCTA = ({
  title,
  description,
  primaryCTA = { text: "Get Started", href: "/contact" },
  secondaryCTA = { text: "Explore Solutions", href: "/solutions" },
}: IndustryCTAProps) => {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            {title}
          </h2>
          <p className="text-lg text-gray-600 mb-10 leading-relaxed max-w-2xl mx-auto">
            {description}
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href={primaryCTA.href}
              className="group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-sm select-none transition-all duration-300 ease-in-out border border-black bg-black text-white hover:bg-white hover:text-black font-medium h-12 pl-5 pr-2 text-sm"
            >
              <span>{primaryCTA.text}</span>
              <span className="bg-white group-hover:bg-black rounded-sm p-1.5 flex items-center justify-center transition-colors duration-300">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#df0a0a"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </span>
            </Link>
            <Link
              href={secondaryCTA.href}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-gray-300 bg-white text-gray-900 hover:border-gray-900 font-medium h-12 px-6 text-sm transition-colors"
            >
              <Icon icon="mdi:arrow-right" className="w-5 h-5" />
              <span>{secondaryCTA.text}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustryCTA;
