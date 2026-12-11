"use client";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const testimonials = [
  // 1. AFM Reviews (First)
  {
    quote: "Great way to manage the daily rush. I liked knowing when and how I can get cabs, plan upcoming trips, and cancel or update later. The real-time tracking feature has transformed our employee transport operations.",
    name: "Amit P.",
    company: "App Store Review — AFM",
    avatar: "/images/avatars/male-avatar.svg",
    isLogo: false,
  },
  {
    quote: "AFM's innovative platform offers real-time tracking, route efficiency, and safety alerts that ensure hassle-free commutes for our employees. The automation has reduced our admin overhead significantly.",
    name: "Sneha K.",
    company: "Enterprise Customer — AFM",
    avatar: "/images/avatars/female-avatar.svg",
    isLogo: false,
  },
  {
    quote: "The office location shuttle route and metro shuttle location tracking work as expected. The ad hoc spot rental enhancement is exactly what we needed for flexible transport management.",
    name: "Ananya S.",
    company: "Facility Manager — AFM",
    avatar: "/images/avatars/female-avatar.svg",
    isLogo: false,
  },
  // 2. IMPRINT Reviews (Second)
  {
    quote: "IMPRINT provides 100% transparency on sales field operations and promotes instant communication. Nearly 90% of processes are automated, improving efficiency and scalability across our teams.",
    name: "Deepak V.",
    company: "Sales Director — IMPRINT",
    avatar: "/images/avatars/male-avatar.svg",
    isLogo: false,
  },
  {
    quote: "The geo-tagged visit verification has eliminated fake reporting completely. Our field team productivity improved by 25% within the first quarter of implementation.",
    name: "Rahul M.",
    company: "Regional Manager — IMPRINT",
    avatar: "/images/avatars/male-avatar.svg",
    isLogo: false,
  },
  // 3. TRAKOM Reviews (Third)
  {
    quote: "GPS tracking ensures safety of students by providing real-time updates on school bus location & ETA. RFID helps monitor student boarding and attendance at school. Parents love the peace of mind it provides.",
    name: "Kavitha N.",
    company: "School Administrator — TRAKOM",
    avatar: "/images/avatars/female-avatar.svg",
    isLogo: false,
  },
  {
    quote: "TRAKOM has revolutionized how we manage school transportation. Parents are happier, drivers are more accountable, and we have complete visibility into every route.",
    name: "Suresh K.",
    company: "Transport Coordinator — TRAKOM",
    avatar: "/images/avatars/male-avatar.svg",
    isLogo: false,
  },
  // 4. Other Products (DialTM, VTMS, Video KYC, General)
  {
    quote: "DialTM is a very safe & secure application with quick scheduling of meetings. Recording feature is great, video and audio quality is excellent. Works smoothly even at slow internet connection - best application for client meetings.",
    name: "Gagan R.",
    company: "G2 Verified Review — DialTM",
    avatar: "/images/avatars/male-avatar.svg",
    isLogo: false,
  },
  {
    quote: "Excellent Experience with DialTM Video Conferencing. The platform is reliable for our daily standup calls and client presentations. Host controls are intuitive and the AES 256-bit encryption gives us peace of mind.",
    name: "Priya M.",
    company: "IT Services Company — DialTM",
    avatar: "/images/avatars/female-avatar.svg",
    isLogo: false,
  },
  {
    quote: "Asti Infotech provides the best solution for vehicle tracking. Their Fleet Management Tool VTMS for Logistics & Transportation Companies has excellent fuel monitoring and driver behavior analytics.",
    name: "Rajesh G.",
    company: "Fleet Manager — VTMS",
    avatar: "/images/avatars/male-avatar.svg",
    isLogo: false,
  },
  {
    quote: "Video KYC solution helped us accomplish the entire onboarding process in less than 5 minutes. We saved costs of field operations by 92% and reduced customer drop-offs by 25%.",
    name: "Vikram J.",
    company: "Banking Sector — Video KYC",
    avatar: "/images/avatars/male-avatar.svg",
    isLogo: false,
  },
  {
    quote: "A good partnership with Asti Infotech is better than having a huge company. Everyone takes care of their expertise and delivers quality - it allows us to do big things together.",
    name: "Patrick",
    company: "CEO, inno:peak",
    avatar: "/images/avatars/male-avatar.svg",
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
    <section className="bg-grey py-16 lg:py-24 overflow-hidden">
      <div ref={ref} className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-8 sm:mb-12"
        >
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 sm:gap-6">
            <div>
              <h2 className="font-semibold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-black leading-tight">
                What our clients say about<br className="hidden sm:block" />
                working with us<span className="text-primary">.</span>
              </h2>
            </div>

            {/* More testimonials link & Navigation */}
            <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-4">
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
              <div className="flex items-center gap-3 sm:gap-4">
                <span className="text-sm text-black/50">
                  <span className="text-black font-medium">{displayedCount}</span>
                  {" / "}
                  {totalCount}
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={prevPage}
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-black/20 flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-all duration-300"
                    aria-label="Previous testimonials"
                  >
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
                      <path d="M19 12H5M12 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={nextPage}
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-black/20 flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-all duration-300"
                    aria-label="Next testimonials"
                  >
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
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Testimonial Cards */}
        <div className="relative min-h-[280px] sm:min-h-[320px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
            >
              {currentTestimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 lg:p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 flex flex-col justify-between h-full"
                >
                  {/* Quote */}
                  <div className="mb-4 sm:mb-6">
                    <p className="text-black/80 text-sm sm:text-base leading-relaxed line-clamp-5 sm:line-clamp-none">
                      <span className="text-primary">"</span>
                      {testimonial.quote}
                      <span className="text-primary">"</span>
                    </p>
                  </div>

                  {/* Author */}
                  <div className="flex items-center gap-3 mt-auto pt-3 sm:pt-4 border-t border-black/5">
                    <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden flex items-center justify-center flex-shrink-0 ${
                      testimonial.isLogo ? "bg-grey p-2" : "bg-grey"
                    }`}>
                      <Image
                        src={testimonial.avatar}
                        alt={testimonial.name || ""}
                        width={40}
                        height={40}
                        className={`${
                          testimonial.isLogo 
                            ? "w-5 h-5 sm:w-6 sm:h-6 object-contain" 
                            : "w-full h-full object-cover rounded-full"
                        }`}
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-black truncate">
                        {testimonial.name}
                      </p>
                      <p className="text-xs text-black/50 truncate">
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
