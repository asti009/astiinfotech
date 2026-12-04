import React from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";

const ContactInfo = () => {
  return (
    <section className="bg-white py-16">
      <div className="container mx-auto px-4 lg:max-w-5xl">
        {/* Info Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Email Card */}
          <div className="flex items-start gap-5 p-6 bg-gray-50 rounded-2xl">
            <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
              <Icon icon="mdi:email-outline" className="w-7 h-7 text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Email Us</h3>
              <p className="text-gray-500 text-sm mb-3">
                Feel free to contact us, we'll respond promptly
              </p>
              <Link
                href="mailto:info@astiinfotech.com"
                className="text-primary font-medium hover:underline"
              >
                info@astiinfotech.com
              </Link>
            </div>
          </div>

          {/* Address Card */}
          <div className="flex items-start gap-5 p-6 bg-gray-50 rounded-2xl">
            <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
              <Icon icon="mdi:map-marker-outline" className="w-7 h-7 text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Office Address</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Ground Floor, Sri Varu Plaza,<br />
                Hustle Hub 1905, 1779, 19th Main Rd,<br />
                1st Sector, HSR Layout,<br />
                Bengaluru, Karnataka 560102
              </p>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="rounded-2xl overflow-hidden border border-gray-100">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.0088098839675!2d77.6376!3d12.9121!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae149d1c0a3bcd%3A0x1234567890abcdef!2sHSR%20Layout%2C%20Bengaluru%2C%20Karnataka%20560102!5e0!3m2!1sen!2sin!4v1699999999999!5m2!1sen!2sin"
            width="100%"
            height="400"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full"
            title="Asti Infotech Office Location"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;
