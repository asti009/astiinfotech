"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";

const Locations = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const time = new Date().toLocaleTimeString("en-US", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
      setCurrentTime(time);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section className="bg-primary py-12 sm:py-16 lg:py-20">
      <div ref={ref} className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center"
        >
          {/* Left - Office Info */}
          <motion.div variants={itemVariants}>
            {/* City & Time */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
                Bengaluru
              </h3>
              <span className="text-white/60 text-xs sm:text-sm font-mono tracking-wider bg-white/10 px-2 sm:px-3 py-1 rounded-full">
                {currentTime || "--:--"}
              </span>
            </div>

            {/* Company Name */}
            <p className="text-white/90 text-base sm:text-lg font-medium mb-3 sm:mb-4">
              Asti Infotech Pvt Ltd
            </p>

            {/* Address */}
            <p className="text-white/70 text-sm sm:text-base leading-relaxed mb-4 sm:mb-6">
              Ground Floor, Sri Varu Plaza,<br />
              Hustle Hub 1905, 1779,<br />
              19th Main Rd, 1st Sector,<br />
              HSR Layout, Bengaluru,<br />
              Karnataka 560102
            </p>

            {/* Contact Links */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Link
                href="mailto:info@astiinfotech.com"
                className="inline-flex items-center gap-2 text-white text-sm font-medium hover:text-white/80 transition-colors group"
              >
                <Icon icon="mdi:email-outline" className="w-4 h-4 sm:w-5 sm:h-5" />
                info@astiinfotech.com
              </Link>
              <Link
                href="tel:+917899919082"
                className="inline-flex items-center gap-2 text-white text-sm font-medium hover:text-white/80 transition-colors group"
              >
                <Icon icon="mdi:phone-outline" className="w-4 h-4 sm:w-5 sm:h-5" />
                +91 789 991 9082
              </Link>
            </div>
          </motion.div>

          {/* Right - CTA */}
          <motion.div variants={itemVariants} className="lg:text-right mt-6 lg:mt-0">
            <p className="text-white/70 text-base sm:text-lg mb-4 sm:mb-6">
              Have a project in mind?<br className="hidden sm:block" /> Let's discuss how we can help bring your ideas to life.
            </p>
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 sm:gap-3 whitespace-nowrap rounded-sm select-none transition-all duration-300 ease-in-out border border-white bg-white text-primary hover:bg-transparent hover:text-white font-medium h-11 sm:h-12 pl-4 sm:pl-5 pr-1.5 sm:pr-2 text-sm"
            >
              <span>Get in Touch</span>
              <span className="bg-primary group-hover:bg-white rounded-sm p-1 sm:p-1.5 flex items-center justify-center transition-colors duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-white group-hover:text-primary">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </span>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Locations;
