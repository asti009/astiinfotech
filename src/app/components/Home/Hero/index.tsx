"use client";
import React, { FC, useState, useRef } from "react";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import Image from "next/image";
import Link from "next/link";

const Hero: React.FC = () => {
  const ref = useRef(null);

  const leftAnimation = {
    initial: { x: "-25%", opacity: 0 },
    animate: { x: 0, opacity: 1 },
    transition: { duration: 1, delay: 0.8 },
  };
  const rightAnimation = {
    initial: { x: "25%", opacity: 0 },
    animate: { x: 0, opacity: 1 },
    transition: { duration: 1, delay: 0.8 },
  };

  const [isModalOpen, setIsSignInOpen] = useState<boolean>(false);
  const openModal = (): void => {
    setIsSignInOpen(true);
  };

  const closeModal = (): void => {
    setIsSignInOpen(false);
  };
  return (
    <section className="overflow-x-hidden bg-grey relative h-full pt-26 lg:pt-28 pb-6">
      <div className="container mx-auto lg:max-w-xl md:max-w-screen-md pt-8">
        <div className="grid-cols-12 grid z-1 items-center relative">
          <div className="lg:col-span-6 col-span-12 px-4">
            <motion.div >
              <h1 className="text-dark mb-0 font-semibold tracking-[-1.2px] text-[32px] leading-[38px] sm:text-[44px] sm:leading-[50px] md:text-[58px] md:leading-[64px]">
                 Future-ready solutions for your business
              </h1>
              <p className="text-lg font-medium text-black/50 sm:py-1.875 py-5">
Simplify operations, enhance visibility, elevate safety, and increase productivity effortlessly with our cutting-edge AI-powered solutions.

              </p>
              <Link href="/services" className="group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-sm select-none transition-all duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 border border-black bg-black text-white hover:bg-white hover:text-black font-medium h-12 pl-5 pr-2 text-sm">
                Browse our services
                <span className="bg-white group-hover:bg-black rounded-sm p-1.5 flex items-center justify-center transition-colors duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#df0a0a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </span>
              </Link>
            </motion.div>
          </div>
          <div className="lg:col-span-6 col-span-12 px-4">
            <motion.div {...rightAnimation}>
              <Image
                src="/images/hero/htohero.webp"
                alt="hero Image"
                width={700}
                height={700}
                className="w-full h-full"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
