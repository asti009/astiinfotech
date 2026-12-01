"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Link from "next/link";

const offices = [
  {
    city: "Bangalore",
    timezone: "Asia/Kolkata",
    company: "Asti Infotech India Pvt Ltd",
    address: "No. 18, 2nd Cross Rd, BTM Layout, Bangalore, Karnataka 560076, India",
    phone: "+91-8043058884",
  },
  {
    city: "London",
    timezone: "Europe/London",
    company: "Asti Infotech UK Ltd",
    address: "SPACES Finsbury Park, 17 City North Place, London, England N4 3FU, UK",
    phone: "+44 1702 655221",
  },
  {
    city: "San Francisco",
    timezone: "America/Los_Angeles",
    company: "Asti Infotech Inc",
    address: "315 Montgomery Street, 9th & 10th floors, San Francisco, CA 94104, USA",
    phone: "+1-845-534-6825",
  },
];

const Locations = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [times, setTimes] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    const updateTimes = () => {
      const newTimes: { [key: string]: string } = {};
      offices.forEach((office) => {
        const time = new Date().toLocaleTimeString("en-US", {
          timeZone: office.timezone,
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        });
        newTimes[office.city] = time;
      });
      setTimes(newTimes);
    };

    updateTimes();
    const interval = setInterval(updateTimes, 1000);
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
    <section className="bg-primary py-16 lg:py-20">
      <div ref={ref} className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12"
        >
          {offices.map((office, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`${
                index < offices.length - 1 
                  ? "md:border-r md:border-white/20 md:pr-8 lg:pr-12" 
                  : ""
              }`}
            >
              {/* City & Time */}
              <div className="flex items-baseline justify-between mb-4">
                <h3 className="text-2xl lg:text-3xl font-semibold text-white">
                  {office.city}
                </h3>
                <span className="text-white/60 text-sm font-mono tracking-wider">
                  {times[office.city] || "--:--"}
                </span>
              </div>

              {/* Company Name */}
              <p className="text-white/80 text-sm font-medium mb-2">
                {office.company}
              </p>

              {/* Address */}
              <p className="text-white/60 text-sm leading-relaxed mb-4">
                {office.address}
              </p>

              {/* Phone */}
              <Link
                href={`tel:${office.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-2 text-white text-sm font-medium hover:text-white/80 transition-colors group"
              >
                {office.phone}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                >
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Locations;
