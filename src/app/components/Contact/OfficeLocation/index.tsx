import React from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";

const Location = () => {
  return (
    <section className="bg-gray-900 py-16 lg:py-24">
      <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-sm font-medium text-primary uppercase tracking-widest">
            Our Office
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-4">
            Visit Us
          </h2>
        </div>

        {/* Single Office Location */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 lg:p-10">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Left - Address Info */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                  <Icon icon="mdi:office-building-marker" className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Bengaluru Office</h3>
                  <span className="text-sm text-white/50">Headquarters</span>
                </div>
              </div>

              <p className="text-white/70 leading-relaxed mb-6">
                Ground Floor, Sri Varu Plaza,<br />
                Hustle Hub 1905, 1779,<br />
                19th Main Rd, 1st Sector,<br />
                HSR Layout, Bengaluru,<br />
                Karnataka 560102
              </p>

              <div className="space-y-3">
                <Link
                  href="mailto:info@astiinfotech.com"
                  className="flex items-center gap-3 text-white hover:text-primary transition-colors group"
                >
                  <Icon icon="mdi:email-outline" className="w-5 h-5 text-white/50 group-hover:text-primary" />
                  <span>info@astiinfotech.com</span>
                </Link>
                <Link
                  href="tel:+919876543210"
                  className="flex items-center gap-3 text-white hover:text-primary transition-colors group"
                >
                  <Icon icon="mdi:phone-outline" className="w-5 h-5 text-white/50 group-hover:text-primary" />
                  <span>+91 98765 43210</span>
                </Link>
              </div>
            </div>

            {/* Right - Map or Directions */}
            <div className="relative">
              <div className="aspect-[4/3] bg-white/5 rounded-xl overflow-hidden border border-white/10">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.0088098839675!2d77.6376!3d12.9121!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU0JzQzLjYiTiA3N8KwMzgnMTUuNCJF!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                ></iframe>
              </div>
              <Link
                href="https://maps.google.com/?q=HSR+Layout+Bengaluru+Karnataka+560102"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-4 right-4 inline-flex items-center gap-2 bg-white text-gray-900 px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary hover:text-white transition-colors"
              >
                <Icon icon="mdi:directions" className="w-4 h-4" />
                Get Directions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
