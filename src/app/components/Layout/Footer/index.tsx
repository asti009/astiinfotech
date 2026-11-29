"use client";
import React, { FC } from "react";
import Link from "next/link";
import Image from "next/image";
import { Icon } from "@iconify/react";

const Footer: FC = () => {
  const solutions = [
    { name: "IMPRINT - Field Force", href: "/solutions/imprint" },
    { name: "AFM - Employee Transport", href: "/solutions/afm" },
    { name: "TRAKOM - School Security", href: "/solutions/trakom" },
    { name: "Video KYC", href: "/solutions/video-kyc" },
    { name: "DialTM - Video Conferencing", href: "/solutions/dialtm" },
    { name: "VTMS - Fleet Management", href: "/solutions/vtms" },
  ];

  const resources = [
    { name: "Blogs", href: "/blogs" },
    { name: "Case Studies", href: "/resources/case-studies" },
    { name: "Documentation", href: "/documentation" },
    { name: "FAQs", href: "/resources/faqs" },
    { name: "Help and Support", href: "/contact" },
  ];

  const about = [
    { name: "Who We Are", href: "/about" },
    { name: "Industries", href: "/industries" },
    { name: "Pricing", href: "/pricing" },
    { name: "Contact Us", href: "/contact" },
  ];

  return (
    <footer className="bg-grey dark:bg-darklight">
      {/* Main Footer */}
      <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4 py-12 md:py-16">
        <div className="grid grid-cols-12 gap-8 md:gap-6">
          {/* Logo & Badge Column */}
          <div className="col-span-12 md:col-span-3 lg:col-span-3">
            <Link href="/" className="inline-block mb-6">
              <Image
                src="/images/logo/asti-logo.svg"
                alt="Asti Infotech Logo"
                width={160}
                height={40}
                className="dark:invert"
              />
            </Link>
            <p className="text-sm text-black/60 dark:text-white/60 mb-4">
              AI-powered solutions for business automation and intelligent operations.
            </p>
          </div>

          {/* Solutions Column */}
          <div className="col-span-6 md:col-span-3 lg:col-span-3">
            <h4 className="text-sm font-bold text-black dark:text-white uppercase tracking-wide mb-4">
              Solutions
            </h4>
            <ul className="space-y-3">
              {solutions.map((item, index) => (
                <li key={index}>
                  <Link
                    href={item.href}
                    className="text-sm text-black/70 dark:text-white/70 hover:text-primary dark:hover:text-primary transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Column */}
          <div className="col-span-6 md:col-span-3 lg:col-span-3">
            <h4 className="text-sm font-bold text-black dark:text-white uppercase tracking-wide mb-4">
              Resources
            </h4>
            <ul className="space-y-3">
              {resources.map((item, index) => (
                <li key={index}>
                  <Link
                    href={item.href}
                    className="text-sm text-black/70 dark:text-white/70 hover:text-primary dark:hover:text-primary transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About Column */}
          <div className="col-span-6 md:col-span-3 lg:col-span-3">
            <h4 className="text-sm font-bold text-black dark:text-white uppercase tracking-wide mb-4">
              About
            </h4>
            <ul className="space-y-3">
              {about.map((item, index) => (
                <li key={index}>
                  <Link
                    href={item.href}
                    className="text-sm text-black/70 dark:text-white/70 hover:text-primary dark:hover:text-primary transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Download Section */}
            <div className="mt-6">
              <h4 className="text-sm font-bold text-black dark:text-white uppercase tracking-wide mb-3">
                Download
              </h4>
              <div className="flex gap-2">
                <Link
                  href="#"
                  className="w-10 h-10 flex items-center justify-center bg-black dark:bg-white rounded-lg hover:opacity-80 transition-opacity"
                >
                  <Icon icon="mdi:apple" className="text-white dark:text-black text-xl" />
                </Link>
                <Link
                  href="#"
                  className="w-10 h-10 flex items-center justify-center bg-black dark:bg-white rounded-lg hover:opacity-80 transition-opacity"
                >
                  <Icon icon="mdi:google-play" className="text-white dark:text-black text-xl" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-black/10 dark:border-white/10">
        <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <p className="text-sm text-black/60 dark:text-white/60 text-center md:text-left">
              © {new Date().getFullYear()} Copyright. All rights reserved.
            </p>

            {/* Legal Links */}
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
              <Link
                href="/privacy-policy"
                className="text-black/60 dark:text-white/60 hover:text-primary dark:hover:text-primary transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-of-use"
                className="text-black/60 dark:text-white/60 hover:text-primary dark:hover:text-primary transition-colors"
              >
                Terms of Use
              </Link>
              <Link
                href="/sitemap"
                className="text-black/60 dark:text-white/60 hover:text-primary dark:hover:text-primary transition-colors"
              >
                Site Map
              </Link>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <Link
                href="#"
                className="text-black/60 dark:text-white/60 hover:text-primary dark:hover:text-primary transition-colors"
                aria-label="Facebook"
              >
                <Icon icon="mdi:facebook" width="22" height="22" />
              </Link>
              <Link
                href="#"
                className="text-black/60 dark:text-white/60 hover:text-primary dark:hover:text-primary transition-colors"
                aria-label="Instagram"
              >
                <Icon icon="mdi:instagram" width="22" height="22" />
              </Link>
              <Link
                href="#"
                className="text-black/60 dark:text-white/60 hover:text-primary dark:hover:text-primary transition-colors"
                aria-label="Twitter"
              >
                <Icon icon="mdi:twitter" width="22" height="22" />
              </Link>
              <Link
                href="#"
                className="text-black/60 dark:text-white/60 hover:text-primary dark:hover:text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <Icon icon="mdi:linkedin" width="22" height="22" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Technical Support Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <Link
          href="/contact"
          className="flex items-center gap-2 bg-primary text-white px-4 py-3 rounded-full shadow-lg hover:bg-orange-600 transition-colors"
        >
          <Icon icon="mdi:headset" width="20" height="20" />
          <span className="text-sm font-medium">Technical Support</span>
        </Link>
      </div>
    </footer>
  );
};

export default Footer;
