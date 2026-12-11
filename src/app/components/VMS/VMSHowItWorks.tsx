"use client";

import React from "react";
import { Icon } from "@iconify/react";

const steps = [
  {
    step: "1",
    icon: "mdi:email-fast",
    title: "Pre-Register",
    description: "Hosts pre-register visitors via web or mobile. Visitors receive confirmation with QR code and directions.",
  },
  {
    step: "2",
    icon: "mdi:qrcode-scan",
    title: "Self Check-In",
    description: "Visitors scan their QR code at the kiosk or enter details manually. Photo capture and document signing happens here.",
  },
  {
    step: "3",
    icon: "mdi:bell-ring",
    title: "Host Notified",
    description: "Host receives instant SMS, email, and app notification. Badge prints automatically at the front desk.",
  },
  {
    step: "4",
    icon: "mdi:handshake",
    title: "Welcome & Meet",
    description: "Visitor receives badge and is directed to waiting area. Host arrives to welcome their guest.",
  },
];

const VMSHowItWorks = () => {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center rounded-md gap-2 bg-primary/5 border border-primary/10 px-4 py-2 mb-6">
            <Icon icon="mdi:gesture-tap" className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">How It Works</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Visitor Check-In in <span className="text-primary">4 Simple Steps</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our seamless visitor management process ensures a professional experience 
            while maintaining complete security and compliance.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-4 gap-6 lg:gap-8">
          {steps.map((item, index) => (
            <div key={index} className="relative">
              {/* Connector Line */}
              {index < 3 && (
                <div className="hidden md:block absolute top-12 left-1/2 w-full h-0.5 bg-gradient-to-r from-primary to-primary/30 z-0" />
              )}

              <div className="relative z-10 text-center">
                <div className="w-24 h-24 mx-auto bg-primary rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-primary/20">
                  <Icon icon={item.icon} className="w-12 h-12 text-white" />
                </div>
                <div className="absolute top-0 right-1/4 w-8 h-8 bg-gray-900 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VMSHowItWorks;
