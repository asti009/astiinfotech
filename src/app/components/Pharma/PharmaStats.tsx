"use client";
import React from "react";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";

const stats = [
  {
    value: "20-22%",
    label: "Improvement in workforce efficiency and performance",
    icon: "mdi:trending-up",
  },
  {
    value: "16%",
    label: "Time saved through data management automation",
    icon: "mdi:clock-fast",
  },
  {
    value: "70-80%",
    label: "Revenue share attributed to field teams in selected sectors",
    icon: "mdi:currency-inr",
  },
];

const PharmaStats: React.FC = () => {
  return (
    <section className="py-16 lg:py-20 bg-black relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Give Your Pharma Sales Team Better Field Visibility
          </h2>
          <p className="text-white/60 max-w-xl mx-auto">
            Real results from pharmaceutical companies using IMPRINT
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-14 h-14 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon icon={stat.icon} className="w-7 h-7 text-primary" />
              </div>
              <div className="text-4xl sm:text-5xl font-bold text-white mb-2">
                {stat.value}
              </div>
              <p className="text-white/60 text-sm max-w-xs mx-auto">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PharmaStats;
