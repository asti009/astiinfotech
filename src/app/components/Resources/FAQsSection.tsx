"use client";
import React, { useState } from "react";
import { Icon } from "@iconify/react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

interface FAQ {
  question: string;
  answer: string;
}

interface FAQCategory {
  id: string;
  title: string;
  icon: string;
  faqs: FAQ[];
}

const faqCategories: FAQCategory[] = [
  {
    id: "general",
    title: "General Questions",
    icon: "mdi:help-circle",
    faqs: [
      {
        question: "What is Asti Infotech?",
        answer: "Asti Infotech is a technology company specializing in AI-powered solutions for business automation, field force management, fleet tracking, employee transport, and customer engagement. We help businesses optimize operations, reduce costs, and enhance productivity.",
      },
      {
        question: "Which industries do you serve?",
        answer: "We serve a wide range of industries including Healthcare, Education, Banking & Finance, E-Commerce, Logistics & Transport, and Manufacturing. Our solutions are customizable to meet the unique needs of each industry.",
      },
      {
        question: "Where is Asti Infotech located?",
        answer: "Asti Infotech is headquartered in India with clients across multiple cities and countries. We provide remote implementation and support services globally.",
      },
      {
        question: "How can I get started with your solutions?",
        answer: "You can get started by contacting our sales team through the Contact Us page or by scheduling a demo. Our team will understand your requirements and recommend the best solution for your needs.",
      },
    ],
  },
  {
    id: "solutions",
    title: "Solutions & Products",
    icon: "mdi:cube-outline",
    faqs: [
      {
        question: "What solutions does Asti Infotech offer?",
        answer: "We offer a comprehensive suite of solutions including IMPRINT (Field Force Monitoring), AFM (Employee Transport), TRAKOM (School Security), Video KYC, DialTM (Video Conferencing), mShop (Live Video Shopping), VTMS (Fleet Management), Workspace Management, and AI Assist (Customer Support).",
      },
      {
        question: "Can your solutions be customized?",
        answer: "Yes, all our solutions can be customized to meet your specific business requirements. We offer flexible configurations, custom integrations, and white-label options.",
      },
      {
        question: "Do you provide mobile apps?",
        answer: "Yes, most of our solutions come with mobile apps for both Android and iOS platforms. We also offer web-based dashboards for administration and analytics.",
      },
      {
        question: "Can I integrate your solutions with existing systems?",
        answer: "Absolutely! Our solutions are designed with integration in mind. We provide APIs and support integration with popular ERP systems, CRMs, and other business applications.",
      },
    ],
  },
  {
    id: "pricing",
    title: "Pricing & Plans",
    icon: "mdi:currency-usd",
    faqs: [
      {
        question: "How is pricing structured?",
        answer: "Our pricing is typically based on the number of users, vehicles, or transactions depending on the solution. We offer flexible subscription plans including monthly and annual options. Contact our sales team for a customized quote.",
      },
      {
        question: "Do you offer a free trial?",
        answer: "Yes, we offer free trials and pilot programs for most of our solutions. This allows you to evaluate the product before making a commitment.",
      },
      {
        question: "What payment methods do you accept?",
        answer: "We accept various payment methods including bank transfers, credit cards, and digital payment platforms. For enterprise clients, we also offer flexible payment terms.",
      },
      {
        question: "Are there any setup or implementation fees?",
        answer: "Implementation fees vary based on the complexity of the deployment and customization required. Our sales team will provide a detailed breakdown of all costs upfront.",
      },
    ],
  },
  {
    id: "support",
    title: "Support & Services",
    icon: "mdi:headset",
    faqs: [
      {
        question: "What kind of support do you provide?",
        answer: "We provide comprehensive support including 24/7 technical support, dedicated account managers, training sessions, documentation, and regular product updates.",
      },
      {
        question: "How long does implementation take?",
        answer: "Implementation time varies by solution and complexity. Simple deployments can be completed in 1-2 weeks, while enterprise implementations may take 4-8 weeks including customization and training.",
      },
      {
        question: "Do you provide training?",
        answer: "Yes, we provide comprehensive training for all our solutions. This includes admin training, end-user training, and documentation. We also offer ongoing training sessions for new features.",
      },
      {
        question: "What is your SLA for support?",
        answer: "We offer tiered SLAs based on your subscription plan. Enterprise clients receive priority support with guaranteed response times as low as 1 hour for critical issues.",
      },
    ],
  },
];

const FAQItem: React.FC<{ faq: FAQ; isOpen: boolean; onToggle: () => void }> = ({
  faq,
  isOpen,
  onToggle,
}) => {
  return (
    <div className="border-b border-gray-200 dark:border-gray-700 last:border-b-0">
      <button
        onClick={onToggle}
        className="w-full py-4 flex items-center justify-between text-left focus:outline-none"
      >
        <span className="text-base font-medium text-black dark:text-white pr-4">
          {faq.question}
        </span>
        <Icon
          icon={isOpen ? "mdi:minus" : "mdi:plus"}
          className={`text-xl flex-shrink-0 transition-colors duration-300 ${
            isOpen ? "text-primary" : "text-black/50 dark:text-white/50"
          }`}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-4 text-black/70 dark:text-white/70 text-sm leading-relaxed">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState("general");
  const [openFAQs, setOpenFAQs] = useState<Record<string, boolean>>({});

  const toggleFAQ = (categoryId: string, index: number) => {
    const key = `${categoryId}-${index}`;
    setOpenFAQs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const currentCategory = faqCategories.find((cat) => cat.id === activeCategory);

  return (
    <section className="py-16 md:py-24 bg-white dark:bg-darkmode">
      <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-black/60 dark:text-white/60 max-w-2xl mx-auto">
            Find answers to common questions about our solutions, pricing, and support.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Category Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-grey dark:bg-darklight rounded-xl p-4 sticky top-24">
              <h3 className="text-sm font-semibold text-black/50 dark:text-white/50 mb-4 uppercase tracking-wide">
                Categories
              </h3>
              <nav className="space-y-1">
                {faqCategories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all duration-300 ${
                      activeCategory === category.id
                        ? "bg-primary text-white"
                        : "text-black dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700"
                    }`}
                  >
                    <Icon icon={category.icon} className="text-xl" />
                    <span className="text-sm font-medium">{category.title}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* FAQ Content */}
          <div className="lg:col-span-3">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-grey dark:bg-darklight rounded-xl p-6 md:p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                  <Icon
                    icon={currentCategory?.icon || "mdi:help-circle"}
                    className="text-white text-xl"
                  />
                </div>
                <h3 className="text-xl font-bold text-black dark:text-white">
                  {currentCategory?.title}
                </h3>
              </div>

              <div className="divide-y divide-gray-200 dark:divide-gray-700">
                {currentCategory?.faqs.map((faq, index) => (
                  <FAQItem
                    key={index}
                    faq={faq}
                    isOpen={openFAQs[`${activeCategory}-${index}`] || false}
                    onToggle={() => toggleFAQ(activeCategory, index)}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-primary to-orange-600 rounded-2xl p-8 md:p-12 text-center"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
            Still Have Questions?
          </h3>
          <p className="text-white/80 mb-6 max-w-xl mx-auto">
            Can't find the answer you're looking for? Our team is here to help.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-white text-primary px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-300"
          >
            Contact Support
            <Icon icon="mdi:arrow-right" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQsSection;
