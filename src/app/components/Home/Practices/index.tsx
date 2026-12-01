"use client";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import Link from "next/link";
import SectionLabel from "@/app/components/Common/SectionLabel";

const practices = [
  {
    number: "01",
    total: "04",
    title: "AI & Intelligent Systems",
    description:
      "From AI strategy to production-grade LLM integration, autonomous agents, and intelligent workflows - we take AI from experiment to enterprise.",
    tags: ["Agentic AI", "ML Model Development", "AI Pods", "Digital Transformation", "AI Strategies", "Artificial Intelligence", "AI Developer"],
    link: "/solutions/ai-intelligent-systems",
  },
  {
    number: "02",
    total: "04",
    title: "AI-Powered Product Engineering",
    description:
      "From idea to prototype to production - we build products at AI speed with the engineering discipline that makes them last.",
    tags: ["Prototype to Production", "AI Native Engineering", "Fractional Engineering Team", "Code Quality", "Engineering Excellence", "Scaling MVP to Market", "Product Studio AI Era"],
    link: "/solutions/product-engineering",
  },
  {
    number: "03",
    total: "04",
    title: "Enterprise System Modernization",
    description:
      "We re-architect legacy systems for AI-readiness, scale, and speed - then stay to manage and evolve them.",
    tags: ["App Modernization", "Data & Integration Modernization", "Process & Delivery Transformation", "Cloud & Infrastructure Modernization", "Performance & Security"],
    link: "/solutions/enterprise-modernization",
  },
  {
    number: "04",
    total: "04",
    title: "Digital Customer Experience",
    description:
      "We bring engineering, design, and strategy on the same page - ensuring your customer experiences build trust, deliver measurable business outcomes, and work at scale.",
    tags: ["Discovery & Experience Strategy", "Product & Digital Experience Design", "Migration Legacy UX to Modern CX", "AI-Powered & Agentic Experience Design", "Design System & CX Consistency", "Ongoing CX & Design Retainers"],
    link: "/solutions/digital-experience",
  },
];

const Practices = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="bg-white py-20 lg:py-28 overflow-hidden">
      <div ref={ref} className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <SectionLabel number="02" label="Practices" />
          <h2 className="font-semibold md:text-5xl sm:text-4xl text-3xl text-black leading-tight mb-4">
            Four Practices. One Engineering Standard.
          </h2>
          <p className="text-black/60 text-lg max-w-3xl">
            Every practice combines strategic consulting with hands-on engineering — because advice without execution is just a slide deck.
          </p>
        </motion.div>

        {/* Practice Cards - Accordion Style */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-0"
        >
          {practices.map((practice, index) => {
            const isActive = activeIndex === index;
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                onMouseEnter={() => setActiveIndex(index)}
                className="border-t border-black/10 first:border-t-0"
              >
                <Link href={practice.link} className="block group">
                  <div className="py-6 lg:py-8">
                    {/* Header Row - Always Visible */}
                    <div className="flex items-start gap-4 lg:gap-8">
                      {/* Number */}
                      <div className="flex-shrink-0 w-16 lg:w-20">
                        <span className={`text-sm font-medium transition-colors duration-300 ${
                          isActive ? "text-primary" : "text-black/40"
                        }`}>
                          {practice.number} / {practice.total}
                        </span>
                      </div>

                      {/* Title & Content */}
                      <div className="flex-1 min-w-0">
                        <h3 className={`text-xl lg:text-2xl font-semibold transition-colors duration-300 ${
                          isActive ? "text-primary" : "text-black group-hover:text-primary"
                        }`}>
                          {practice.title}
                        </h3>

                        {/* Expandable Content */}
                        <AnimatePresence>
                          {isActive && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                              className="overflow-hidden"
                            >
                              <p className="text-black/60 text-base lg:text-lg leading-relaxed mt-4 max-w-2xl">
                                {practice.description}
                              </p>

                              {/* Tags */}
                              <div className="flex flex-wrap gap-2 mt-5">
                                {practice.tags.map((tag, tagIndex) => (
                                  <motion.span
                                    key={tagIndex}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.3, delay: 0.05 * tagIndex }}
                                    className="px-3 py-1.5 text-sm bg-grey text-black/70 rounded-full hover:bg-black hover:text-white transition-colors duration-200"
                                  >
                                    {tag}
                                  </motion.span>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Arrow Icon */}
                      <div className="flex-shrink-0 self-start mt-1">
                        <motion.div
                          animate={{ 
                            rotate: isActive ? 0 : 0,
                            x: isActive ? 0 : -5,
                            opacity: isActive ? 1 : 0.3
                          }}
                          transition={{ duration: 0.3 }}
                          className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300 ${
                            isActive ? "bg-primary" : "bg-black/5"
                          }`}
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke={isActive ? "white" : "currentColor"}
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className={`transition-colors duration-300 ${
                              isActive ? "text-white" : "text-black/40"
                            }`}
                          >
                            <path d="M7 17L17 7M17 7H7M17 7V17" />
                          </svg>
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom Border */}
        <div className="border-t border-black/10" />
      </div>
    </section>
  );
};

export default Practices;
