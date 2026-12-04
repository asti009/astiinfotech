"use client";
import { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Icon } from "@iconify/react";

interface Service {
  icon: string;
  title: string;
  slug: string;
  image: string;
  description: string;
  detail: string;
  features: { title: string; description: string }[];
}

// GeekyAnts-style Animated Single Word Component
const AnimatedWord = ({ word, description, className }: { word: string; description: string; className?: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const letterContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.04,
        delayChildren: 0.1,
      },
    },
  };

  const letterVariants = {
    hidden: { 
      opacity: 0, 
      y: 80,
      rotateX: -90,
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <div ref={ref} className={`text-center ${className || ""}`}>
      <motion.h2
        variants={letterContainerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-semibold text-gray-900 tracking-[-0.03em] leading-[1] mb-4 overflow-hidden"
        style={{ perspective: "1000px" }}
      >
        {word.split("").map((char, index) => (
          <motion.span
            key={index}
            variants={letterVariants}
            className="inline-block origin-bottom"
            style={{ 
              display: char === " " ? "inline" : "inline-block",
              transformStyle: "preserve-3d",
            }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="text-base sm:text-lg text-gray-500 max-w-xl mx-auto"
      >
        {description}
      </motion.p>
    </div>
  );
};

// Animated Text Component for smaller headings
const AnimatedHeading = ({ text, className }: { text: string; className?: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const letterContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.03,
        delayChildren: 0.1,
      },
    },
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 50, rotateX: -90 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.5,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  return (
    <motion.h2
      ref={ref}
      variants={letterContainerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className={className}
    >
      {text.split("").map((char, index) => (
        <motion.span
          key={index}
          variants={letterVariants}
          className="inline-block"
          style={{ display: char === " " ? "inline" : "inline-block" }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.h2>
  );
};

// FAQ Component
const FAQItem = ({ question, answer, isOpen, onClick }: { question: string; answer: string; isOpen: boolean; onClick: () => void }) => {
  return (
    <div className="border-b border-gray-200 last:border-b-0">
      <button
        onClick={onClick}
        className="w-full py-6 flex items-center justify-between text-left group"
      >
        <span className="text-base lg:text-lg font-medium text-gray-900 pr-8 group-hover:text-primary transition-colors">
          {question}
        </span>
        <span className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-100 group-hover:bg-primary/10 flex items-center justify-center transition-colors">
          <motion.svg
            animate={{ rotate: isOpen ? 180 : 0 }}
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
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-gray-600 leading-relaxed pr-12">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ServicesPage = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);

  const servicesRef = useRef(null);
  const caseStudiesRef = useRef(null);
  const teamRef = useRef(null);
  const faqRef = useRef(null);

  const servicesInView = useInView(servicesRef, { once: true, margin: "-100px" });
  const caseStudiesInView = useInView(caseStudiesRef, { once: true, margin: "-100px" });
  const teamInView = useInView(teamRef, { once: true, margin: "-100px" });
  const faqInView = useInView(faqRef, { once: true, margin: "-100px" });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/service");
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setServices(data.ServicesData || []);
      } catch (error) {
        console.error("Error fetching services:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  const caseStudies = [
    {
      title: "Healthcare SaaS Platform",
      category: "Healthcare",
      description: "Modernized onboarding workflows with AI-driven automation, reducing friction and improving operational efficiency.",
      stats: [
        { label: "Efficiency improvement", value: "35%" },
        { label: "Onboarding time reduction", value: "40%" },
      ],
      image: "/images/ServiceDetail/HealthAppImage.png",
    },
    {
      title: "EdTech Learning Platform",
      category: "Education",
      description: "Built comprehensive learning management system with real-time collaboration and progress tracking features.",
      stats: [
        { label: "User engagement increase", value: "60%" },
        { label: "Course completion rate", value: "85%" },
      ],
      image: "/images/ServiceDetail/EdTechAppImage.png",
    },
    {
      title: "Banking Digital Transformation",
      category: "Fintech",
      description: "Executed comprehensive cloud infrastructure overhaul to eliminate over-provisioning and inefficient resource allocation.",
      stats: [
        { label: "Cloud cost reduction", value: "60%" },
        { label: "Annual savings", value: "$57K+" },
      ],
      image: "/images/ServiceDetail/BankingandFinanceImage.png",
    },
  ];

  const faqs = [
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

  return (
    <>
      {/* Hero Section */}
      <section className="bg-grey pt-32 lg:pt-40 pb-16 lg:pb-20">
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
            <span className="text-gray-900">Services</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-gray-900 tracking-[-0.02em] leading-[1.1] mb-6"
          >
            Digital product design services
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-gray-600 leading-relaxed max-w-3xl"
          >
            We deliver best-in-industry product design services, built on deep user insights and strong design principles. This makes the products we create delight end users.
          </motion.p>
        </div>
      </section>

      {/* Our Services Section */}
      <section ref={servicesRef} className="bg-white py-16 lg:py-24">
        <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
          {/* Section Header - GeekyAnts Style */}
          <div className="mb-12 lg:mb-16">
            <AnimatedWord 
              word="Innovate." 
              description="We deliver best-in-industry product design services, built on deep user insights and strong design principles."
            />
          </div>

          {/* Services Grid */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="bg-gray-50 rounded-2xl p-8 animate-pulse">
                  <div className="w-12 h-12 bg-gray-200 rounded-xl mb-6" />
                  <div className="h-6 bg-gray-200 rounded w-3/4 mb-4" />
                  <div className="h-4 bg-gray-200 rounded w-full mb-2" />
                  <div className="h-4 bg-gray-200 rounded w-5/6" />
                </div>
              ))}
            </div>
          ) : (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={servicesInView ? "visible" : "hidden"}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
            >
              {services.map((service, index) => (
                <motion.div key={service.slug} variants={itemVariants} className="group relative">
                  <div className="bg-gray-50 rounded-2xl p-6 lg:p-8 h-full hover:bg-white hover:shadow-xl transition-all duration-500 border border-transparent hover:border-gray-100">
                    {/* Number */}
                    <div className="flex items-start gap-4 mb-4">
                      <span className="flex-shrink-0 text-5xl lg:text-6xl font-bold text-gray-200 group-hover:text-primary/20 transition-colors duration-500 leading-none">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    {/* Content */}
                    <h3 className="text-lg lg:text-xl font-semibold text-gray-900 mb-3 group-hover:text-primary transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 text-sm lg:text-base leading-relaxed">
                      {service.description}
                    </p>

                    {/* Hover Arrow */}
                    <div className="mt-6 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                      <span className="inline-flex items-center text-primary text-sm font-medium">
                        Learn more
                        <svg
                          className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* Case Studies Section */}
      <section ref={caseStudiesRef} className="bg-grey py-16 lg:py-24">
        <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
          {/* Section Header */}
          <div className="mb-12 lg:mb-16">
            <AnimatedWord 
              word="Collaborate." 
              description="Working with key stakeholders to make an idea a reality."
            />
          </div>

          {/* Case Studies Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={caseStudiesInView ? "visible" : "hidden"}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8"
          >
            {caseStudies.map((study, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Link
                  href="/resources/case-studies"
                  className="group block bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-500 h-full"
                >
                  {/* Image */}
                  <div className="relative h-48 lg:h-52 overflow-hidden bg-gray-100">
                    <Image
                      src={study.image}
                      alt={study.title}
                      fill
                      className="object-cover transform group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="inline-block px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-gray-700">
                        {study.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                      {study.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                      {study.description}
                    </p>

                    {/* Stats */}
                    <div className="flex flex-wrap gap-4 pt-4 border-t border-gray-100">
                      {study.stats.map((stat, statIndex) => (
                        <div key={statIndex}>
                          <span className="block text-lg font-bold text-primary">{stat.value}</span>
                          <span className="text-xs text-gray-500">{stat.label}</span>
                        </div>
                      ))}
                    </div>

                    {/* Read More */}
                    <div className="mt-4 flex items-center text-sm font-medium text-gray-900 group-hover:text-primary transition-colors">
                      Read case study
                      <svg
                        className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7V17" />
                      </svg>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Our Team Section */}
      <section ref={teamRef} className="bg-white py-16 lg:py-24">
        <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
          {/* Section Header */}
          <div className="mb-12 lg:mb-16">
            <AnimatedWord 
              word="Build." 
              description="Our team consists of seasoned veterans and innovation hungry new bloods that put quality above everything."
            />
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={teamInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
              transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={teamInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="text-gray-600 text-lg mb-4 leading-relaxed"
              >
                Some call us mad-scientists, others call us customer-obsessed designers — we identify as both.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={teamInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.7 }}
              >
                <Link
                  href="/about/team"
                  className="group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-sm select-none transition-all duration-300 ease-in-out border border-black bg-black text-white hover:bg-white hover:text-black font-medium h-12 pl-5 pr-2 text-sm"
                >
                  Meet the team
                  <span className="bg-white group-hover:bg-black rounded-sm p-1.5 flex items-center justify-center transition-colors duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#df0a0a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </span>
                </Link>
              </motion.div>
            </motion.div>

            {/* Right - Stats */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={teamInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={teamInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="bg-gray-50 rounded-2xl p-6 text-center"
                >
                  <span className="block text-4xl lg:text-5xl font-bold text-gray-900 mb-2">20+</span>
                  <span className="text-sm text-gray-600">Years of Engineering</span>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={teamInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="bg-primary/5 rounded-2xl p-6 text-center"
                >
                  <span className="block text-4xl lg:text-5xl font-bold text-primary mb-2">350+</span>
                  <span className="text-sm text-gray-600">Product Engineers</span>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={teamInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  className="bg-primary/5 rounded-2xl p-6 text-center"
                >
                  <span className="block text-4xl lg:text-5xl font-bold text-primary mb-2">600+</span>
                  <span className="text-sm text-gray-600">Projects Delivered</span>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={teamInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="bg-gray-50 rounded-2xl p-6 text-center"
                >
                  <span className="block text-4xl lg:text-5xl font-bold text-gray-900 mb-2">1000+</span>
                  <span className="text-sm text-gray-600">Products Shipped</span>
                </motion.div>
              </div>

              <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-900 py-16 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-96 h-96 bg-primary rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
        </div>

        <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-block text-sm font-medium text-primary uppercase tracking-wider mb-4"
            >
              Have a Project in Mind?
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white tracking-[-0.02em] leading-[1.2] mb-6"
            >
              Let's create your next big idea.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto"
            >
              From ideation to deployment, we partner with you to build products that users love and businesses thrive on.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-sm select-none transition-all duration-300 ease-in-out border border-white bg-white text-gray-900 hover:bg-transparent hover:text-white font-medium h-12 px-6 text-sm"
              >
                Schedule a conversation
                <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="/resources/case-studies"
                className="inline-flex items-center justify-center gap-2 text-white/80 hover:text-white font-medium text-sm transition-colors"
              >
                View our work
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section ref={faqRef} className="bg-grey py-16 lg:py-24">
        <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
          <div className="mb-12 lg:mb-16">
            <AnimatedWord 
              word="Questions." 
              description="Everything you need to know about working with us."
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={faqInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-3xl mx-auto"
          >
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                question={faq.question}
                answer={faq.answer}
                isOpen={openFAQ === index}
                onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
              />
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default ServicesPage;
