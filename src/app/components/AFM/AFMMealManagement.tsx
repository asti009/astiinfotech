"use client";

import React from "react";
import { Icon } from "@iconify/react";

const mealFeatures = [
  {
    icon: "mdi:food-apple",
    title: "Pre-Order Meals",
    description: "Employees can pre-order meals through the app, selecting from daily menus with dietary preferences.",
  },
  {
    icon: "mdi:qrcode-scan",
    title: "QR Code Verification",
    description: "Scan QR codes at the cafeteria for quick meal verification and automatic deduction.",
  },
  {
    icon: "mdi:calendar-month",
    title: "Meal Planning",
    description: "Weekly and monthly meal planning with customizable menus and portion control.",
  },
  {
    icon: "mdi:chart-bar",
    title: "Consumption Analytics",
    description: "Track meal consumption patterns, food wastage, and optimize catering quantities.",
  },
  {
    icon: "mdi:cash-multiple",
    title: "Cost Management",
    description: "Automated billing, subsidy management, and integration with payroll systems.",
  },
  {
    icon: "mdi:leaf",
    title: "Dietary Preferences",
    description: "Support for vegetarian, vegan, allergies, and special dietary requirements.",
  },
];

const stats = [
  { stat: "30%", label: "Reduced Food Waste" },
  { stat: "Zero", label: "Manual Tracking" },
  { stat: "Real-time", label: "Consumption Data" },
  { stat: "100%", label: "Billing Accuracy" },
];

const AFMMealManagement = () => {
  return (
    <section id="meal-management" className="bg-gradient-to-b from-gray-50 to-white py-20 lg:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center rounded-md gap-2 bg-primary/10 border border-primary/20 px-4 py-2 mb-6">
            <Icon icon="mdi:silverware-fork-knife" className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Smart Cafeteria</span>
            <span className="px-1.5 py-0.5 text-[10px] font-bold bg-primary text-white rounded uppercase tracking-wide ml-1">
              NEW
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Automated Meal <span className="text-primary">Management</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Streamline workplace meal services with digital ordering, automated tracking, and consumption analytics. 
            Reduce food waste and simplify cafeteria operations.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border border-gray-100 p-6 text-center shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">{item.stat}</div>
              <div className="text-sm text-gray-600">{item.label}</div>
            </div>
          ))}
        </div>

        {/* How It Works */}
        <div className="bg-white rounded-3xl border border-gray-100 p-8 lg:p-12 mb-16 shadow-sm">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">How Meal Management Works</h3>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: "1", icon: "mdi:cellphone-check", title: "Employee Orders", desc: "Pre-order meals via mobile app" },
              { step: "2", icon: "mdi:chef-hat", title: "Kitchen Prepares", desc: "Accurate meal count sent to kitchen" },
              { step: "3", icon: "mdi:qrcode-scan", title: "QR Verification", desc: "Scan QR at cafeteria counter" },
              { step: "4", icon: "mdi:receipt", title: "Auto Billing", desc: "Automatic deduction & reporting" },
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
          {mealFeatures.map((feature, index) => (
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

        {/* Benefits Banner */}
        <div className="mt-16 bg-gradient-to-r from-primary/5 to-primary/10 rounded-3xl p-8 lg:p-10 border border-primary/10">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Benefits for Your Workplace
              </h3>
              <ul className="space-y-3">
                {[
                  "Eliminate paper-based meal coupons",
                  "Reduce food wastage with accurate forecasting",
                  "Provide employees choice and flexibility",
                  "Automate vendor billing and settlements",
                  "Get insights into employee preferences",
                ].map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Icon icon="mdi:check-circle" className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-48 h-48 bg-primary/20 rounded-full flex items-center justify-center">
                  <div className="w-36 h-36 bg-primary/30 rounded-full flex items-center justify-center">
                    <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center">
                      <Icon icon="mdi:silverware-variant" className="w-12 h-12 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AFMMealManagement;
