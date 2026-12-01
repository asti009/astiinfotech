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
    link: "/resources/ai-adoption",
  },
  {
    number: "02",
    title: "Technical Debt is a Business Risk",
    description:
      "Legacy systems aren't just slow—they're security vulnerabilities, talent repellents, and innovation blockers costing millions annually.",
    link: "/resources/technical-debt",
  },
  {
    number: "03",
    title: "Customer Experience Drives Revenue",
    description:
      "Every interaction is a moment of truth. Companies delivering exceptional digital experiences see 1.5x higher customer lifetime value.",
    link: "/resources/customer-experience",
  },
  {
    number: "04",
    title: "Speed to Market Wins Markets",
    description:
      "In a world of rapid change, the ability to ship fast, iterate faster, and pivot instantly is the ultimate competitive advantage.",
    link: "/resources/speed-to-market",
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
          <h2 className="font-semibold md:text-5xl sm:text-4xl text-3xl text-white max-w-3xl leading-tight">
            Our perspective on building great products
          </h2>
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
      </div>
    </section>
  );
};

export default PointOfView;
