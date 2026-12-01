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
  challenges: Challenge[];
  solutions: Solution[];
  stats: { label: string; value: string }[];
}

const IndustryDetail: React.FC<IndustryDetailProps> = ({
  title,
  description,
  longDescription,
  icon,
  challenges,
  solutions,
  stats,
}) => {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-36 lg:pt-44 pb-16 bg-grey">
        <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
                Industry Solutions
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-black mb-6">
                {title}
              </h1>
              <p className="text-lg text-black/70 mb-8 leading-relaxed">
                {description}
              </p>
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-sm select-none transition-all duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 border border-black bg-black text-white hover:bg-white hover:text-black font-medium h-12 pl-5 pr-2 text-sm"
              >
                Get Started
                <span className="bg-white group-hover:bg-black rounded-sm p-1.5 flex items-center justify-center transition-colors duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#df0a0a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </span>
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="hidden lg:flex justify-center"
            >
              <div className="relative">
                <div className="w-80 h-80 rounded-full bg-primary/10 absolute -top-10 -right-10"></div>
                <div className="w-72 h-72 rounded-3xl bg-white shadow-2xl flex items-center justify-center relative z-10">
                  <Icon icon={icon} className="text-primary text-9xl" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-primary">
        <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">
                  {stat.value}
                </h3>
                <p className="text-white/80 text-sm font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
          <div className="max-w-3xl mx-auto text-center">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-primary font-semibold text-sm uppercase tracking-wider"
            >
              Overview
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-black mt-3 mb-6"
            >
              Transforming {title}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-lg text-black/70 leading-relaxed"
            >
              {longDescription}
            </motion.p>
          </div>
        </div>
      </section>

      {/* Challenges Section */}
      <section className="py-20 bg-grey">
        <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-primary font-semibold text-sm uppercase tracking-wider"
            >
              Challenges
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-black mt-3 mb-4"
            >
              Industry Challenges We Address
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-lg text-black/60 max-w-2xl mx-auto"
            >
              Common pain points in {title.toLowerCase()} that our solutions help overcome
            </motion.p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {challenges.map((challenge, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 border border-gray-100"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <Icon icon={challenge.icon} className="text-primary text-2xl" />
                </div>
                <h3 className="text-lg font-bold text-black mb-3">
                  {challenge.title}
                </h3>
                <p className="text-black/60 text-sm leading-relaxed">
                  {challenge.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-primary font-semibold text-sm uppercase tracking-wider"
            >
              Our Solutions
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-black mt-3 mb-4"
            >
              Solutions for {title}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-lg text-black/60 max-w-2xl mx-auto"
            >
              Purpose-built products to address your specific needs
            </motion.p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {solutions.map((solution, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Link href={solution.href}>
                  <div className="group flex gap-6 bg-grey rounded-2xl p-8 border border-transparent hover:border-primary/30 hover:shadow-lg transition-all duration-300">
                    <div className="w-16 h-16 flex-shrink-0 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                      <Icon icon={solution.icon} className="text-primary text-3xl group-hover:text-white transition-colors duration-300" />
                    </div>
                    <div className="flex-grow">
                      <h3 className="text-xl font-bold text-black mb-2 group-hover:text-primary transition-colors">
                        {solution.name}
                      </h3>
                      <p className="text-black/60 text-sm mb-4 leading-relaxed">
                        {solution.description}
                      </p>
                      <span className="text-primary text-sm font-semibold flex items-center gap-2">
                        Learn More
                        <Icon icon="mdi:arrow-right" className="group-hover:translate-x-2 transition-transform duration-300" />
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
      <section className="py-20 bg-primary">
        <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-white mb-4"
          >
            Ready to Transform Your {title} Business?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-white/80 text-lg mb-10 max-w-2xl mx-auto"
          >
            Connect with our industry experts to discover how our solutions can help you overcome challenges and drive growth.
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
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm select-none transition-colors duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-white bg-white text-primary hover:bg-transparent hover:text-white font-medium h-12 px-6 text-base"
            >
              Schedule a Demo
              <Icon icon="mdi:arrow-right" />
            </Link>
            <Link
              href="/solutions"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm select-none transition-colors duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-white bg-transparent text-white hover:bg-white hover:text-primary font-medium h-12 px-6 text-base"
            >
              View All Solutions
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default IndustryDetail;
