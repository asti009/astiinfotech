"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
}

interface ServiceFAQProps {
  serviceTitle?: string;
}

const defaultFAQs: FAQItem[] = [
  {
    question: "What is your typical project timeline?",
    answer: "Project timelines vary based on scope and complexity. A typical MVP takes 8-12 weeks, while more complex enterprise solutions may take 4-6 months. We provide detailed timelines during our discovery phase and maintain transparent communication throughout the project.",
  },
  {
    question: "How do you ensure quality in your deliverables?",
    answer: "We follow industry best practices including code reviews, automated testing, CI/CD pipelines, and rigorous QA processes. Our engineering teams work in agile sprints with regular demos and feedback cycles to ensure we're building exactly what you need.",
  },
  {
    question: "Do you provide post-launch support?",
    answer: "Yes, we offer comprehensive post-launch support including bug fixes, performance monitoring, security updates, and feature enhancements. We provide flexible support packages tailored to your needs, from basic maintenance to dedicated support teams.",
  },
  {
    question: "What technologies do you work with?",
    answer: "We're technology-agnostic and choose the best tools for each project. Our expertise spans React, React Native, Next.js, Node.js, Python, AWS, GCP, Azure, and more. We stay current with emerging technologies to deliver modern, scalable solutions.",
  },
  {
    question: "How do you handle project communication?",
    answer: "We believe in transparent, frequent communication. You'll have a dedicated project manager, access to our project management tools, weekly status calls, and a direct line to our engineering team. We use Slack, Jira, and regular video calls to keep everyone aligned.",
  },
];

const ServiceFAQ = ({ serviceTitle }: ServiceFAQProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section ref={ref} className="bg-grey py-16 lg:py-24">
      <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 lg:mb-16"
        >
          <span className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-4 block">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold text-gray-900 tracking-[-0.02em] leading-[1.2]">
            Frequently Asked Questions
          </h2>
        </motion.div>

        {/* FAQ Items */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          {defaultFAQs.map((faq, index) => (
            <div
              key={index}
              className="border-b border-gray-200 last:border-b-0"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full py-6 flex items-center justify-between text-left group"
              >
                <span className="text-base lg:text-lg font-medium text-gray-900 pr-8 group-hover:text-primary transition-colors">
                  {faq.question}
                </span>
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-100 group-hover:bg-primary/10 flex items-center justify-center transition-colors">
                  <motion.svg
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="w-4 h-4 text-gray-600 group-hover:text-primary transition-colors"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </motion.svg>
                </span>
              </button>
              <AnimatePresence initial={false}>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="overflow-hidden"
                  >
                    <p className="pb-6 text-gray-600 leading-relaxed pr-12">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServiceFAQ;
