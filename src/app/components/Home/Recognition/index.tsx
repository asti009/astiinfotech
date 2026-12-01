"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Icon } from "@iconify/react";
import SectionLabel from "@/app/components/Common/SectionLabel";

const awards = [
  {
    icon: "tabler:award",
    title: "Top IT Services Provider",
    organization: "Clutch",
    year: "2026",
  },
  {
    icon: "tabler:trophy",
    title: "Best Digital Innovation",
    organization: "Tech Excellence Awards",
    year: "2025",
  },
  {
    icon: "tabler:star",
    title: "Top App Developers",
    organization: "GoodFirms",
    year: "2025",
  },
  {
    icon: "tabler:certificate",
    title: "ISO 27001 Certified",
    organization: "Information Security",
    year: "2024",
  },
  {
    icon: "tabler:medal",
    title: "Best Workplace",
    organization: "Great Place to Work",
    year: "2024",
  },
  {
    icon: "tabler:crown",
    title: "Top Software Company",
    organization: "Manifest",
    year: "2024",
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
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section className="bg-grey py-20 lg:py-28">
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
            Awards and certifications that validate our excellence
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
        >
          {awards.map((award, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group bg-white rounded-lg p-6 text-center hover:shadow-lg transition-all duration-300 border border-transparent hover:border-black/10"
            >
              <div className="w-14 h-14 bg-black/5 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-black transition-colors duration-300">
                <Icon
                  icon={award.icon}
                  width="28"
                  height="28"
                  className="text-primary group-hover:text-white transition-colors duration-300"
                />
              </div>
              <h3 className="text-sm font-semibold text-black mb-1 line-clamp-2">
                {award.title}
              </h3>
              <p className="text-xs text-black/50 mb-1">{award.organization}</p>
              <span className="text-xs font-medium text-primary">{award.year}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Recognition;
