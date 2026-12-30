"use client";
import React, { FC, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Icon } from "@iconify/react";

const Footer: FC = () => {
  const [email, setEmail] = useState("");

  const solutions = [
    { name: "AFM - Employee Transport", href: "/solutions/afm" },
    { name: "IMPRINT", href: "/solutions/imprint" },
    { name: "TRAKOM - School Bus Tracking", href: "/solutions/trakom" },
    { name: "DialTM - Video Conferencing", href: "/solutions/dialtm" },
    { name: "Workspace Management", href: "/solutions/workspace" },
    { name: "AI Assist", href: "https://imprintai.astiinfotech.com/chat", external: true },
    // { name: "All Solutions", href: "/solutions" },
  ];

  const industries = [
    { name: "Pharma", href: "/industries/healthcare" },
    { name: "Education", href: "/industries/education" },
    { name: "Banks & NBFCs", href: "/industries/banking-finance" },
    { name: "Logistics", href: "/industries/logistics" },
    { name: "Corporate Transport", href: "/industries/corporate-transport" },
    // { name: "E-Commerce", href: "/industries/ecommerce" },
    // { name: "Manufacturing", href: "/industries/manufacturing" },
    // { name: "All Industries", href: "/industries" },
  ];

  const company = [
    { name: "About Us", href: "/about" },
    { name: "Our Culture", href: "/about/culture" },
    { name: "Our Team", href: "/about/team" },
    { name: "Careers", href: "/careers" },
    { name: "Contact Us", href: "/contact" },
  ];

  const resources = [
    { name: "Blog", href: "/blogs" },
    { name: "Case Studies", href: "/resources/case-studies" },
    { name: "FAQs", href: "/resources/faqs" },
    { name: "Testimonials", href: "/testimonials" },
  ];

  const socialLinks = [
    { icon: "ri:linkedin-fill", href: "https://www.linkedin.com/company/asti-infotech-pvt-ltd", label: "LinkedIn" },
    // { icon: "ri:twitter-x-fill", href: "https://twitter.com/astiinfotech", label: "X (Twitter)" },
    { icon: "ri:youtube-fill", href: "https://youtube.com/@astiinfotech", label: "YouTube" },
    { icon: "ri:instagram-line", href: "https://instagram.com/astiinfotech", label: "Instagram" },
    { icon: "ri:facebook-fill", href: "https://www.facebook.com/astiinfotech1/", label: "Facebook" },
  ];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle subscription
    console.log("Subscribe:", email);
    setEmail("");
  };

  return (
    <footer className="bg-grey" role="contentinfo" aria-label="Site footer">
      {/* Main Footer */}
      <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4 py-12 lg:py-16">
        <div className="grid grid-cols-12 gap-8 lg:gap-10">
          
          {/* Logo & Social Column */}
          <div className="col-span-12 lg:col-span-3">
            {/* Logo */}
            <Link href="/" className="inline-block mb-4" aria-label="Asti Infotech - Go to homepage">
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
            <nav aria-label="Social media links">
              <div className="flex flex-wrap gap-2 mb-8">
                {socialLinks.map((social, index) => (
                  <Link
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Follow us on ${social.label}`}
                    className="w-9 h-9 flex items-center justify-center rounded-lg border border-black/10 text-black/60 hover:bg-black hover:text-white hover:border-black transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  >
                    <Icon icon={social.icon} width="18" height="18" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </nav>

            {/* Subscribe Form */}
            {/* <form onSubmit={handleSubscribe} className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Subscribe to newsletter"
                className="w-full h-11 pl-4 pr-12 text-sm bg-white border border-black/10 rounded-lg focus:outline-none focus:border-black/30 transition-colors"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-black text-white rounded-md hover:bg-primary transition-colors"
                aria-label="Subscribe"
              >
                <Icon icon="tabler:arrow-right" width="16" height="16" />
              </button>
            </form> */}
          </div>

          {/* Solutions Column */}
          <nav className="col-span-6 md:col-span-3 lg:col-span-2" aria-label="Solutions">
            <h4 className="text-sm font-semibold text-black mb-5">
              Solutions
            </h4>
            <ul className="space-y-3">
              {solutions.map((item, index) => (
                <li key={index}>
                  <Link
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="text-sm text-black/60 hover:text-black transition-colors focus:outline-none focus:text-primary"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Industries Column */}
          <nav className="col-span-6 md:col-span-3 lg:col-span-2" aria-label="Industries">
            <h4 className="text-sm font-semibold text-black mb-5">
              Industries
            </h4>
            <ul className="space-y-3">
              {industries.map((item, index) => (
                <li key={index}>
                  <Link
                    href={item.href}
                    className="text-sm text-black/60 hover:text-black transition-colors focus:outline-none focus:text-primary"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company Column */}
          <nav className="col-span-6 md:col-span-3 lg:col-span-2" aria-label="Company">
            <h4 className="text-sm font-semibold text-black mb-5">
              Company
            </h4>
            <ul className="space-y-3">
              {company.map((item, index) => (
                <li key={index}>
                  <Link
                    href={item.href}
                    className="text-sm text-black/60 hover:text-black transition-colors focus:outline-none focus:text-primary"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Resources Column */}
          <nav className="col-span-6 md:col-span-3 lg:col-span-3" aria-label="Resources">
            <h4 className="text-sm font-semibold text-black mb-5">
              Resources
            </h4>
            <ul className="space-y-3">
              {resources.map((item, index) => (
                <li key={index}>
                  <Link
                    href={item.href}
                    className="text-sm text-black/60 hover:text-black transition-colors focus:outline-none focus:text-primary"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>

            {/* CTA Button */}
            <div className="mt-6">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-black text-white text-sm font-medium px-4 py-2.5 rounded-lg hover:bg-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              >
                Get in Touch
                <Icon icon="tabler:arrow-right" width="16" height="16" aria-hidden="true" />
              </Link>
            </div>
          </nav>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-black/10">
        <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4 py-5">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            
            {/* Copyright */}
            <div>
              <p className="text-sm text-black/60">
                © {new Date().getFullYear()} Asti Infotech. All rights reserved.
              </p>
            </div>

            {/* Legal Links */}
            <nav aria-label="Legal links">
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <Link
                  href="/privacy-policy"
                  className="text-black/60 hover:text-black transition-colors focus:outline-none focus:text-primary"
                >
                  Privacy Policy
                </Link>
                <span className="text-black/20" aria-hidden="true">|</span>
                <Link
                  href="/terms-conditions"
                  className="text-black/60 hover:text-black transition-colors focus:outline-none focus:text-primary"
                >
                  Terms & Conditions
                </Link>
                <span className="text-black/20" aria-hidden="true">|</span>
                <Link
                  href="/afm-driver/privacy-policy"
                  className="text-black/60 hover:text-black transition-colors focus:outline-none focus:text-primary"
                >
                  AFM Driver Privacy
                </Link>
                <span className="text-black/20" aria-hidden="true">|</span>
                <Link
                  href="/trakom/privacy-policy"
                  className="text-black/60 hover:text-black transition-colors focus:outline-none focus:text-primary"
                >
                  Trakom Privacy
                </Link>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
