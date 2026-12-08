"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import SectionLabel from "@/app/components/Common/SectionLabel";

const perspectives = [
  {
    number: "01",
    title: "AI is Not the Future, It's the Present",
    description:
      "Organizations that embrace AI today are building insurmountable advantages. The gap between AI-adopters and laggards is widening exponentially.",
    link: "/blogs",
    isExternal: false,
  },
  {
    number: "02",
    title: "Technical Debt is a Business Risk",
    description:
      "Legacy systems aren't just slow—they're security vulnerabilities, talent repellents, and innovation blockers costing millions annually.",
    link: "/blogs",
    isExternal: false,
  },
  {
    number: "03",
    title: "Customer Experience Drives Revenue",
    description:
      "Every interaction is a moment of truth. Companies delivering exceptional digital experiences see 1.5x higher customer lifetime value.",
    link: "/blogs",
    isExternal: false,
  },
  {
    number: "04",
    title: "Speed to Market Wins Markets",
    description:
      "In a world of rapid change, the ability to ship fast, iterate faster, and pivot instantly is the ultimate competitive advantage.",
    link: "/blogs",
    isExternal: false,
  },
];

const PointOfView = () => {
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
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section className="bg-black py-20 lg:py-28">
      <div ref={ref} className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <SectionLabel number="05" label="Point of View" variant="dark" />
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2 className="font-semibold md:text-5xl sm:text-4xl text-3xl text-white max-w-3xl leading-tight">
              Our perspective on building great products
            </h2>
            <a
              href="https://www.linkedin.com/company/asti-infotech-pvt-ltd/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-sm select-none transition-all duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 border border-white/30 bg-transparent text-white hover:bg-white hover:text-black font-medium h-10 pl-4 pr-1.5 text-sm w-fit"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              Follow on LinkedIn
              <span className="bg-white/10 group-hover:bg-black rounded-sm p-1.5 flex items-center justify-center transition-colors duration-300">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </span>
            </a>
          </div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="space-y-0"
        >
          {perspectives.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group border-t border-white/10 first:border-t-0"
            >
              <Link
                href={item.link}
                className="flex flex-col lg:flex-row lg:items-start gap-4 lg:gap-8 py-8 lg:py-10"
              >
                <span className="text-primary font-semibold text-lg lg:w-16 flex-shrink-0">
                  {item.number}
                </span>
                <div className="flex-1">
                  <h3 className="text-xl lg:text-2xl font-semibold text-white mb-3 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-white/60 leading-relaxed max-w-2xl">
                    {item.description}
                  </p>
                </div>
                <div className="lg:flex-shrink-0 self-start lg:self-center">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/20 group-hover:border-primary group-hover:bg-primary transition-all duration-300">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-white group-hover:text-white"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Border */}
        <div className="border-t border-white/10 mt-0" />
      </div>
    </section>
  );
};

export default PointOfView;
