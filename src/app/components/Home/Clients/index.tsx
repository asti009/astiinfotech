"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import SectionLabel from "@/app/components/Common/SectionLabel";

const partners = [
  {
    name: "TCS",
    logo: "/images/partner/tcs.webp",
    partnerType: "TECHNOLOGY PARTNER",
  },
  {
    name: "HDFC Life",
    logo: "/images/partner/hdfc-life.webp",
    partnerType: "ENTERPRISE CLIENT",
  },
  {
    name: "GlobalLogic",
    logo: "/images/partner/global-logic.webp",
    partnerType: "CONSULTING PARTNER",
  },
  {
    name: "Byjus",
    logo: "/images/partner/byjus.webp",
    partnerType: "EDTECH PARTNER",
  },
  {
    name: "Titan",
    logo: "/images/partner/titan.webp",
    partnerType: "RETAIL PARTNER",
  },
];

const Clients = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { 
        duration: 0.5, 
        ease: [0.4, 0, 0.2, 1] 
      },
    },
  };

  return (
    <section className="bg-black py-20 lg:py-28 overflow-hidden">
      <div ref={ref} className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <SectionLabel number="08" label="Partners" variant="dark" />
          <h2 className="font-semibold md:text-5xl sm:text-4xl text-3xl text-white leading-tight">
            Partnered With the Platforms That Power Modern Enterprise.
          </h2>
        </motion.div>

        {/* Partner Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6"
        >
          {partners.map((partner, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                y: -8, 
                transition: { duration: 0.3 } 
              }}
              className="group relative"
            >
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 lg:p-8 h-full flex flex-col items-center justify-center text-center transition-all duration-300 hover:bg-white/10 hover:border-white/20">
                {/* Logo */}
                <div className="mb-4 h-12 flex items-center justify-center">
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    width={100}
                    height={40}
                    className="h-8 lg:h-10 w-auto object-contain brightness-0 invert opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                  />
                </div>

                {/* Partner Name */}
                <h3 className="text-white font-semibold text-sm lg:text-base mb-2">
                  {partner.name}
                </h3>

                {/* Partner Type Badge */}
                <span className="text-[10px] lg:text-xs font-medium text-white/50 uppercase tracking-wider leading-tight">
                  {partner.partnerType}
                </span>
              </div>

              {/* Glow Effect on Hover */}
              <div className="absolute inset-0 rounded-2xl bg-primary/20 blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500 -z-10" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Clients;
