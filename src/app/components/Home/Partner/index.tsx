"use client";
import Image from "next/image";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

// Partner logos
const partnerLogos = [
  { name: "Alibaba", logo: "/images/partner/ali-baba.webp" },
  { name: "Broadbridge", logo: "/images/partner/broad-bridge (1).webp" },
  { name: "Byjus", logo: "/images/partner/byjus.webp" },
  { name: "Drishti", logo: "/images/partner/drishti.webp" },
  { name: "ENY", logo: "/images/partner/eny.webp" },
  { name: "Ezetap", logo: "/images/partner/ezetap.webp" },
  { name: "GlobalLogic", logo: "/images/partner/global-logic.webp" },
  { name: "HDFC Life", logo: "/images/partner/hdfc-life.webp" },
  { name: "Sapient", logo: "/images/partner/sapient.webp" },
  { name: "TCS", logo: "/images/partner/tcs.webp" },
  { name: "Teleperformance", logo: "/images/partner/teleperformence.webp" },
  { name: "Titan", logo: "/images/partner/titan.webp" },
];

const Partners = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  // Duplicate for seamless loop
  const marqueeLogos = [...partnerLogos, ...partnerLogos, ...partnerLogos];

  return (
    <section ref={ref} className="bg-grey py-4 overflow-hidden border-y border-black/5 pb-6">
      <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4 mb-2">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center text-black/70 text-md lg:text-base"
        >
          Trusted by industry leaders worldwide
        </motion.p>
      </div>

      {/* Marquee Container */}
      <div className="relative">
        {/* Gradient Overlays for fade effect */}
        <div className="absolute left-0 top-0 bottom-0 w-20 lg:w-40 bg-gradient-to-r from-grey to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 lg:w-40 bg-gradient-to-l from-grey to-transparent z-10 pointer-events-none" />

        {/* Marquee Track */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex"
        >
          <div className="flex animate-marquee items-center">
            {marqueeLogos.map((item, index) => (
              <div
                key={index}
                className="flex-shrink-0 mx-8 lg:mx-12 flex items-center justify-center py-2"
              >
                <Image
                  src={item.logo}
                  alt={item.name}
                  width={160}
                  height={60}
                  className="h-10 lg:h-14 w-auto object-contain grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                />
              </div>
            ))}
          </div>
          <div className="flex animate-marquee items-center" aria-hidden="true">
            {marqueeLogos.map((item, index) => (
              <div
                key={`duplicate-${index}`}
                className="flex-shrink-0 mx-8 lg:mx-12 flex items-center justify-center py-2"
              >
                <Image
                  src={item.logo}
                  alt={item.name}
                  width={160}
                  height={60}
                  className="h-10 lg:h-14 w-auto object-contain grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                />
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Add CSS for marquee animation */}
      <style jsx global>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-100%);
          }
        }
        .animate-marquee {
          animation: marquee 50s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default Partners;
