"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@iconify/react";

// All testimonials data
const allTestimonials = [
  // DialTM Reviews
  {
    quote: "DialTM is a very safe & secure application with quick scheduling of meetings. Recording feature is great, video and audio quality is excellent. Works smoothly even at slow internet connection - best application for client meetings.",
    name: "Gagan R.",
    company: "G2 Verified Review",
    product: "DialTM",
    avatar: "/images/avatars/male-avatar.svg",
    rating: 5,
  },
  {
    quote: "Excellent Experience with DialTM Video Conferencing. The platform is reliable for our daily standup calls and client presentations. Host controls are intuitive and the AES 256-bit encryption gives us peace of mind.",
    name: "Priya M.",
    company: "IT Services Company",
    product: "DialTM",
    avatar: "/images/avatars/female-avatar.svg",
    rating: 5,
  },
  {
    quote: "No limit on call duration and participants makes DialTM perfect for our webinars. The polling and Q&A features keep our audience engaged throughout.",
    name: "Rahul S.",
    company: "Marketing Agency",
    product: "DialTM",
    avatar: "/images/avatars/male-avatar.svg",
    rating: 5,
  },
  {
    quote: "File sharing during video calls is seamless. We can share audio and video files to make presentations more engaging. Great for training sessions.",
    name: "Meera K.",
    company: "HR Manager",
    product: "DialTM",
    avatar: "/images/avatars/female-avatar.svg",
    rating: 4,
  },
  // AFM Reviews
  {
    quote: "Great way to manage the daily rush. I liked knowing when and how I can get cabs, plan upcoming trips, and cancel or update later. The real-time tracking feature has transformed our employee transport operations.",
    name: "Amit P.",
    company: "App Store Review",
    product: "AFM",
    avatar: "/images/avatars/male-avatar.svg",
    rating: 5,
  },
  {
    quote: "AFM's innovative platform offers real-time tracking, route efficiency, and safety alerts that ensure hassle-free commutes for our employees. The automation has reduced our admin overhead significantly.",
    name: "Sneha K.",
    company: "Enterprise Customer",
    product: "AFM",
    avatar: "/images/avatars/female-avatar.svg",
    rating: 5,
  },
  {
    quote: "The office location shuttle route and metro shuttle location tracking work as expected. The ad hoc spot rental enhancement is exactly what we needed.",
    name: "Ananya S.",
    company: "Facility Manager",
    product: "AFM",
    avatar: "/images/avatars/female-avatar.svg",
    rating: 5,
  },
  {
    quote: "Escort management for night shifts and in-app SOS button gives peace of mind for female employee safety. Live tracking shared with family is a thoughtful feature.",
    name: "Pooja R.",
    company: "Women Safety Coordinator",
    product: "AFM",
    avatar: "/images/avatars/female-avatar.svg",
    rating: 5,
  },
  {
    quote: "50+ pre-built reports covering trip efficiency, cost analysis, vendor performance, and compliance status. Custom dashboards help us make data-driven decisions.",
    name: "Sunil M.",
    company: "Operations Director",
    product: "AFM",
    avatar: "/images/avatars/male-avatar.svg",
    rating: 5,
  },
  // TRAKOM Reviews
  {
    quote: "GPS tracking ensures safety of students by providing real-time updates on school bus location & ETA. RFID helps monitor student boarding and attendance at school. Parents love the peace of mind it provides.",
    name: "Kavitha N.",
    company: "School Administrator",
    product: "TRAKOM",
    avatar: "/images/avatars/female-avatar.svg",
    rating: 5,
  },
  {
    quote: "TRAKOM has revolutionized how we manage school transportation. Parents are happier, drivers are more accountable, and we have complete visibility into every route.",
    name: "Suresh K.",
    company: "Transport Coordinator",
    product: "TRAKOM",
    avatar: "/images/avatars/male-avatar.svg",
    rating: 5,
  },
  {
    quote: "Voice notifications and communication from school through the app has made parent-teacher coordination so much easier. Automated attendance saves hours daily.",
    name: "Lakshmi V.",
    company: "Parent",
    product: "TRAKOM",
    avatar: "/images/avatars/female-avatar.svg",
    rating: 5,
  },
  {
    quote: "The ultimate tracking app that ensures safety and security of kids in transit. We can monitor student bus boarding and deboarding in real-time.",
    name: "Ramesh B.",
    company: "School Principal",
    product: "TRAKOM",
    avatar: "/images/avatars/male-avatar.svg",
    rating: 5,
  },
  // IMPRINT Reviews
  {
    quote: "IMPRINT provides 100% transparency on sales field operations and promotes instant communication. Nearly 90% of processes are automated, improving efficiency and scalability across our teams.",
    name: "Deepak V.",
    company: "Sales Director",
    product: "IMPRINT",
    avatar: "/images/avatars/male-avatar.svg",
    rating: 5,
  },
  {
    quote: "Face Recognition Attendance has eliminated buddy punching completely. The accuracy is impressive and it works even in low light conditions.",
    name: "Harish T.",
    company: "Manufacturing Plant Manager",
    product: "IMPRINT",
    avatar: "/images/avatars/male-avatar.svg",
    rating: 5,
  },
  {
    quote: "30% productivity improvement with automation and paperless work. The mobile app for field force tracking has transformed how we manage our sales team.",
    name: "Nisha G.",
    company: "Regional Sales Manager",
    product: "IMPRINT",
    avatar: "/images/avatars/female-avatar.svg",
    rating: 4,
  },
  // VTMS Reviews
  {
    quote: "Asti Infotech provides the best solution for vehicle tracking. Their Fleet Management Tool VTMS for Logistics & Transportation Companies has excellent fuel monitoring and driver behavior analytics.",
    name: "Rajesh G.",
    company: "Fleet Manager",
    product: "VTMS",
    avatar: "/images/avatars/male-avatar.svg",
    rating: 5,
  },
  {
    quote: "Driver Drowsiness alerts have potentially saved lives. The real-time monitoring of vehicle health and fuel theft detection is incredibly accurate.",
    name: "Vijay K.",
    company: "Logistics Company Owner",
    product: "VTMS",
    avatar: "/images/avatars/male-avatar.svg",
    rating: 5,
  },
  {
    quote: "Complete journey track with analytics helps us optimize routes and reduce fuel costs by 15%. Delivery monitoring has improved customer satisfaction.",
    name: "Santosh P.",
    company: "Supply Chain Manager",
    product: "VTMS",
    avatar: "/images/avatars/male-avatar.svg",
    rating: 5,
  },
  // Video KYC Reviews
  {
    quote: "Video KYC solution helped us accomplish the entire onboarding process in less than 5 minutes. We saved costs of field operations by 92% and reduced customer drop-offs by 25%.",
    name: "Vikram J.",
    company: "Digital Banking Head",
    product: "Video KYC",
    avatar: "/images/avatars/male-avatar.svg",
    rating: 5,
  },
  {
    quote: "End-to-end encryption of sensitive data gives us confidence in compliance. 98% reduction in paper records has streamlined our audit process.",
    name: "Anjali D.",
    company: "Compliance Officer",
    product: "Video KYC",
    avatar: "/images/avatars/female-avatar.svg",
    rating: 5,
  },
  // General Company Reviews
  {
    quote: "A good partnership with Asti Infotech is better than having a huge company. Everyone takes care of their expertise and delivers quality - it allows us to do big things together.",
    name: "Patrick",
    company: "CEO, inno:peak",
    product: "Company",
    avatar: "/images/avatars/male-avatar.svg",
    rating: 5,
  },
  {
    quote: "Their team went the extra mile to make sure they really understood the problem we're trying to solve. The technical depth and product ownership feel like working with an integrated team.",
    name: "Co-Founder",
    company: "Sprive",
    product: "Company",
    avatar: "/images/avatars/male-avatar.svg",
    rating: 5,
  },
  {
    quote: "Most employees have an excellent working experience here. The team creates happier and satisfied clients who consider them as partners in growth.",
    name: "Employee",
    company: "Glassdoor Review",
    product: "Company",
    avatar: "/images/avatars/male-avatar.svg",
    rating: 4,
  },
];

const products = ["All", "DialTM", "AFM", "TRAKOM", "IMPRINT", "VTMS", "Video KYC", "Company"];

const TestimonialsPage = () => {
  const [selectedProduct, setSelectedProduct] = useState("All");

  const filteredTestimonials = selectedProduct === "All" 
    ? allTestimonials 
    : allTestimonials.filter(t => t.product === selectedProduct);

  return (
    <section className="bg-grey min-h-screen pt-28 pb-20">
      <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
        {/* Hero Section */}
        <div className="text-center mb-12">
          {/* Breadcrumb */}
          <nav className="mb-6">
            <ol className="flex items-center justify-center gap-2 text-sm">
              <li>
                <Link href="/" className="text-gray-500 hover:text-gray-900 transition-colors">
                  Home
                </Link>
              </li>
              <li className="text-gray-400">/</li>
              <li>
                <span className="text-gray-900 font-medium">Testimonials</span>
              </li>
            </ol>
          </nav>

          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            What Our Clients Say<span className="text-primary">.</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Real reviews from real customers who have transformed their operations with our solutions.
          </p>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 mt-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">4.6/5</div>
              <div className="text-sm text-gray-500">DialTM Rating (G2)</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">4.8/5</div>
              <div className="text-sm text-gray-500">AFM Rating (G2)</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">4.3/5</div>
              <div className="text-sm text-gray-500">Company Rating (Glassdoor)</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">50+</div>
              <div className="text-sm text-gray-500">Verified Reviews</div>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {products.map((product) => (
            <button
              key={product}
              onClick={() => setSelectedProduct(product)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedProduct === product
                  ? "bg-primary text-white"
                  : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
              }`}
            >
              {product}
            </button>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTestimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow duration-300"
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Icon
                    key={i}
                    icon="mdi:star"
                    className={`w-4 h-4 ${i < testimonial.rating ? "text-yellow-500" : "text-gray-200"}`}
                  />
                ))}
              </div>

              {/* Product Badge */}
              <div className="mb-4">
                <span className="inline-block px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
                  {testimonial.product}
                </span>
              </div>

              {/* Quote */}
              <p className="text-gray-700 text-sm leading-relaxed mb-6">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-100">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    width={40}
                    height={40}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-xs text-gray-500">{testimonial.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center bg-white rounded-2xl p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to Join Our Happy Customers?
          </h2>
          <p className="text-gray-600 mb-6">
            See how our solutions can transform your business operations.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-sm select-none transition-all duration-300 ease-in-out border border-black bg-black text-white hover:bg-white hover:text-black font-medium h-12 pl-5 pr-2 text-sm"
            >
              <span>Request Demo</span>
              <span className="bg-white group-hover:bg-black rounded-sm p-1.5 flex items-center justify-center transition-colors duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#df0a0a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </span>
            </Link>
            <Link
              href="/solutions"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-gray-300 bg-white text-gray-900 hover:border-black font-medium h-12 px-6 text-sm transition-colors"
            >
              Explore Solutions
            </Link>
          </div>
        </div>

        {/* Review Platforms */}
        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500 mb-4">Our products are reviewed on</p>
          <div className="flex justify-center items-center gap-8 opacity-60">
            <span className="text-lg font-semibold text-gray-700">G2</span>
            <span className="text-lg font-semibold text-gray-700">Glassdoor</span>
            <span className="text-lg font-semibold text-gray-700">App Store</span>
            <span className="text-lg font-semibold text-gray-700">Play Store</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsPage;
