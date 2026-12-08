"use client";

import React from "react";
import { Icon } from "@iconify/react";

const rfidFeatures = [
  {
    icon: "mdi:card-account-details",
    title: "RFID Card Scanning",
    description: "Students tap their RFID cards when boarding and alighting the bus for automatic attendance recording.",
  },
  {
    icon: "mdi:bell-ring",
    title: "Instant Parent Alerts",
    description: "Parents receive real-time SMS and push notifications the moment their child boards or exits the bus.",
  },
  {
    icon: "mdi:shield-check",
    title: "Anti-Proxy System",
    description: "Prevents proxy attendance with photo verification and unique card binding to each student.",
  },
  {
    icon: "mdi:clock-check",
    title: "Timestamped Records",
    description: "Every scan is timestamped with GPS location for complete audit trail and accountability.",
  },
  {
    icon: "mdi:chart-timeline-variant",
    title: "Attendance Analytics",
    description: "Comprehensive reports on attendance patterns, late arrivals, and absenteeism trends.",
  },
  {
    icon: "mdi:wifi-off",
    title: "Offline Capability",
    description: "Works without internet connectivity and syncs data automatically when connection is restored.",
  },
];

const benefits = [
  { stat: "99.9%", label: "Attendance Accuracy" },
  { stat: "<1 sec", label: "Scan Time" },
  { stat: "Zero", label: "Manual Errors" },
  { stat: "Real-time", label: "Parent Updates" },
];

const TRAKOMRfidAttendance = () => {
  return (
    <section id="rfid-attendance" className="bg-gradient-to-b from-white to-gray-50 py-20 lg:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center rounded-md gap-2 bg-primary/10 border border-primary/20 px-4 py-2 mb-6">
            <Icon icon="mdi:card-account-details" className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">RFID Technology</span>
            <span className="px-1.5 py-0.5 text-[10px] font-bold bg-primary text-white rounded uppercase tracking-wide ml-1">
              NEW
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            RFID Attendance <span className="text-primary">Management</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Automate student attendance with contactless RFID technology. Eliminate manual roll calls, 
            prevent proxy attendance, and keep parents informed in real-time.
          </p>
        </div>

        {/* Benefits Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border border-gray-100 p-6 text-center shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">{benefit.stat}</div>
              <div className="text-sm text-gray-600">{benefit.label}</div>
            </div>
          ))}
        </div>

        {/* How It Works */}
        <div className="bg-white rounded-3xl border border-gray-100 p-8 lg:p-12 mb-16 shadow-sm">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">How RFID Attendance Works</h3>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: "1", icon: "mdi:card-account-details", title: "Student Taps Card", desc: "RFID card is tapped on the bus reader" },
              { step: "2", icon: "mdi:check-circle", title: "Instant Verification", desc: "System verifies student identity in <1 second" },
              { step: "3", icon: "mdi:cloud-upload", title: "Data Synced", desc: "Attendance record sent to cloud with timestamp" },
              { step: "4", icon: "mdi:bell-ring", title: "Parent Notified", desc: "SMS/Push notification sent to parents" },
            ].map((item, index) => (
              <div key={index} className="relative text-center">
                {/* Connector Line */}
                {index < 3 && (
                  <div className="hidden md:block absolute top-10 left-1/2 w-full h-0.5 bg-gradient-to-r from-primary to-primary/50 z-0" />
                )}
                
                <div className="relative z-10">
                  <div className="w-20 h-20 mx-auto bg-primary rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-primary/20">
                    <Icon icon={item.icon} className="w-10 h-10 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-gray-900 rounded-full flex items-center justify-center text-white font-bold text-sm left-1/2 transform -translate-x-1/2 md:left-auto md:translate-x-0 md:right-1/4">
                    {item.step}
                  </div>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">{item.title}</h4>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rfidFeatures.map((feature, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-xl hover:border-primary/20 transition-all duration-300"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <Icon icon={feature.icon} className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

       
      </div>
    </section>
  );
};

export default TRAKOMRfidAttendance;
