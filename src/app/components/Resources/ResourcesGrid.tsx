"use client";
import React from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

interface Resource {
  id: string;
  title: string;
  description: string;
  icon: string;
  href: string;
  color: string;
  count?: string;
}

const resources: Resource[] = [
  {
    id: "blogs",
    title: "Blog",
    description: "Stay updated with the latest insights, trends, and best practices in technology and business automation.",
    icon: "mdi:post",
    href: "/blogs",
    color: "from-blue-500 to-blue-600",
    count: "50+ Articles",
  },
  {
    id: "case-studies",
    title: "Case Studies",
    description: "Explore real-world success stories of how our solutions have transformed businesses across industries.",
    icon: "mdi:briefcase-check",
    href: "/resources/case-studies",
    color: "from-green-500 to-green-600",
    count: "20+ Stories",
  },
  {
    id: "documentation",
    title: "Documentation",
    description: "Comprehensive technical documentation, API references, and integration guides for our products.",
    icon: "mdi:book-open-page-variant",
    href: "/documentation",
    color: "from-purple-500 to-purple-600",
    count: "Full Guides",
  },
  {
    id: "faqs",
    title: "FAQs",
    description: "Find quick answers to commonly asked questions about our solutions, pricing, and support.",
    icon: "mdi:frequently-asked-questions",
    href: "/resources/faqs",
    color: "from-orange-500 to-orange-600",
    count: "100+ FAQs",
  },
];

const ResourcesGrid: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-white dark:bg-darkmode">
      <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-white mb-4">
            Explore Our Resources
          </h2>
          <p className="text-lg text-black/60 dark:text-white/60 max-w-2xl mx-auto">
            Access valuable content to help you understand our solutions and make informed decisions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {resources.map((resource, index) => (
            <motion.div
              key={resource.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Link href={resource.href}>
                <div className="group bg-grey dark:bg-darklight rounded-xl p-8 h-full hover:shadow-xl transition-all duration-300 border border-transparent hover:border-primary/20">
                  <div className="flex items-start gap-5">
                    <div className={`w-16 h-16 flex-shrink-0 rounded-xl bg-gradient-to-r ${resource.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <Icon icon={resource.icon} className="text-white text-3xl" />
                    </div>
                    <div className="flex-grow">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-bold text-black dark:text-white">
                          {resource.title}
                        </h3>
                        {resource.count && (
                          <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                            {resource.count}
                          </span>
                        )}
                      </div>
                      <p className="text-black/60 dark:text-white/60 text-sm leading-relaxed mb-4">
                        {resource.description}
                      </p>
                      <div className="flex items-center text-primary font-medium text-sm group-hover:gap-2 transition-all duration-300">
                        <span>Explore</span>
                        <Icon icon="mdi:arrow-right" className="ml-1 group-hover:translate-x-1 transition-transform duration-300" />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-primary to-orange-600 rounded-2xl p-8 md:p-12 text-center"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
            Stay Updated
          </h3>
          <p className="text-white/80 mb-6 max-w-xl mx-auto">
            Subscribe to our newsletter for the latest updates, insights, and product announcements.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-grow px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:border-white"
            />
            <button className="px-6 py-3 bg-white text-primary rounded-lg font-medium hover:bg-gray-100 transition-colors duration-300">
              Subscribe
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ResourcesGrid;
