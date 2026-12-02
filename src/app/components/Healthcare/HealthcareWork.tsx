"use client";

import Link from "next/link";
import Image from "next/image";

const caseStudies = [
  {
    title: "AI-Assisted Dental Treatment Planning",
    description: "Built an AI-powered platform that improved treatment planning efficiency by 35% for dental professionals.",
    image: "/images/ServiceDetail/HealthAppImage.png",
    tags: ["AI/ML", "Healthcare", "Platform"],
  },
  {
    title: "Diabetes Care Mobile Apps",
    description: "Developed connected mobile applications for nurses, children, and parents in a comprehensive diabetes-care platform.",
    image: "/images/ServiceDetail/HealthAppImage.png",
    tags: ["Mobile", "IoT", "Patient Care"],
  },
  {
    title: "Healthcare Portal Modernization",
    description: "Modernized legacy healthcare portal achieving 40% reduction in doctor onboarding time and improved user experience.",
    image: "/images/ServiceDetail/HealthAppImage.png",
    tags: ["Modernization", "UX", "Portal"],
  },
];

const HealthcareWork = () => {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-2 h-2 rounded-full bg-primary" />
              <span className="text-sm font-medium text-gray-500 tracking-wider uppercase">
                Work
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Healthcare Engineering in Practice
            </h2>
            <p className="text-lg text-gray-600 mt-4 max-w-2xl">
              See how our healthcare engineering services support faster clinical workflows, better digital experiences, and platforms built around patients and care teams.
            </p>
          </div>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
          >
            View all
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        {/* Case Studies Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {caseStudies.map((study, index) => (
            <div
              key={index}
              className="group bg-gray-50 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={study.image}
                  alt={study.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {study.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="text-xs font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                  {study.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {study.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HealthcareWork;
