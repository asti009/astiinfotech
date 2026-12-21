"use client";

import React, { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";

const faqs = [
  {
    question: "What is ASTI AI and how does it work?",
    answer: "ASTI AI is our enterprise artificial intelligence platform that combines machine learning, natural language processing, and predictive analytics to automate business processes and deliver intelligent insights. It connects to your existing systems, learns from your data, and continuously improves to provide more accurate predictions and recommendations.",
  },
  {
    question: "How long does it take to implement ASTI AI?",
    answer: "Implementation typically takes 4-8 weeks depending on your use case complexity and integration requirements. We follow a proven methodology: discovery, data preparation, model training, testing, and deployment. Our team provides dedicated support throughout the process.",
  },
  {
    question: "Is my data secure with ASTI AI?",
    answer: "Absolutely. Security is our top priority. ASTI AI is SOC 2 Type II certified, GDPR compliant, and ISO 27001 certified. Your data is encrypted at rest and in transit, and we never share or use your data for training models for other customers.",
  },
  {
    question: "Can ASTI AI integrate with our existing systems?",
    answer: "Yes, ASTI AI is designed for enterprise integration. We offer pre-built connectors for popular systems like SAP, Oracle, Salesforce, Workday, and Microsoft 365. For custom systems, our RESTful APIs enable seamless integration with any platform.",
  },
  {
    question: "What kind of ROI can we expect?",
    answer: "Our customers typically see 30-50% reduction in operational costs, 10x faster insights, and 85% time savings on automated processes. We provide a detailed ROI analysis during the discovery phase based on your specific use cases.",
  },
  {
    question: "Do we need a data science team to use ASTI AI?",
    answer: "No, ASTI AI is designed for business users. Our intuitive interface and pre-built models mean you don't need data science expertise. For custom model development, our team provides full support, or you can use our no-code model builder.",
  },
  {
    question: "What support do you provide?",
    answer: "We offer 24/7 technical support via phone, email, and chat. Enterprise customers get a dedicated customer success manager, quarterly business reviews, and priority access to new features. We also provide comprehensive training for your team.",
  },
  {
    question: "Can we start with a pilot project?",
    answer: "Yes, we recommend starting with a focused pilot project to demonstrate value quickly. Many customers begin with a single use case, see results within weeks, and then expand to other areas of their business.",
  },
];

const AstiAIFAQ = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section ref={ref} className="py-20 lg:py-28 bg-gray-50 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left - Header */}
          <motion.div 
            className="lg:col-span-4"
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="lg:sticky lg:top-32">
              <span className="inline-flex items-center rounded-full gap-2 bg-primary/5 border border-primary/10 px-4 py-1.5 mb-4">
                <Icon icon="mdi:frequently-asked-questions" className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary">FAQ</span>
              </span>
              
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Frequently Asked
                <span className="block text-primary">Questions</span>
              </h2>
              
              <p className="text-gray-600 mb-8">
                Everything you need to know about ASTI AI. Can't find the answer 
                you're looking for? Reach out to our team.
              </p>

              <a 
                href="/contact" 
                className="group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-sm select-none transition-all duration-300 ease-in-out border border-black bg-black text-white hover:bg-white hover:text-black font-medium h-12 pl-5 pr-2 text-sm"
              >
                <span>Contact Support</span>
                <span className="bg-white group-hover:bg-black rounded-sm p-1.5 flex items-center justify-center transition-colors duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#df0a0a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </span>
              </a>
            </div>
          </motion.div>

          {/* Right - FAQ Accordion */}
          <motion.div 
            className="lg:col-span-8"
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  className={`bg-white rounded-xl border transition-all duration-300 ${
                    openIndex === index 
                      ? "border-primary/20 shadow-lg" 
                      : "border-gray-100 hover:border-gray-200"
                  }`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    className="w-full flex items-center justify-between p-6 text-left"
                  >
                    <span className={`font-semibold pr-4 transition-colors ${
                      openIndex === index ? "text-primary" : "text-gray-900"
                    }`}>
                      {faq.question}
                    </span>
                    <span className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                      openIndex === index 
                        ? "bg-primary text-white rotate-180" 
                        : "bg-gray-100 text-gray-500"
                    }`}>
                      <Icon icon="mdi:chevron-down" className="w-5 h-5" />
                    </span>
                  </button>
                  
                  <AnimatePresence>
                    {openIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AstiAIFAQ;
