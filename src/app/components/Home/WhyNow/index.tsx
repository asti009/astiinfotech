"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "16+", label: "Cities" },
  { value: "40k+", label: "Users" },
  { value: "65+", label: "Clients" },
  { value: "5,000+", label: "Trips Per Day" },
  { value: "1,000+", label: "Vehicles" },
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
    <section className="bg-white py-16 lg:py-24">
      <div ref={ref} className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-10 lg:mb-16"
        >
          <h2 className="font-semibold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-black max-w-3xl leading-tight">
            Powering success every day
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-10"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="text-center sm:text-left"
            >
              <h3 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-black mb-1 lg:mb-2">
                {stat.value}
              </h3>
              <p className="text-black/60 text-sm sm:text-base lg:text-lg">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Decorative border */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-12 lg:mt-16 h-px bg-black/10 origin-left"
        />
      </div>
    </section>
  );
};

export default WhyNow;
