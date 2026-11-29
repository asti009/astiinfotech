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
  color: string;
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
  color,
  features,
  benefits,
  useCases,
}) => {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-24 lg:pt-32 pb-16 bg-grey dark:bg-darklight">
        <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${color} flex items-center justify-center mb-6`}>
                <Icon icon={icon} className="text-white text-3xl" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-black dark:text-white mb-2">
                {title}
              </h1>
              <p className="text-xl text-primary font-medium mb-4">{shortName}</p>
              <p className="text-lg text-black/70 dark:text-white/70 mb-6">
                {description}
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-orange-600 transition-colors duration-300"
              >
                Request Demo
                <Icon icon="mdi:arrow-right" />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="hidden lg:flex justify-center"
            >
              <div className={`w-80 h-80 rounded-full bg-gradient-to-br ${color} opacity-20 blur-3xl absolute`}></div>
              <div className={`w-64 h-64 rounded-2xl bg-gradient-to-r ${color} flex items-center justify-center relative`}>
                <Icon icon={icon} className="text-white text-8xl" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-white dark:bg-darkmode">
        <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-white mb-6">
              About {title}
            </h2>
            <p className="text-lg text-black/70 dark:text-white/70 leading-relaxed">
              {longDescription}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-grey dark:bg-darklight">
        <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-white mb-4">
              Key Features
            </h2>
            <p className="text-lg text-black/60 dark:text-white/60">
              Discover what makes {title} the perfect choice for your business
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-darkmode rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${color} flex items-center justify-center mb-4`}>
                  <Icon icon={feature.icon} className="text-white text-xl" />
                </div>
                <h3 className="text-lg font-bold text-black dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-black/60 dark:text-white/60 text-sm">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white dark:bg-darkmode">
        <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-white mb-4">
              Benefits
            </h2>
            <p className="text-lg text-black/60 dark:text-white/60">
              The impact of implementing {title} in your organization
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className={`w-16 h-16 mx-auto rounded-full bg-gradient-to-r ${color} flex items-center justify-center mb-4`}>
                  <Icon icon={benefit.icon} className="text-white text-2xl" />
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {benefit.value}
                </h3>
                <p className="text-black/70 dark:text-white/70 font-medium">
                  {benefit.title}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      {useCases && useCases.length > 0 && (
        <section className="py-16 bg-grey dark:bg-darklight">
          <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-white mb-4">
                Use Cases
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {useCases.map((useCase, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-3 bg-white dark:bg-darkmode rounded-lg p-4"
                >
                  <Icon icon="mdi:check-circle" className="text-primary text-xl flex-shrink-0" />
                  <span className="text-black/80 dark:text-white/80">{useCase}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className={`py-16 bg-gradient-to-r ${color}`}>
        <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Transform Your Business?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Get started with {title} today and experience the difference AI-powered solutions can make.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white text-black px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-300"
            >
              Contact Sales
              <Icon icon="mdi:arrow-right" />
            </Link>
            <Link
              href="/solutions"
              className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-medium hover:bg-white/10 transition-colors duration-300"
            >
              View All Solutions
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default SolutionDetail;
