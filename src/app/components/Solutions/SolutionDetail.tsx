"use client";
import React from "react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import Link from "next/link";

interface Feature {
  title: string;
  description: string;
  icon: string;
}

interface Benefit {
  title: string;
  value: string;
  icon: string;
}

interface SolutionDetailProps {
  title: string;
  shortName: string;
  description: string;
  longDescription: string;
  icon: string;
  features: Feature[];
  benefits: Benefit[];
  useCases?: string[];
}

const SolutionDetail: React.FC<SolutionDetailProps> = ({
  title,
  shortName,
  description,
  longDescription,
  icon,
  features,
  benefits,
  useCases,
}) => {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 lg:pt-40 pb-16 bg-grey dark:bg-darklight">
        <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
                {shortName}
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-black dark:text-white mb-6">
                {title}
              </h1>
              <p className="text-lg text-black/70 dark:text-white/70 mb-8 leading-relaxed">
                {description}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-lg font-semibold hover:bg-orange-600 transition-colors duration-300"
                >
                  Request Demo
                  <Icon icon="mdi:arrow-right" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-transparent border-2 border-black/20 dark:border-white/20 text-black dark:text-white px-8 py-4 rounded-lg font-semibold hover:border-primary hover:text-primary transition-colors duration-300"
                >
                  Contact Sales
                </Link>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="hidden lg:flex justify-center"
            >
              <div className="relative">
                <div className="w-80 h-80 rounded-full bg-primary/10 absolute -top-10 -right-10"></div>
                <div className="w-72 h-72 rounded-3xl bg-white dark:bg-darkmode shadow-2xl flex items-center justify-center relative z-10">
                  <Icon icon={icon} className="text-primary text-9xl" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white dark:bg-darkmode">
        <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">About</span>
              <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-white mt-3 mb-6">
                What is {title}?
              </h2>
              <p className="text-lg text-black/70 dark:text-white/70 leading-relaxed">
                {longDescription}
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-6"
            >
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="bg-grey dark:bg-darklight rounded-2xl p-6 text-center"
                >
                  <div className="w-12 h-12 mx-auto rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <Icon icon={benefit.icon} className="text-primary text-xl" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-primary mb-2">
                    {benefit.value}
                  </h3>
                  <p className="text-black/70 dark:text-white/70 text-sm font-medium">
                    {benefit.title}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-grey dark:bg-darklight">
        <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-primary font-semibold text-sm uppercase tracking-wider"
            >
              Features
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-black dark:text-white mt-3 mb-4"
            >
              Key Features of {title}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-lg text-black/60 dark:text-white/60 max-w-2xl mx-auto"
            >
              Discover what makes {title} the perfect choice for your business
            </motion.p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-darkmode rounded-2xl p-8 border border-gray-100 dark:border-gray-800"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <Icon icon={feature.icon} className="text-primary text-2xl" />
                </div>
                <h3 className="text-lg font-bold text-black dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-black/60 dark:text-white/60 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      {useCases && useCases.length > 0 && (
        <section className="py-20 bg-white dark:bg-darkmode">
          <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                <span className="text-primary font-semibold text-sm uppercase tracking-wider">Use Cases</span>
                <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-white mt-3 mb-6">
                  Where {title} Makes a Difference
                </h2>
                <p className="text-lg text-black/70 dark:text-white/70 leading-relaxed mb-8">
                  Our solution is trusted by organizations across various sectors to streamline operations and drive growth.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all duration-300"
                >
                  Discuss Your Use Case
                  <Icon icon="mdi:arrow-right" />
                </Link>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
                className="grid grid-cols-1 gap-4"
              >
                {useCases.map((useCase, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 bg-grey dark:bg-darklight rounded-xl p-5"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon icon="mdi:check" className="text-primary text-lg" />
                    </div>
                    <span className="text-black/80 dark:text-white/80 font-medium">{useCase}</span>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-white mb-4"
          >
            Ready to Transform Your Business?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-white/80 text-lg mb-10 max-w-2xl mx-auto"
          >
            Get started with {title} today and experience the difference AI-powered solutions can make.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300"
            >
              Schedule a Demo
              <Icon icon="mdi:arrow-right" />
            </Link>
            <Link
              href="/solutions"
              className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/10 transition-colors duration-300"
            >
              View All Solutions
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default SolutionDetail;
