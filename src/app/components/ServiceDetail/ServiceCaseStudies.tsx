"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";

const caseStudies = [
  {
    title: "Healthcare SaaS Platform",
    category: "Healthcare",
    description: "Modernized onboarding workflows with AI-driven automation, reducing friction and improving operational efficiency.",
    stats: [
      { label: "Efficiency improvement", value: "35%" },
      { label: "Onboarding time reduction", value: "40%" },
    ],
    image: "/images/ServiceDetail/HealthAppImage.png",
    href: "/resources/case-studies",
  },
  {
    title: "EdTech Learning Platform",
    category: "Education",
    description: "Built comprehensive learning management system with real-time collaboration and progress tracking features.",
    stats: [
      { label: "User engagement increase", value: "60%" },
      { label: "Course completion rate", value: "85%" },
    ],
    image: "/images/ServiceDetail/EdTechAppImage.png",
    href: "/resources/case-studies",
  },
  {
    title: "Banking Digital Transformation",
    category: "Fintech",
    description: "Executed comprehensive cloud infrastructure overhaul to eliminate over-provisioning and inefficient resource allocation.",
    stats: [
      { label: "Cloud cost reduction", value: "60%" },
      { label: "Annual savings", value: "$57K+" },
    ],
    image: "/images/ServiceDetail/BankingandFinanceImage.png",
    href: "/resources/case-studies",
  },
];

const ServiceCaseStudies = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  // Letter animation variants
  const letterContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.03,
        delayChildren: 0.1,
      },
    },
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 50, rotateX: -90 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.5,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  const headingText = "Case Studies";

  return (
    <section ref={ref} className="bg-grey py-16 lg:py-24">
      <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
        {/* Section Header - GeekyAnts Style */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12 lg:mb-16">
          <div>
            {/* Small Label */}
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5 }}
              className="inline-block text-sm font-medium text-gray-500 mb-4"
            >
              Our Work
            </motion.span>

            {/* Animated Heading */}
            <motion.h2
              variants={letterContainerVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-gray-900 tracking-[-0.02em] leading-[1.1] overflow-hidden"
            >
              {headingText.split("").map((char, index) => (
                <motion.span
                  key={index}
                  variants={letterVariants}
                  className="inline-block"
                  style={{ display: char === " " ? "inline" : "inline-block" }}
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Link
              href="/resources/case-studies"
              className="group inline-flex items-center text-sm font-medium text-gray-900 hover:text-primary transition-colors"
            >
              View all
              <svg
                className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>
        </div>

        {/* Case Studies Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {caseStudies.map((study, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Link
                href={study.href}
                className="group block bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-500 h-full"
              >
                {/* Image */}
                <div className="relative h-48 lg:h-52 overflow-hidden bg-gray-100">
                  <Image
                    src={study.image}
                    alt={study.title}
                    fill
                    className="object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="inline-block px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-gray-700">
                      {study.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                    {study.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                    {study.description}
                  </p>

                  {/* Stats */}
                  <div className="flex flex-wrap gap-4 pt-4 border-t border-gray-100">
                    {study.stats.map((stat, statIndex) => (
                      <div key={statIndex}>
                        <span className="block text-lg font-bold text-primary">
                          {stat.value}
                        </span>
                        <span className="text-xs text-gray-500">{stat.label}</span>
                      </div>
                    ))}
                  </div>

                  {/* Read More */}
                  <div className="mt-4 flex items-center text-sm font-medium text-gray-900 group-hover:text-primary transition-colors">
                    Read case study
                    <svg
                      className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7V17" />
                    </svg>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServiceCaseStudies;
