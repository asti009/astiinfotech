"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import SectionLabel from "@/app/components/Common/SectionLabel";

const certifications = [
  {
    image: "/images/Certifications/iso27001.webp",
    title: "ISO 27001",
    description: "Information Security Management",
  },
  {
    image: "/images/Certifications/soc2.webp",
    title: "SOC 2",
    description: "Security & Compliance",
  },
  {
    image: "/images/Certifications/gdpr.webp",
    title: "GDPR",
    description: "Data Protection Compliant",
  },
  {
    image: "/images/Certifications/crest.webp",
    title: "CREST",
    description: "Security Testing Certified",
  },
];

const Recognition = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section className="bg-grey py-20 ">
      <div ref={ref} className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex justify-center">
            <SectionLabel number="07" label="Recognition" />
          </div>
          <h2 className="font-semibold md:text-5xl sm:text-4xl text-3xl text-black max-w-2xl mx-auto leading-tight">
            Certifications that validate our commitment to excellence
          </h2>
          <p className="text-black/60 text-lg max-w-2xl mx-auto mt-4">
            Industry-recognized certifications ensuring the highest standards of security, quality, and compliance.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8"
        >
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group bg-white rounded-md p-6 lg:p-8 text-center hover:shadow-xl transition-all duration-300 border border-transparent hover:border-primary/20"
            >
              {/* Certificate Image */}
              <div className="relative w-24 h-24 lg:w-32 lg:h-32 mx-auto mb-5 flex items-center justify-center">
                <Image
                  src={cert.image}
                  alt={cert.title}
                  width={128}
                  height={128}
                  className="object-contain w-full h-full group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              
              {/* Title */}
              <h3 className="text-lg font-bold text-black mb-1">
                {cert.title}
              </h3>
              
              {/* Description */}
              <p className="text-sm text-black/60">
                {cert.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust Badge Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 pt-8 border-t border-black/10"
        >
          <div className="flex flex-wrap items-center justify-center gap-8 text-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <span className="text-sm font-medium text-black/70">Enterprise-grade Security</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <span className="text-sm font-medium text-black/70">Data Privacy Compliant</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              </div>
              <span className="text-sm font-medium text-black/70">Regular Audits & Reviews</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Recognition;
