"use client";
import { motion } from "framer-motion";
import Link from "next/link";

interface ServiceHeroProps {
  title: string;
  description: string;
}

const ServiceHero = ({ title, description }: ServiceHeroProps) => {
  return (
    <section className="bg-grey pt-32 lg:pt-40 pb-16 lg:pb-24 overflow-hidden">
      <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 text-sm text-gray-500 mb-8"
        >
          <Link href="/" className="hover:text-primary transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/services" className="hover:text-primary transition-colors">
            Services
          </Link>
          <span>/</span>
          <span className="text-gray-900">{title}</span>
        </motion.div>

        {/* Hero Content */}
        <div className="max-w-4xl">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-gray-900 tracking-[-0.02em] leading-[1.1] mb-6"
          >
            {title}
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-gray-600 leading-relaxed max-w-3xl"
          >
            {description}
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default ServiceHero;
