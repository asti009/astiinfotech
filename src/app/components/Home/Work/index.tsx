"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import SectionLabel from "@/app/components/Common/SectionLabel";

const caseStudies = [
  {
    title: "Healthcare Platform Transformation",
    category: "Healthcare",
    description:
      "Modernized a legacy healthcare system serving 2M+ patients with a cloud-native architecture.",
    image: "/images/productdoc/Portfolio-1.jpg",
    link: "/case-studies/healthcare-platform",
    tags: ["React", "Node.js", "AWS"],
  },
  {
    title: "FinTech Mobile Banking App",
    category: "Banking & Finance",
    description:
      "Built a secure, feature-rich mobile banking application with real-time transactions.",
    image: "/images/productdoc/Portfolio-2.jpg",
    link: "/case-studies/fintech-mobile-app",
    tags: ["React Native", "Python", "Azure"],
  },
  {
    title: "E-commerce Marketplace",
    category: "Retail",
    description:
      "Developed a scalable marketplace platform handling 100K+ daily transactions.",
    image: "/images/productdoc/Portfolio-3.jpg",
    link: "/case-studies/ecommerce-marketplace",
    tags: ["Next.js", "GraphQL", "GCP"],
  },
  {
    title: "AI-Powered Analytics Dashboard",
    category: "Enterprise",
    description:
      "Created an intelligent analytics platform with predictive insights and automation.",
    image: "/images/productdoc/Portfolio-4.jpg",
    link: "/case-studies/ai-analytics",
    tags: ["Python", "TensorFlow", "React"],
  },
];

const Work = () => {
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
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section className="bg-white py-20 lg:py-28">
      <div ref={ref} className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <SectionLabel number="03" label="Our Work" />
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2 className="font-semibold md:text-5xl sm:text-4xl text-3xl text-black max-w-2xl leading-tight">
              Delivering impactful solutions across industries
            </h2>
            <Link
              href="/case-studies"
              className="group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-sm select-none transition-all duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 border border-black bg-black text-white hover:bg-white hover:text-black font-medium h-10 pl-4 pr-1.5 text-sm w-fit"
            >
              View All Work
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
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {caseStudies.map((study, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group cursor-pointer"
            >
              <Link href={study.link} className="block">
                <div className="relative overflow-hidden rounded-lg mb-5">
                  <Image
                    src={study.image}
                    alt={study.title}
                    width={600}
                    height={400}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                </div>
                <div>
                  <span className="text-sm font-medium text-primary uppercase tracking-wider">
                    {study.category}
                  </span>
                  <h3 className="text-xl font-semibold text-black mt-2 mb-3 group-hover:text-primary transition-colors">
                    {study.title}
                  </h3>
                  <p className="text-black/60 mb-4 leading-relaxed">
                    {study.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {study.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-3 py-1 text-xs font-medium bg-black/5 text-black/70 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Work;
