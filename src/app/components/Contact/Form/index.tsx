"use client"
import React from "react";
import Image from "next/image";
import { useState, useEffect } from "react";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    projectname: "",
    email: "",
    phone: "",
    Project: "",
    Message: ""
  });
  const [showThanks, setShowThanks] = useState(false);
  const [loader, setLoader] = useState(false);
  const [isFormValid, setIsFormValid] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  // Web3Forms Access Key from environment variable
  const WEB3FORMS_ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "d8827f6f-0a48-4e3a-9b79-b53c7c0c3dca";

  useEffect(() => {
    // Check if required fields are filled
    const requiredFields = ['name', 'email', 'Project', 'Message'];
    const isValid = requiredFields.every((field) => formData[field as keyof typeof formData].trim() !== "");
    setIsFormValid(isValid);
  }, [formData]);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string): boolean => {
    if (!phone) return true; // Phone is optional
    const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
    return phoneRegex.test(phone);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
    
    // Clear field error when user starts typing
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    }
    setError("");
  };

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};

    if (!formData.name.trim()) {
      errors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      errors.email = "Email is required";
    } else if (!validateEmail(formData.email)) {
      errors.email = "Please enter a valid email address";
    }

    if (formData.phone && !validatePhone(formData.phone)) {
      errors.phone = "Please enter a valid phone number";
    }

    if (!formData.Project) {
      errors.Project = "Please select a project type";
    }

    if (!formData.Message.trim()) {
      errors.Message = "Message is required";
    } else if (formData.Message.trim().length < 10) {
      errors.Message = "Message must be at least 10 characters";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const reset = () => {
    setFormData({
      name: "",
      projectname: "",
      email: "",
      phone: "",
      Project: "",
      Message: ""
    });
    setFieldErrors({});
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Check for bot (honeypot)
    const form = e.currentTarget;
    const botField = form.querySelector('input[name="botcheck"]') as HTMLInputElement;
    if (botField && botField.value) {
      // Bot detected, silently fail
      console.log("Bot detected");
      return;
    }

    if (!validateForm()) {
      setError("Please fix the errors above");
      return;
    }

    setLoader(true);
    setError("");

    const data = {
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: `New Contact Form Submission${formData.projectname ? ` - ${formData.projectname}` : ''}`,
      from_name: "Asti Infotech Website",
      name: formData.name,
      email: formData.email,
      phone: formData.phone || "Not provided",
      project_name: formData.projectname || "Not specified",
      project_type: formData.Project,
      message: formData.Message,
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (result.success) {
        setShowThanks(true);
        reset();

        setTimeout(() => {
          setShowThanks(false);
        }, 5000);
      } else {
        console.error("Web3Forms error:", result);
        setError(result.message || "Something went wrong. Please try again.");
      }
    } catch (err) {
      console.error("Form submission error:", err);
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoader(false);
    }
  };

  return (
    <section className="bg-white pb-24 !pt-0">
      <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
        <div className="grid md:grid-cols-12 grid-cols-1 gap-8">
          <div className="col-span-6 md:pt-12 pt-0 relative">
            <h2 className="max-w-72 text-[40px] leading-[3rem] font-bold mb-9">Get A Quote</h2>
            <form onSubmit={handleSubmit} className="flex flex-wrap w-full m-auto justify-between">
              {/* Honeypot field for spam protection - hidden from users */}
              <input 
                type="text" 
                name="botcheck" 
                className="hidden" 
                style={{ display: 'none', position: 'absolute', left: '-9999px' }}
                tabIndex={-1}
                autoComplete="off"
              />
              
              <div className="sm:flex gap-3 w-full">
                <div className="mx-0 my-2.5 flex-1">
                  <label
                    htmlFor="name"
                    className="pb-3 inline-block text-base"
                  >
                    Your Name<span className="text-red-500">*</span>
                  </label>
                  <input
                    id='name'
                    type='text'
                    name='name'
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className={`w-full text-base px-4 rounded-md py-2.5 border-solid border transition-all duration-500 focus:border-primary focus:outline-0 ${
                      fieldErrors.name ? 'border-red-500' : 'border-border'
                    }`}
                  />
                  {fieldErrors.name && (
                    <p className="text-red-500 text-sm mt-1">{fieldErrors.name}</p>
                  )}
                </div>
                <div className="mx-0 my-2.5 flex-1">
                  <label
                    htmlFor="projectname"
                    className="pb-3 inline-block text-base"
                  >
                    Company/Project Name
                  </label>
                  <input
                    id='projectname'
                    type='text'
                    name='projectname'
                    value={formData.projectname}
                    onChange={handleChange}
                    placeholder="Your Company"
                    className="w-full text-base px-4 py-2.5 rounded-md border-border border-solid border transition-all duration-500 focus:border-primary focus:outline-0"
                  />
                </div>
              </div>

              <div className="sm:flex gap-3 w-full">
                <div className="mx-0 my-2.5 flex-1">
                  <label
                    htmlFor="email"
                    className="pb-3 inline-block text-base"
                  >
                    Email Address<span className="text-red-500">*</span>
                  </label>
                  <input
                    id='email'
                    type='email'
                    name='email'
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className={`w-full text-base px-4 py-2.5 rounded-md border-solid border transition-all duration-500 focus:border-primary focus:outline-0 ${
                      fieldErrors.email ? 'border-red-500' : 'border-border'
                    }`}
                  />
                  {fieldErrors.email && (
                    <p className="text-red-500 text-sm mt-1">{fieldErrors.email}</p>
                  )}
                </div>
                <div className="mx-0 my-2.5 flex-1">
                  <label
                    htmlFor="phone"
                    className="pb-3 inline-block text-base"
                  >
                    Phone Number
                  </label>
                  <input
                    id='phone'
                    type='tel'
                    name='phone'
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className={`w-full text-base px-4 py-2.5 rounded-md border-solid border transition-all duration-500 focus:border-primary focus:outline-0 ${
                      fieldErrors.phone ? 'border-red-500' : 'border-border'
                    }`}
                  />
                  {fieldErrors.phone && (
                    <p className="text-red-500 text-sm mt-1">{fieldErrors.phone}</p>
                  )}
                </div>
              </div>

              <div className="w-full mx-0 my-2.5">
                <label
                  htmlFor="Project"
                  className="pb-3 inline-block text-base"
                >
                  Project Type<span className="text-red-500">*</span>
                </label>
                <select 
                  name="Project"
                  id="Project"
                  value={formData.Project}
                  onChange={handleChange}
                  className={`w-full text-base px-4 py-2.5 rounded-md border-solid border transition-all duration-500 focus:border-primary focus:outline-0 ${
                    fieldErrors.Project ? 'border-red-500' : 'border-border'
                  }`}
                >
                  <option value="">Choose the type of project</option>
                  <option value="Fleet Management">Fleet Management</option>
                  <option value="Employee Transport">Employee Transport</option>
                  <option value="School Bus Tracking">School Bus Tracking</option>
                  <option value="Workspace Management">Workspace Management</option>
                  <option value="Custom Software Development">Custom Software Development</option>
                  <option value="Mobile App Development">Mobile App Development</option>
                  <option value="Web Development">Web Development</option>
                  <option value="AI/ML Solutions">AI/ML Solutions</option>
                  <option value="Consulting">Consulting</option>
                  <option value="Other">Other</option>
                </select>
                {fieldErrors.Project && (
                  <p className="text-red-500 text-sm mt-1">{fieldErrors.Project}</p>
                )}
              </div>

              <div className="w-full mx-0 my-2.5">
                <label
                  htmlFor="Message"
                  className="text-base inline-block pb-3"
                >
                  Message<span className="text-red-500">*</span>
                </label>
                <textarea
                  id='Message'
                  name='Message'
                  value={formData.Message}
                  onChange={handleChange}
                  rows={4}
                  placeholder='Tell us about your project requirements...'
                  className={`w-full border px-4 py-3 focus:outline-hidden bg-white rounded-md focus:border-primary transition-all duration-500 ${
                    fieldErrors.Message ? 'border-red-500' : 'border-border'
                  }`}
                />
                {fieldErrors.Message && (
                  <p className="text-red-500 text-sm mt-1">{fieldErrors.Message}</p>
                )}
              </div>

              {/* Error Message */}
              {error && (
                <div className="w-full my-2 p-3 bg-red-50 border border-red-200 rounded-md flex items-center gap-2">
                  <svg className="w-5 h-5 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-red-600 text-sm">{error}</span>
                </div>
              )}

              <div className="mx-0 my-2.5 w-full">
                <button
                  type="submit"
                  disabled={!isFormValid || loader}
                  className={`border leading-none px-6 text-lg font-medium py-4 rounded-md flex items-center gap-2 transition-all duration-300
                    ${!isFormValid || loader 
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed border-gray-300' 
                      : 'bg-primary border-primary text-white hover:bg-transparent hover:text-primary cursor-pointer'
                    }`}
                >
                  {loader ? (
                    <>
                      Submitting...
                      <div className="w-4 h-4 rounded-full animate-spin border-2 border-solid border-white border-t-transparent"></div>
                    </>
                  ) : (
                    'Submit Request'
                  )}
                </button>
              </div>
            </form>

            {/* Success Message */}
            {showThanks && (
              <div className="text-white bg-green-500 rounded-lg px-4 py-3 text-base mt-4 flex items-center gap-2 animate-fade-in">
                <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Thank you! Your request has been submitted successfully. We&apos;ll get back to you soon.</span>
              </div>
            )}
          </div>
          <div className="col-span-6">
            <Image
              src="/images/contact-page/contact.webp"
              alt="Contact Asti Infotech"
              width={1300}
              height={800}
              quality={100}
              style={{ width: "100%", height: "auto" }}
              className="rounded-md"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
