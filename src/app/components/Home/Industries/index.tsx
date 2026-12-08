"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import SectionLabel from "@/app/components/Common/SectionLabel";

const industries = [
  {
    icon: "tabler:building-hospital",
    title: "Healthcare",
    description: "Digital health solutions, telemedicine platforms, and patient management systems.",
    link: "/industries/healthcare",
  },
  {
    icon: "tabler:building-bank",
    title: "Banking & Finance",
    description: "Secure fintech apps, payment gateways, and digital banking solutions.",
    link: "/industries/banking-finance",
  },
  {
    icon: "tabler:shopping-cart",
    title: "Retail & E-commerce",
    description: "Omnichannel retail platforms, marketplaces, and inventory management.",
    link: "/industries/retail-ecommerce",
  },
  {
    icon: "tabler:school",
    title: "Education",
    description: "E-learning platforms, LMS systems, and educational technology solutions.",
    link: "/industries/education",
  },
  {
    icon: "tabler:truck-delivery",
    title: "Logistics",
    description: "Supply chain management, fleet tracking, and delivery optimization systems.",
    link: "/industries/logistics",
  },
//  {
//     icon: "tabler:building-factory-2",
//     title: "Manufacturing",
//     description: "Smart factory solutions, production tracking, and industrial automation systems.",
//     link: "/industries/manufacturing",
//   }, 
];

const Industries = () => {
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section className="bg-grey py-20">
      <div ref={ref} className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <SectionLabel number="04" label="Industries" />
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2 className="font-semibold md:text-5xl sm:text-4xl text-3xl text-black max-w-2xl leading-tight">
              Deep domain expertise across diverse sectors
            </h2>
            <Link
              href="/industries"
              className="group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-sm select-none transition-all duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 border border-black bg-black text-white hover:bg-white hover:text-black font-medium h-10 pl-4 pr-1.5 text-sm w-fit"
            >
              All Industries
              <span className="bg-white group-hover:bg-black rounded-sm p-1.5 flex items-center justify-center transition-colors duration-300">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#df0a0a"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </span>
            </Link>
          </div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {industries.map((industry, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Link
                href={industry.link}
                className="group block bg-white rounded-lg p-6 hover:shadow-lg transition-all duration-300 border border-transparent hover:border-black/10 h-full"
              >
                <div className="w-12 h-12 bg-black/5 rounded-lg flex items-center justify-center mb-4 group-hover:bg-black transition-colors duration-300">
                  <Icon
                    icon={industry.icon}
                    width="24"
                    height="24"
                    className="text-black group-hover:text-white transition-colors duration-300"
                  />
                </div>
                <h3 className="text-lg font-semibold text-black mb-2 group-hover:text-primary transition-colors">
                  {industry.title}
                </h3>
                <p className="text-black/60 text-sm leading-relaxed">
                  {industry.description}
                </p>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Industries;
