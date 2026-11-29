"use client";
import React from "react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import Link from "next/link";

interface Challenge {
  title: string;
  description: string;
  icon: string;
}

interface Solution {
  name: string;
  description: string;
  href: string;
  icon: string;
}

interface IndustryDetailProps {
  title: string;
  description: string;
  longDescription: string;
  icon: string;
  color: string;
  challenges: Challenge[];
  solutions: Solution[];
  stats: { label: string; value: string }[];
}

const IndustryDetail: React.FC<IndustryDetailProps> = ({
  title,
  description,
  longDescription,
  icon,
  color,
  challenges,
  solutions,
  stats,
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
              <h1 className="text-4xl md:text-5xl font-bold text-black dark:text-white mb-4">
                {title}
              </h1>
              <p className="text-lg text-black/70 dark:text-white/70 mb-6">
                {description}
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-orange-600 transition-colors duration-300"
              >
                Get Started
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

      {/* Stats Section */}
      <section className={`py-12 bg-gradient-to-r ${color}`}>
        <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-1">
                  {stat.value}
                </h3>
                <p className="text-white/80 text-sm">{stat.label}</p>
              </motion.div>
            ))}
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
              Transforming {title}
            </h2>
            <p className="text-lg text-black/70 dark:text-white/70 leading-relaxed">
              {longDescription}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Challenges Section */}
      <section className="py-16 bg-grey dark:bg-darklight">
        <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-white mb-4">
              Industry Challenges We Address
            </h2>
            <p className="text-lg text-black/60 dark:text-white/60">
              Common pain points in {title.toLowerCase()} that our solutions help overcome
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {challenges.map((challenge, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-darkmode rounded-xl p-6 shadow-sm"
              >
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${color} flex items-center justify-center mb-4`}>
                  <Icon icon={challenge.icon} className="text-white text-xl" />
                </div>
                <h3 className="text-lg font-bold text-black dark:text-white mb-2">
                  {challenge.title}
                </h3>
                <p className="text-black/60 dark:text-white/60 text-sm">
                  {challenge.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-16 bg-white dark:bg-darkmode">
        <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-white mb-4">
              Our Solutions for {title}
            </h2>
            <p className="text-lg text-black/60 dark:text-white/60">
              Purpose-built products to address your specific needs
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {solutions.map((solution, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Link href={solution.href}>
                  <div className="group flex gap-4 bg-grey dark:bg-darklight rounded-xl p-6 hover:shadow-lg transition-all duration-300 border border-transparent hover:border-primary/20">
                    <div className={`w-14 h-14 flex-shrink-0 rounded-lg bg-gradient-to-r ${color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <Icon icon={solution.icon} className="text-white text-2xl" />
                    </div>
                    <div className="flex-grow">
                      <h3 className="text-lg font-bold text-black dark:text-white mb-1 group-hover:text-primary transition-colors">
                        {solution.name}
                      </h3>
                      <p className="text-black/60 dark:text-white/60 text-sm mb-2">
                        {solution.description}
                      </p>
                      <span className="text-primary text-sm font-medium flex items-center gap-1">
                        Learn More
                        <Icon icon="mdi:arrow-right" className="group-hover:translate-x-1 transition-transform duration-300" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={`py-16 bg-gradient-to-r ${color}`}>
        <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Transform Your {title} Business?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Connect with our industry experts to discover how our solutions can help you overcome challenges and drive growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white text-black px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-300"
            >
              Schedule a Demo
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

export default IndustryDetail;
