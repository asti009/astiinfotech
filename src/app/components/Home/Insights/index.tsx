"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import SectionLabel from "@/app/components/Common/SectionLabel";

const insights = [
  {
    category: "AI & Machine Learning",
    title: "How Generative AI is Transforming Product Development",
    excerpt:
      "Explore how leading companies are leveraging generative AI to accelerate innovation cycles and create smarter products.",
    image: "/images/blog/blog_1.webp",
    date: "Nov 15, 2026",
    readTime: "5 min read",
    link: "/blog/generative-ai-product-development",
  },
  {
    category: "Engineering",
    title: "The Future of Cloud-Native Architecture",
    excerpt:
      "A deep dive into emerging patterns and best practices for building resilient, scalable cloud-native applications.",
    image: "/images/blog/blog_2.webp",
    date: "Nov 10, 2026",
    readTime: "7 min read",
    link: "/blog/cloud-native-architecture",
  },
  {
    category: "Digital Transformation",
    title: "Building a Culture of Continuous Innovation",
    excerpt:
      "Learn how successful organizations foster innovation at scale while maintaining operational excellence.",
    image: "/images/blog/blog_3.webp",
    date: "Nov 5, 2026",
    readTime: "6 min read",
    link: "/blog/continuous-innovation-culture",
  },
];

const Insights = () => {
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
    hidden: { opacity: 0, y: 40 },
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
          <SectionLabel number="06" label="Insights" />
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2 className="font-semibold md:text-5xl sm:text-4xl text-3xl text-black max-w-2xl leading-tight">
              Thoughts and perspectives from our team
            </h2>
            <Link
              href="/blog"
              className="group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-sm select-none transition-all duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 border border-black bg-black text-white hover:bg-white hover:text-black font-medium h-10 pl-4 pr-1.5 text-sm w-fit"
            >
              View All Articles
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
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {insights.map((insight, index) => (
            <motion.article
              key={index}
              variants={itemVariants}
              className="group"
            >
              <Link href={insight.link} className="block">
                <div className="relative overflow-hidden rounded-lg mb-5">
                  <Image
                    src={insight.image}
                    alt={insight.title}
                    width={400}
                    height={250}
                    className="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-medium text-primary uppercase tracking-wider">
                      {insight.category}
                    </span>
                    <span className="text-black/30">•</span>
                    <span className="text-xs text-black/50">{insight.readTime}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-black mb-3 group-hover:text-primary transition-colors line-clamp-2">
                    {insight.title}
                  </h3>
                  <p className="text-black/60 text-sm leading-relaxed line-clamp-2 mb-3">
                    {insight.excerpt}
                  </p>
                  <span className="text-xs text-black/40">{insight.date}</span>
                </div>
              </Link>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Insights;
