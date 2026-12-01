"use client";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SectionLabel from "@/app/components/Common/SectionLabel";

const testimonials = [
  {
    quote: "Exceptional responsiveness and professionalism. Highly positive feedback from beta customers.",
    source: "Verified Review — 4.8/5 rating",
    company: "Clutch (112 reviews)",
    avatar: "/images/info/unique.svg",
    isLogo: true,
  },
  {
    quote: "A good partnership with a company like Asti Infotech is better than having a huge company. Everyone takes care of their expertise and delivers quality, it allows us to do big things.",
    name: "Patrick",
    company: "inno:peak",
    avatar: "/images/profile.png",
    isLogo: false,
  },
  {
    quote: "Their team went the extra mile to make sure that they really understood the problem we're trying to solve.",
    name: "Co-Founder",
    company: "Sprive",
    avatar: "/images/info/unique.svg",
    isLogo: true,
  },
  {
    quote: "The quality of work and attention to detail exceeded our expectations. They delivered on time and within budget.",
    name: "Sarah Chen",
    company: "TechStart Inc.",
    avatar: "/images/profile.png",
    isLogo: false,
  },
  {
    quote: "Working with Asti Infotech transformed our digital presence. Their technical expertise is unmatched.",
    name: "Michael Ross",
    company: "FinanceHub",
    avatar: "/images/profile.png",
    isLogo: false,
  },
  {
    quote: "They understood our vision from day one and executed flawlessly. Highly recommend their services.",
    source: "Verified Review — 5.0/5 rating",
    company: "GoodFirms",
    avatar: "/images/info/google.svg",
    isLogo: true,
  },
  {
    quote: "Professional, responsive, and incredibly talented team. They made our complex project feel simple.",
    name: "David Kim",
    company: "HealthPlus",
    avatar: "/images/profile.png",
    isLogo: false,
  },
  {
    quote: "Their AI solutions helped us automate 70% of our manual processes. Game-changing results.",
    name: "Lisa Wang",
    company: "RetailMax",
    avatar: "/images/profile.png",
    isLogo: false,
  },
  {
    quote: "Best development partner we've worked with. They truly care about our success.",
    name: "James Miller",
    company: "EduLearn",
    avatar: "/images/profile.png",
    isLogo: false,
  },
  {
    quote: "Delivered a world-class product that our users love. The team's dedication is remarkable.",
    name: "Emma Davis",
    company: "TravelEase",
    avatar: "/images/profile.png",
    isLogo: false,
  },
  {
    quote: "From concept to launch, they guided us every step of the way. Truly exceptional service.",
    name: "Robert Johnson",
    company: "LogiTech Solutions",
    avatar: "/images/profile.png",
    isLogo: false,
  },
];

const Testimonials = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 3;
  const totalPages = Math.ceil(testimonials.length / itemsPerPage);

  const nextPage = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages);
  };

  const prevPage = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const currentTestimonials = testimonials.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  );

  const displayedCount = String(currentPage + 1).padStart(2, "0");
  const totalCount = String(totalPages).padStart(2, "0");

  return (
    <section className="bg-grey py-20 lg:py-28 overflow-hidden">
      <div ref={ref} className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <SectionLabel number="11" label="Clients" />
              <h2 className="font-semibold md:text-5xl sm:text-4xl text-3xl text-black leading-tight">
                What our clients say about<br />
                working with us<span className="text-primary">.</span>
              </h2>
            </div>

            {/* More testimonials link & Navigation */}
            <div className="flex flex-col items-end gap-4">
              <Link
                href="/testimonials"
                className="inline-flex items-center gap-2 text-sm font-medium text-black hover:text-primary transition-colors"
              >
                More testimonials
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>

              {/* Counter & Navigation */}
              <div className="flex items-center gap-4">
                <span className="text-sm text-black/50">
                  <span className="text-black font-medium">{displayedCount}</span>
                  {" / "}
                  {totalCount}
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={prevPage}
                    className="w-10 h-10 rounded-full border border-black/20 flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-all duration-300"
                    aria-label="Previous testimonials"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M19 12H5M12 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={nextPage}
                    className="w-10 h-10 rounded-full border border-black/20 flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-all duration-300"
                    aria-label="Next testimonials"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Testimonial Cards */}
        <div className="relative min-h-[320px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {currentTestimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 flex flex-col justify-between h-full"
                >
                  {/* Quote */}
                  <div className="mb-6">
                    <p className="text-black/80 text-base leading-relaxed">
                      <span className="text-primary">"</span>
                      {testimonial.quote}
                      <span className="text-primary">"</span>
                    </p>
                  </div>

                  {/* Author */}
                  <div className="flex items-center gap-3 mt-auto pt-4 border-t border-black/5">
                    <div className={`w-10 h-10 rounded-full overflow-hidden flex items-center justify-center ${
                      testimonial.isLogo ? "bg-grey p-2" : "bg-grey"
                    }`}>
                      <Image
                        src={testimonial.avatar}
                        alt={testimonial.name || testimonial.source || ""}
                        width={40}
                        height={40}
                        className={`${
                          testimonial.isLogo 
                            ? "w-6 h-6 object-contain" 
                            : "w-full h-full object-cover rounded-full"
                        }`}
                      />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-black">
                        {testimonial.name || testimonial.source}
                      </p>
                      <p className="text-xs text-black/50">
                        {testimonial.company}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Border Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12 h-px bg-black/10 origin-left"
        />
      </div>
    </section>
  );
};

export default Testimonials;
