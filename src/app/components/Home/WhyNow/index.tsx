"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import SectionLabel from "@/app/components/Common/SectionLabel";

const stats = [
  { value: "20+", label: "Years of Experience" },
  { value: "1000+", label: "Products Delivered" },
  { value: "600+", label: "Projects Completed" },
  { value: "350+", label: "Expert Engineers" },
];

const WhyNow = () => {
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
    <section className="bg-black py-20 lg:py-28">
      <div ref={ref} className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <SectionLabel number="01" label="Why Now" variant="dark" />
          <h2 className="font-semibold md:text-5xl sm:text-4xl text-3xl text-white max-w-3xl leading-tight">
            Transforming businesses with cutting-edge technology and decades of expertise
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="text-center lg:text-left"
            >
              <h3 className="text-5xl lg:text-6xl font-bold text-white mb-2">
                {stat.value}
              </h3>
              <p className="text-white/60 text-lg">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyNow;
