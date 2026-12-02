"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import Image from "next/image";

const processSteps = [
  {
    number: "1",
    text: "We review your brief within one business day",
  },
  {
    number: "2",
    text: "A call with a solution architect",
  },
  {
    number: "3",
    text: "A proposal with scope, team and timeline",
  },
];

const ContactHero = () => {
  const [formData, setFormData] = useState({
    requirement: "",
    expectations: "",
    companyName: "",
    fullName: "",
    email: "",
    phone: "",
    country: "",
  });
  const [file, setFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.size > 20 * 1024 * 1024) {
        alert("File size must be less than 20MB");
        return;
      }
      setFile(selectedFile);
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.requirement) newErrors.requirement = "Requirement is required";
    if (!formData.fullName) newErrors.fullName = "Full name is required";
    if (!formData.email) newErrors.email = "Email is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);

    try {
      const response = await fetch("https://formsubmit.co/ajax/info@astiinfotech.com", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          Requirement: formData.requirement,
          Expectations: formData.expectations,
          "Company Name": formData.companyName,
          "Full Name": formData.fullName,
          Email: formData.email,
          Phone: formData.phone,
          Country: formData.country,
          "File Attached": file ? file.name : "No file",
        }),
      });

      const data = await response.json();
      if (data.success) {
        setSubmitted(true);
        setFormData({
          requirement: "",
          expectations: "",
          companyName: "",
          fullName: "",
          email: "",
          phone: "",
          country: "",
        });
        setFile(null);
      }
    } catch (error) {
      console.error("Form submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="bg-white min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 pt-28 lg:pt-36 pb-20 lg:pb-28">
          {/* Left Side - Content */}
          <div className="lg:pr-8">
            {/* Label */}
            <div className="flex items-center gap-2 mb-8">
              <span className="w-2 h-2 rounded-full bg-primary"></span>
              <span className="text-sm font-medium text-primary uppercase tracking-wide">Contact</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-gray-900 leading-tight mb-6">
              Turn your Vision<br />
              into <span className="text-primary">Production-<br />grade Reality</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg text-gray-500 mb-12 max-w-md">
              Share your requirements and let's build something that scales.
            </p>

            {/* Process Steps */}
            <div className="space-y-6 mb-16">
              {processSteps.map((step, index) => (
                <div key={index} className="flex items-start gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-sm font-medium text-gray-500">
                    {step.number}
                  </span>
                  <span className="text-gray-700 pt-1">{step.text}</span>
                </div>
              ))}
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <Link
                href="mailto:info@astiinfotech.com"
                className="text-gray-900 font-medium hover:text-primary transition-colors block"
              >
                info@astiinfotech.com
              </Link>
              <p className="text-gray-500 text-sm">
                Ahmedabad · Bangalore · Pune
              </p>
              <div className="flex items-center gap-1 text-sm">
                <Icon icon="mdi:star" className="w-4 h-4 text-yellow-500" />
                <span className="text-gray-700 font-medium">4.9</span>
                <span className="text-gray-500">on Clutch</span>
              </div>
            </div>

            {/* Decorative Image */}
            <div className="mt-12 relative">
              <div className="w-48 h-32 relative">
                <svg viewBox="0 0 200 100" className="w-full h-full">
                  <defs>
                    <linearGradient id="dotGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#950404" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#950404" stopOpacity="0.3" />
                    </linearGradient>
                  </defs>
                  {/* Generate scattered dots */}
                  {Array.from({ length: 150 }).map((_, i) => {
                    const x = 20 + Math.random() * 160;
                    const y = 10 + Math.random() * 80;
                    const r = 1 + Math.random() * 2;
                    const opacity = 0.3 + Math.random() * 0.7;
                    return (
                      <circle
                        key={i}
                        cx={x}
                        cy={y}
                        r={r}
                        fill="#950404"
                        opacity={opacity}
                      />
                    );
                  })}
                </svg>
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="lg:pl-8">
            {submitted ? (
              <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon icon="mdi:check-circle" className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Thank you for reaching out!</h3>
                <p className="text-gray-600">We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">
                  Tell Us How We Can Help
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Requirement Dropdown */}
                  <div>
                    <label htmlFor="requirement" className="block text-sm font-medium text-gray-700 mb-2">
                      Requirement
                    </label>
                    <select
                      id="requirement"
                      name="requirement"
                      value={formData.requirement}
                      onChange={handleChange}
                      className={`w-full px-4 py-3.5 border ${errors.requirement ? 'border-primary' : 'border-gray-200'} rounded-lg text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors appearance-none cursor-pointer`}
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236b7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "right 12px center",
                        backgroundSize: "20px",
                      }}
                    >
                      <option value=""></option>
                      <option value="Fleet Management Solution">Fleet Management Solution</option>
                      <option value="Field Force Tracking">Field Force Tracking</option>
                      <option value="Video KYC Solution">Video KYC Solution</option>
                      <option value="Custom Software Development">Custom Software Development</option>
                      <option value="Mobile App Development">Mobile App Development</option>
                      <option value="Web Application Development">Web Application Development</option>
                      <option value="AI/ML Solution">AI/ML Solution</option>
                      <option value="Technology Consulting">Technology Consulting</option>
                      <option value="Staff Augmentation">Staff Augmentation</option>
                      <option value="Other">Other</option>
                    </select>
                    {errors.requirement && (
                      <p className="mt-1 text-sm text-primary">{errors.requirement}</p>
                    )}
                  </div>

                  {/* Write your expectations */}
                  <div>
                    <label htmlFor="expectations" className="block text-sm font-medium text-gray-700 mb-2">
                      Write your expectations
                    </label>
                    <textarea
                      id="expectations"
                      name="expectations"
                      value={formData.expectations}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors resize-none"
                      placeholder=""
                    />
                  </div>

                  {/* Company Name & Full Name */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="companyName" className="block text-sm font-medium text-gray-700 mb-2">
                        Company Name
                      </label>
                      <input
                        type="text"
                        id="companyName"
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleChange}
                        className="w-full px-4 py-3.5 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        className={`w-full px-4 py-3.5 border ${errors.fullName ? 'border-primary' : 'border-gray-200'} rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors`}
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-sm text-primary">{errors.fullName}</p>
                      )}
                    </div>
                  </div>

                  {/* Email & Phone */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full px-4 py-3.5 border ${errors.email ? 'border-primary' : 'border-gray-200'} rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors`}
                      />
                      {errors.email && (
                        <p className="mt-1 text-sm text-primary">{errors.email}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3.5 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                      />
                    </div>
                  </div>

                  {/* Country */}
                  <div>
                    <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-2">
                      Country
                    </label>
                    <select
                      id="country"
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 border border-gray-200 rounded-lg text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors appearance-none cursor-pointer"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236b7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "right 12px center",
                        backgroundSize: "20px",
                      }}
                    >
                      <option value=""></option>
                      <option value="India">India</option>
                      <option value="United States">United States</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="Canada">Canada</option>
                      <option value="Australia">Australia</option>
                      <option value="Germany">Germany</option>
                      <option value="France">France</option>
                      <option value="Singapore">Singapore</option>
                      <option value="UAE">UAE</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  {/* File Upload */}
                  <div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      onChange={handleFileChange}
                      accept=".pdf,.png,.jpg,.jpeg"
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full py-6 border border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center hover:border-gray-400 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-2 text-primary">
                        <Icon icon="mdi:paperclip" className="w-5 h-5" />
                        <span className="font-medium">Choose file (20MB max)</span>
                      </div>
                      <span className="text-sm text-gray-400 mt-1">
                        {file ? file.name : "format (pdf, png, jpg)"}
                      </span>
                    </button>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-lg select-none transition-all duration-300 ease-in-out bg-gray-900 text-white hover:bg-gray-800 font-medium h-14 px-8 text-base disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </>
                    )}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactHero;
