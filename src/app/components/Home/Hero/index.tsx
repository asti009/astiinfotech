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
    <section className="overflow-x-hidden bg-grey dark:bg-darklight relative h-full lg:py-9.375! pt-24! pb-0!">
      <div className="container mx-auto lg:max-w-xl md:max-w-screen-md">
        <div className="grid-cols-12 grid z-1 items-center relative">
          <div className="lg:col-span-6 col-span-12 px-4">
            <motion.div >
              <h1 className="text-dark dark:text-white mb-0 font-semibold tracking-[-1.2px] text-[32px] leading-[38px] sm:text-[44px] sm:leading-[50px] md:text-[58px] md:leading-[64px]">
                Build Innovative Apps For Your Business
              </h1>
              <p className="text-lg font-medium text-black/50 dark:text-white/50 sm:py-1.875 py-5">
                Build smarter, move faster, and grow stronger with custom apps designed to support your business every step of the way.
              </p>
              <Link href="/services" className="sm:px-2.188 px-4 sm:py-1.125 py-2 rounded-md text-base hover:cursor-pointer font-semibold bg-primary text-white hover:bg-orange-600 duration-500 inline-block sm:mb-0 mb-4">
                Browse our services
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
