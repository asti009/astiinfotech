"use client";
import Image from "next/image";
import { Icon } from "@iconify/react";
import Link from "next/link";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import SectionLabel from "@/app/components/Common/SectionLabel";

const Features = () => {
  const ref = useRef(null);
  const inView = useInView(ref);

  const leftAnimation = {
    animate: inView ? { x: 0, opacity: 1 } : { x: "-10%", opacity: 0 },
    transition: { duration: 1, delay: 0.8 },
  };
  const rightAnimation = {
    animate: inView ? { x: 0, opacity: 1 } : { x: "10%", opacity: 0 },
    transition: { duration: 1, delay: 0.8 },
  };
  return (
    <section className="bg-grey overflow-x-hidden">
      <div
        ref={ref}
        className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4"
      >
        <div className="grid grid-cols-12 xl:gap-24 gap-6 gap-y-11 items-center">
          <div className="lg:col-span-6 col-span-12 px-3">
            <motion.div {...leftAnimation}>
              <Image
                src="/images/services/our-service.webp"
                alt="services"
                width={550}
                height={450}
                className="w-full h-full"
              />
            </motion.div>
          </div>
          <div className="lg:col-span-6 col-span-12 px-3">
            <motion.div {...rightAnimation}>
              <SectionLabel number="10" label="Why Choose Us" />
              <h3 className="md:text-6xl sm:text-40 text-3xl font-semibold text-dark pb-8">
                Top Features That Set Us Apart
              </h3>
              <ul>
                <li className="flex gap-2 items-center pb-6">
                  <span>
                    <Icon
                      icon="tabler:circle-check"
                      width="25"
                      height="25"
                      className="font-semibold text-success"
                    />
                  </span>
                  <p className="text-lg text-black/50">
                    Effortless User Management and Access Control
                  </p>
                </li>
                <li className="flex gap-2 items-center pb-6">
                  <span>
                    <Icon
                      icon="tabler:circle-check"
                      width="25"
                      height="25"
                      className="font-semibold text-success"
                    />
                  </span>
                  <p className="text-lg text-black/50 ">
                    Effortless Multi-Platform Deployment for Growth
                  </p>
                </li>
                <li className="flex gap-2 items-center pb-6">
                  <span>
                    <Icon
                      icon="tabler:circle-check"
                      width="25"
                      height="25"
                      className="font-semibold text-success"
                    />
                  </span>
                  <p className="text-lg text-black/50 ">
                    SEO Optimization for Higher Search Rankings
                  </p>
                </li>
                <li className="flex gap-2 items-center">
                  <span>
                    <Icon
                      icon="tabler:circle-check"
                      width="25"
                      height="25"
                      className="font-semibold text-success"
                    />
                  </span>
                  <p className="text-lg text-black/50 ">
                    Reliable 24/7 Customer Support for You
                  </p>
                </li>
              </ul>
              <div className="mt-8">
                <Link
                  href="/services"
                  className="group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-sm select-none transition-all duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 border border-black bg-black text-white hover:bg-white hover:text-black font-medium h-10 pl-4 pr-1.5 text-sm"
                >
                  All Services
                  <span className="bg-white group-hover:bg-black rounded-sm p-1.5 flex items-center justify-center transition-colors duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#df0a0a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </span>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
