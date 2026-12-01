"use client";
import React, { FC, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Icon } from "@iconify/react";

const Footer: FC = () => {
  const [email, setEmail] = useState("");

  const services = [
    { name: "Mobile App Development", href: "/services/mobile-app-development" },
    { name: "Web App Development", href: "/services/web-app-development" },
    { name: "AI Development", href: "/services/ai-development" },
    { name: "Software Development", href: "/services/software-development" },
    { name: "Offshore Development", href: "/services/offshore-development" },
    { name: "Free AI Consulting", href: "/contact" },
  ];

  const technologiesLeft = [
    { name: "AI", href: "/technologies/ai" },
    { name: "Android", href: "/technologies/android" },
    { name: "Python", href: "/technologies/python" },
    { name: "Next.js", href: "/technologies/nextjs" },
    { name: "Node.js", href: "/technologies/nodejs" },
    { name: "Golang", href: "/technologies/golang" },
  ];

  const technologiesRight = [
    { name: "iOS", href: "/technologies/ios" },
    { name: ".NET", href: "/technologies/dotnet" },
    { name: "React Native", href: "/technologies/react-native" },
    { name: "Flutter", href: "/technologies/flutter" },
    { name: "NestJS", href: "/technologies/nestjs" },
    { name: "Laravel", href: "/technologies/laravel" },
  ];

  const quickLinks = [
    { name: "Press Releases", href: "/resources/press-releases" },
    { name: "Case Studies", href: "/resources/case-studies" },
    { name: "Open Source", href: "/resources/open-source" },
    { name: "Testimonials", href: "/testimonials" },
    { name: "Developer Resources", href: "/resources/developer" },
    { name: "AI Accelerators", href: "/resources/ai-accelerators" },
  ];

  const socialLinks = [
    { icon: "ri:linkedin-fill", href: "https://linkedin.com", label: "LinkedIn" },
    { icon: "ri:twitter-x-fill", href: "https://twitter.com", label: "X (Twitter)" },
    { icon: "ri:youtube-fill", href: "https://youtube.com", label: "YouTube" },
    { icon: "ri:instagram-line", href: "https://instagram.com", label: "Instagram" },
    { icon: "ri:discord-fill", href: "https://discord.com", label: "Discord" },
    { icon: "ri:github-fill", href: "https://github.com", label: "GitHub" },
    { icon: "ri:facebook-fill", href: "https://facebook.com", label: "Facebook" },
  ];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle subscription
    console.log("Subscribe:", email);
    setEmail("");
  };

  return (
    <footer className="bg-grey">
      {/* Main Footer */}
      <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4 py-12 lg:py-16">
        <div className="grid grid-cols-12 gap-8 lg:gap-12">
          
          {/* Logo & Social Column */}
          <div className="col-span-12 md:col-span-6 lg:col-span-3">
            {/* Logo */}
            <Link href="/" className="inline-block mb-4">
              <Image
                src="/images/logo/asti-logo.svg"
                alt="Asti Infotech"
                width={180}
                height={45}
                className="h-10 w-auto"
              />
            </Link>
            
            {/* Tagline */}
            <p className="text-sm text-black/50 mb-6">
              Innovate · Collaborate · Build
            </p>

            {/* Social Icons */}
            <div className="flex flex-wrap gap-2 mb-8">
              {socialLinks.map((social, index) => (
                <Link
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 flex items-center justify-center rounded-lg border border-black/10 text-black/60 hover:bg-black hover:text-white hover:border-black transition-all duration-200"
                >
                  <Icon icon={social.icon} width="18" height="18" />
                </Link>
              ))}
            </div>

            {/* Subscribe Form */}
            <form onSubmit={handleSubscribe} className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Subscribe"
                className="w-full h-11 pl-4 pr-12 text-sm bg-white border border-black/10 rounded-lg focus:outline-none focus:border-black/30 transition-colors"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-black text-white rounded-md hover:bg-primary transition-colors"
                aria-label="Subscribe"
              >
                <Icon icon="tabler:arrow-right" width="16" height="16" />
              </button>
            </form>
          </div>

          {/* Our Services Column */}
          <div className="col-span-6 md:col-span-3 lg:col-span-2">
            <h4 className="text-sm font-semibold text-black mb-5">
              Our Services
            </h4>
            <ul className="space-y-3">
              {services.map((item, index) => (
                <li key={index}>
                  <Link
                    href={item.href}
                    className="text-sm text-black/60 hover:text-black transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Technologies Column */}
          <div className="col-span-6 md:col-span-3 lg:col-span-4">
            <h4 className="text-sm font-semibold text-black mb-5">
              Technologies
            </h4>
            <div className="grid grid-cols-2 gap-x-8">
              <ul className="space-y-3">
                {technologiesLeft.map((item, index) => (
                  <li key={index}>
                    <Link
                      href={item.href}
                      className="text-sm text-black/60 hover:text-black transition-colors"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="space-y-3">
                {technologiesRight.map((item, index) => (
                  <li key={index}>
                    <Link
                      href={item.href}
                      className="text-sm text-black/60 hover:text-black transition-colors"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="col-span-6 md:col-span-6 lg:col-span-3">
            <h4 className="text-sm font-semibold text-black mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((item, index) => (
                <li key={index}>
                  <Link
                    href={item.href}
                    className="text-sm text-black/60 hover:text-black transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-black/10">
        <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4 py-5">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            
            {/* Copyright */}
            <div>
              <p className="text-xs text-black/40 mb-1">Copyright</p>
              <p className="text-sm text-black/60">
                {new Date().getFullYear()} © Asti Infotech. All rights reserved.
              </p>
            </div>

            {/* Legal Links */}
            <div>
              <p className="text-xs text-black/40 mb-1">Legal</p>
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <Link
                  href="/privacy-policy"
                  className="text-black/60 hover:text-black transition-colors"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms-conditions"
                  className="text-black/60 hover:text-black transition-colors"
                >
                  Terms & Conditions
                </Link>
                <Link
                  href="/financial-reports"
                  className="text-black/60 hover:text-black transition-colors"
                >
                  Financial Reports
                </Link>
              </div>
            </div>

            {/* Language Selector */}
            <div>
              <p className="text-xs text-black/40 mb-1">Language</p>
              <button className="flex items-center gap-2 text-sm text-black/60 hover:text-black transition-colors">
                <Icon icon="tabler:world" width="16" height="16" />
                Global
                <Icon icon="tabler:chevron-down" width="14" height="14" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
