"use client";
import React from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

interface CaseStudy {
  id: string;
  title: string;
  client: string;
  industry: string;
  challenge: string;
  solution: string;
  results: string[];
  icon: string;
  color: string;
}

const caseStudies: CaseStudy[] = [
  {
    id: "export-council",
    title: "Virtual Exhibition Platform",
    client: "Export Promotion Council for Handicrafts",
    industry: "Government / Trade",
    challenge: "Enabling global exhibitor connections during IHGF Delhi Fair 2020 amidst COVID restrictions.",
    solution: "DialTM",
    results: ["Seamless global connections", "Time-efficient meetings", "Successful virtual fair"],
    icon: "mdi:earth",
    color: "from-blue-500 to-blue-600",
  },
  {
    id: "bpo-company",
    title: "Employee Transport Automation",
    client: "Leading Indian BPO",
    industry: "BPO / IT Services",
    challenge: "High transport costs and security concerns for shift-based employees.",
    solution: "AFM",
    results: ["18% cost reduction", "Enhanced security", "Optimized fleet utilization"],
    icon: "mdi:bus",
    color: "from-green-500 to-green-600",
  },
  {
    id: "school-network",
    title: "Student Safety System",
    client: "Shiksha Valley School",
    industry: "Education",
    challenge: "Ensuring student safety during commute and improving parent-school communication.",
    solution: "TRAKOM",
    results: ["Real-time tracking", "Parent peace of mind", "Reduced incidents"],
    icon: "mdi:school",
    color: "from-purple-500 to-purple-600",
  },
  {
    id: "banking-client",
    title: "Video KYC Implementation",
    client: "Leading Private Bank",
    industry: "Banking & Finance",
    challenge: "Long customer onboarding times and high physical verification costs.",
    solution: "Video KYC",
    results: ["5 min onboarding", "60% cost reduction", "100% compliance"],
    icon: "mdi:bank",
    color: "from-orange-500 to-orange-600",
  },
  {
    id: "logistics-company",
    title: "Fleet Optimization",
    client: "National Logistics Provider",
    industry: "Logistics & Transport",
    challenge: "Poor fleet visibility, fuel theft, and maintenance issues.",
    solution: "VTMS",
    results: ["20% fuel savings", "100% visibility", "Reduced breakdowns"],
    icon: "mdi:truck",
    color: "from-cyan-500 to-cyan-600",
  },
  {
    id: "manufacturing-firm",
    title: "Workforce Management",
    client: "Automotive Manufacturer",
    industry: "Manufacturing",
    challenge: "Managing large workforce across shifts and tracking field service teams.",
    solution: "IMPRINT + AFM",
    results: ["35% productivity gain", "Automated transport", "Real-time tracking"],
    icon: "mdi:factory",
    color: "from-red-500 to-red-600",
  },
];

const CaseStudiesGrid: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
            Client Success Stories
          </h2>
          <p className="text-lg text-black/60 max-w-2xl mx-auto">
            Discover how businesses across industries have transformed their operations with our solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-grey rounded-xl p-6 hover:shadow-xl transition-all duration-300 border border-transparent hover:border-primary/20"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${study.color} flex items-center justify-center mb-4`}>
                <Icon icon={study.icon} className="text-white text-2xl" />
              </div>
              
              <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                {study.industry}
              </span>
              
              <h3 className="text-lg font-bold text-black mt-3 mb-1">
                {study.title}
              </h3>
              <p className="text-sm text-primary font-medium mb-3">
                {study.client}
              </p>
              
              <p className="text-black/60 text-sm mb-4">
                {study.challenge}
              </p>
              
              <div className="border-t border-gray-200 pt-4 mt-4">
                <p className="text-xs text-black/50 mb-2">Solution Used</p>
                <p className="text-sm font-medium text-black mb-3">{study.solution}</p>
                
                <p className="text-xs text-black/50 mb-2">Key Results</p>
                <ul className="space-y-1">
                  {study.results.map((result, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-black/70">
                      <Icon icon="mdi:check-circle" className="text-green-500 flex-shrink-0" />
                      {result}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <h3 className="text-2xl font-bold text-black mb-4">
            Ready to Write Your Success Story?
          </h3>
          <p className="text-black/60 mb-6 max-w-xl mx-auto">
            Connect with our team to discover how our solutions can transform your business.
          </p>
          <Link
            href="/contact"
            className="group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-sm select-none transition-all duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 border border-black bg-black text-white hover:bg-white hover:text-black font-medium h-10 pl-4 pr-1.5 text-sm"
          >
            Get Started
            <span className="bg-white group-hover:bg-black rounded-sm p-1.5 flex items-center justify-center transition-colors duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#df0a0a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default CaseStudiesGrid;
