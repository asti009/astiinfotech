"use client";
import Image from "next/image";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

// Partner logos - Updated with new logos
const partnerLogos = [
  { name: "Agilent", logo: "/images/partner/agilent.png" },
  { name: "Alibaba", logo: "/images/partner/ali-baba.webp" },
  { name: "Arham", logo: "/images/partner/arham (2).png" },
  { name: "Asian", logo: "/images/partner/asian (2).png" },
  { name: "Avalara", logo: "/images/partner/avalara.png" },
  { name: "Big", logo: "/images/partner/big.png" },
  { name: "Boston", logo: "/images/partner/boston.png" },
  { name: "Broadridge", logo: "/images/partner/broadridge.png" },
  { name: "Erah", logo: "/images/partner/erah.png" },
  { name: "FIS", logo: "/images/partner/fis.png" },
  { name: "Great Learning", logo: "/images/partner/greateLearning.png" },
  { name: "Indofast", logo: "/images/partner/indofast (2).png" },
  { name: "Innovwia", logo: "/images/partner/innovwia.png" },
  { name: "Inshorts", logo: "/images/partner/inshorts.png" },
  { name: "Integreon", logo: "/images/partner/integreon.png" },
  { name: "Kemi", logo: "/images/partner/kemi.png" },
  { name: "Khandelwal", logo: "/images/partner/khandelwal (2).png" },
  { name: "Razorpay", logo: "/images/partner/razorpay (2).png" },
  { name: "Sapiens", logo: "/images/partner/sapiens.png" },
  { name: "Stellantis", logo: "/images/partner/stellantis.png" },
  { name: "Teleperformance", logo: "/images/partner/teleperformence.webp" },
  { name: "Topgun", logo: "/images/partner/topgun (2).png" },
  { name: "VW", logo: "/images/partner/vw.png" },
  { name: "YouGo", logo: "/images/partner/youGo.png" },
  { name: "Zee", logo: "/images/partner/zee.png" },
];

const Partners = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  // Duplicate for seamless loop
  const marqueeLogos = [...partnerLogos, ...partnerLogos];

  return (
    <section ref={ref} className="bg-grey py-6 overflow-hidden border-y border-black/5 pb-8">
      <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4 mb-4">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center text-black/70 text-md lg:text-lg font-medium"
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
                className="flex-shrink-0 mx-10 lg:mx-14 flex items-center justify-center py-3"
              >
                <Image
                  src={item.logo}
                  alt={item.name}
                  width={180}
                  height={70}
                  className="h-12 lg:h-16 w-auto object-contain opacity-80 hover:opacity-100 transition-all duration-300"
                />
              </div>
            ))}
          </div>
          <div className="flex animate-marquee items-center" aria-hidden="true">
            {marqueeLogos.map((item, index) => (
              <div
                key={`duplicate-${index}`}
                className="flex-shrink-0 mx-10 lg:mx-14 flex items-center justify-center py-3"
              >
                <Image
                  src={item.logo}
                  alt={item.name}
                  width={180}
                  height={70}
                  className="h-12 lg:h-16 w-auto object-contain opacity-80 hover:opacity-100 transition-all duration-300"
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
          animation: marquee 60s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default Partners;
