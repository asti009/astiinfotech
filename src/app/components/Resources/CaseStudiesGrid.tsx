"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { motion, AnimatePresence } from "framer-motion";

interface CaseStudy {
  id: string;
  title: string;
  client: string;
  industry: string;
  challenge: string;
  challengeDetails: string[];
  solution: string;
  solutionDetails: string[];
  results: string[];
  product: string;
  icon: string;
}

const caseStudies: CaseStudy[] = [
  // Case Study 1 - Company A (Leading NBFC)
  {
    id: "case-study-1",
    title: "Field Force Visibility & Portfolio Management",
    client: "Company A - Leading NBFC in India",
    industry: "Banks & NBFCs",
    challenge: "Poor visibility on ISP portfolio tagging and activities with manual expense management.",
    challengeDetails: [
      "Poor visibility on ISP portfolio tagging and activities",
      "Manual travel expense management",
      "Time-consuming market insight & record management",
      "Absence of knowledge base & analytics for better planning & policies",
      "No visibility of the leadership board, KRA, performance matrix and incentives plans"
    ],
    solution: "Real-time visibility on agents with portfolio mapping, auto travel reimbursement, and leadership dashboards.",
    solutionDetails: [
      "Real-time visibility on agents. Monitoring of tasks planned with specific issues and their status",
      "Portfolio mapping of each ISP to the respective store and reporting of visit recording with Geo-tags",
      "Auto travel reimbursement on actual kms traveled. Hassle-free, stress-free, error-free expense management",
      "Knowledge base to aid agents in real-time with relevant videos and documents",
      "Broadcast messages & notice to all the agents",
      "Leadership view with performance analysis and trends",
      "Digital data collection for market insights"
    ],
    results: ["Real-time Visibility", "Auto Expenses", "Leadership Dashboard"],
    product: "IMPRINT",
    icon: "mdi:bank",
  },
  // Case Study 2 - Company B (Indian NBFC - Replaced previous solution)
  {
    id: "case-study-2",
    title: "Replacing Unreliable Tracking Solution",
    client: "Company B - Indian NBFC",
    industry: "Banks & NBFCs",
    challenge: "Unreliable tracking with inaccurate km estimation and no option for beat and appointment scheduling.",
    challengeDetails: [
      "Unreliable tracking with inaccurate estimation of total kilometers travelled by each field agent",
      "No option for beat and appointment scheduling",
      "Unable to collect & upload data digitally",
      "No knowledge base to help with policy making and client-specific planning"
    ],
    solution: "Real-time visibility with accurate tracking, appointment planner, digital data collection, and knowledge base.",
    solutionDetails: [
      "Real-time visibility on agents' actual location helps in immediate allocation of next assignment and saves coordination time",
      "Auto travel reimbursement on actual kms traveled make life easy and hassle-free",
      "Knowledge base to help agents in real-time for videos and documents",
      "Broadcast messages & notice to all the agents",
      "Appointment & job planner for agents",
      "Digital data collection for market insights"
    ],
    results: ["Accurate Tracking", "Job Planner", "Digital Data Collection"],
    product: "IMPRINT",
    icon: "mdi:map-marker-radius",
  },
  // Case Study 3 - Company C (Leading Bank - Loan Vertical)
  {
    id: "case-study-3",
    title: "Loan Vertical Field Operations",
    client: "Company C - Leading Bank in India",
    industry: "Banks & NBFCs",
    challenge: "Poor visibility on agents with time-consuming document collection and tedious manual attendance.",
    challengeDetails: [
      "Poor visibility on agents and their activities",
      "Time consuming processes including document collection & address verification for applicants",
      "No option for digital data upload for applicants",
      "Overburdened agents & dissatisfied customers",
      "Tedious manual attendance & travel expenses management",
      "Inefficient job scheduling & task planning"
    ],
    solution: "Real-time field force management with digital documentation, efficient attendance, and accurate expense calculation.",
    solutionDetails: [
      "Real-time, efficient field force management",
      "Data collection through dynamic form: digital documentation reduces costs, minimizes errors and saves hours of man efforts",
      "Efficient attendance management through application based check-in/out",
      "Accurate expense calculation & travel reimbursement based on actual kms traveled",
      "Enhanced productivity & customer satisfaction"
    ],
    results: ["Digital Documentation", "Efficient Attendance", "Happy Customers"],
    product: "IMPRINT",
    icon: "mdi:file-document-check",
  },
  // Case Study 4 - Company D (Leading Diagnostics Lab)
  {
    id: "case-study-4",
    title: "Phlebotomist Management System",
    client: "Company D - Leading Diagnostics Lab in India",
    industry: "Healthcare",
    challenge: "Poor visibility on agents' location for new assignment with long customer response time.",
    challengeDetails: [
      "Poor visibility on agents' location for new assignment",
      "Inability to broadcast any information to all the phlebotomists in one go",
      "Dissatisfied customers owing to long response time",
      "Absence of travel expense & leave management",
      "No option for sample collection planner"
    ],
    solution: "Efficient appointment distribution with location-based task assignment and real-time collection management.",
    solutionDetails: [
      "Efficient managing and distribution of appointments among Phlebotomists",
      "Location-based task assignment to Phlebotomists",
      "Collection management helps the Phlebotomists to update all payments received by them",
      "Admin/Manager can easily broadcast any information thereby saving time & preventing delays",
      "Phlebotomist can fill the dynamic form assigned to them and update all details in real time",
      "HR/Admin have the complete record of leaves",
      "IMPRINT helps to calculate exact distance travelled and daily working hours of each agent"
    ],
    results: ["Location-based Assignment", "Broadcast Updates", "Leave Management"],
    product: "IMPRINT",
    icon: "mdi:hospital-box",
  },
  // Case Study 5 - Company E (Global Railway Consulting)
  {
    id: "case-study-5",
    title: "Railway Development Project",
    client: "Company E - Global Railway Consulting Company",
    industry: "Infrastructure",
    challenge: "Manual operations with inability to track daily movements or report inspection works with geo-tagging.",
    challengeDetails: [
      "Operations were completely manual",
      "Inability to track the daily movements of field staff",
      "No means to help staff report their daily inspection works on site with time and geo-tagging",
      "Managers unable to monitor and guide staff work from their desk"
    ],
    solution: "Real-time monitoring with digital inspection reports, timesheet tracking, and expense management.",
    solutionDetails: [
      "Real-time monitoring of tasks and quick allocation of assignments to staff in field",
      "Engineers on the field can submit report/form on inspection with the picture and other required details in real-time from site itself",
      "Timesheet: Real-time data on check-in/check-out details with locations",
      "Managers can see all field staff in real-time",
      "Ease of expense & leave management"
    ],
    results: ["Real-time Monitoring", "Digital Reports", "Timesheet Tracking"],
    product: "IMPRINT",
    icon: "mdi:train",
  },
  // Case Study 6 - EY Metro Project
  {
    id: "case-study-6",
    title: "Metro Project Infrastructure Management",
    client: "EY - Metro Project for Large Tier-2 City",
    industry: "Infrastructure",
    challenge: "Inability to monitor field workers with no updates on work hours or task status across project locations.",
    challengeDetails: [
      "Inability to monitor & track location of each field worker",
      "No updates or overview of hours of work put in by the manpower spread across project locations",
      "Complete lack of information on status of tasks and their daily progress",
      "No means to view and analyze project progress on a regular basis",
      "Difficult to verify various expenses incurred by the field workers"
    ],
    solution: "Accurate location tracking with task management, regular progress updates, and real-time expense tracking.",
    solutionDetails: [
      "Accurate location tracking and attendance monitoring of each field agent",
      "Reports on hours put in by the workers at different locations",
      "Effortless task allocation and management, including timely updates on delayed tasks with auto alerts",
      "Regular updates by field workers, with details of work done (including photos and video with time and location stamp using dynamic form)",
      "Complete track of expenses incurred for travel & food etc by the moving workforce in real time",
      "Periodic progress updates to assess manpower requirement from time to time and ensure that delivery deadlines are met without any delays"
    ],
    results: ["On-time Delivery", "Cost Savings", "Better Utilization"],
    product: "IMPRINT",
    icon: "mdi:subway-variant",
  },
  // Case Study 7 - Leading PoS Company (FSE Monitoring)
  {
    id: "case-study-7",
    title: "Field Service Agent Monitoring",
    client: "Leading PoS Company",
    industry: "Fintech",
    challenge: "High incidence of fake visits with FSEs registered under multiple names and poor visibility on activities.",
    challengeDetails: [
      "Poor visibility on FSE portfolio tagging and activities",
      "High incidence of 'fake' visits/re-visits and dubious onboarding",
      "Some FSEs registered with 2-3 different names & mobile numbers",
      "Manual travel expense management",
      "Time-consuming record management",
      "Absence of knowledge base & analytics for better planning & policies",
      "No visibility of the leadership board, KRA, performance matrix and incentives plans"
    ],
    solution: "Enhanced visibility with real-time tracking, portfolio mapping, and leadership view with performance analysis.",
    solutionDetails: [
      "Enhanced visibility on FSE's regular client visits with real-time tracking on map",
      "Region-wise, agent-wise sales performance at fingertips",
      "Portfolio mapping of each FSE to the respective merchant; check-in/check-out with geolocation-tags",
      "Instant messages & notice to all the agents",
      "Leadership view with performance analysis and trends",
      "Efficient route & task planning based on client locations across city",
      "Nearby merchant alert to save time",
      "Real-time data collection & image upload as proof of visit",
      "Digital data collection for market trends & client insights",
      "Auto travel reimbursement on actual kms traveled"
    ],
    results: ["Zero Fake Visits", "Sales Performance", "Route Planning"],
    product: "IMPRINT",
    icon: "mdi:credit-card-wireless",
  },
  // Case Study 8 - Reputed Insurance Company
  {
    id: "case-study-8",
    title: "Direct Sales Channel Management",
    client: "Reputed Insurance Company",
    industry: "Insurance",
    challenge: "High churn ratio leading to loss of leads, difficult to track client visits, and tedious expense management.",
    challengeDetails: [
      "High churn ratio, leading to loss of important leads when any employee leaves",
      "Difficult to track actual client visits made by field agents and to know detailed minutes of meeting (MoM)",
      "Tedious expense tracking and reimbursement process",
      "Difficult to optimize planning of client meetings and routes",
      "Missing out on client calls and queries from various communication platforms",
      "Loss of client contacts & history if concerned agent leaves"
    ],
    solution: "Centralized client database with optimized route planning, dedicated VoIP for communication, and complete visit tracking.",
    solutionDetails: [
      "All leads and complete record of every client interaction recorded in the central database for future reference. Any new agent can easily service any client",
      "Optimized planning of routes and client visits spread across large geographical areas",
      "Real time tracking of visits made by field agent with record of travel as well as other expenses",
      "Manager has complete visibility of client interaction, including MoM of each visit (can be uploaded in real time)",
      "Dedicated in-App VoIP number for all client communication by Direct Sales team",
      "Knowledge base to have all updates on finger tips",
      "Easy-to-create dynamic form for competition analysis that would help agents selling the policies"
    ],
    results: ["Zero Lead Loss", "Optimized Routes", "Complete Client History"],
    product: "IMPRINT",
    icon: "mdi:shield-check",
  },
  // Case Study 9 - Big Publishing House
  {
    id: "case-study-9",
    title: "Field Force Efficiency for Publishing",
    client: "Big Publishing House",
    industry: "Publishing",
    challenge: "Haphazard trip planning with higher travel costs, unverified visits, and cumbersome expense management.",
    challengeDetails: [
      "Haphazard planning of trips by field agents, leading to higher travel costs and lesser client visits",
      "Difficult to ensure whether the customer visit was actually made or not",
      "Cumbersome expense management",
      "Unorganized order & collection management"
    ],
    solution: "Optimized trip planning with visit verification, performance analysis, and error-free order management.",
    solutionDetails: [
      "Complete customer interaction data available for quick overview of important clients (both existing and prospective)",
      "Easy to work out optimised trip plan for each agent each day, along with route planning",
      "Performance analysis of individual agents over a month or any other evaluation period",
      "Complete monitoring of agent visits, client check-in/check-out from a single dashboard",
      "Error-free order & collection management from app itself",
      "Timely reminders for follow-up with prospective customers, specially before start of academic session"
    ],
    results: ["Optimized Trips", "Order Management", "Performance Analysis"],
    product: "IMPRINT",
    icon: "mdi:book-open-page-variant",
  },
  // Case Study 10 - PoS Company (Sales & Customer Acquisition)
  {
    id: "case-study-10",
    title: "PoS Sales & Customer Acquisition",
    client: "PoS Company",
    industry: "Fintech",
    challenge: "Fake client visits and onboarding with no proper client follow-up system and missing orders.",
    challengeDetails: [
      "Instead of making actual client visits, FSEs on-board fake individuals to draw higher salaries",
      "Managers are unable to cross-check whether actual client visit was made or not",
      "No proper system for client follow-up reminders and lead management",
      "Missing order and collection management",
      "Time consuming expense calculations and reimbursement management for FSEs"
    ],
    solution: "Attendance management with photo proof of installation, quick task assignment, and seamless client communication.",
    solutionDetails: [
      "Attendance management of FSEs with accurate check-in/check-out time and geo-location capture",
      "Real-time update on orders received and collection made by each agent",
      "Option to upload pictures to confirm installation completion",
      "Complete overview of daily/weekly/monthly sales performance for better decision making",
      "Hassle-free data collection through dynamic forms and quick upload to centralized knowledge base for future reference",
      "Quick resolution of client issues by advanced task assignment to nearby agents",
      "Seamless communication with customers through in-app VoIP number",
      "Smart e-mail tracking to receive and respond to client messages from app"
    ],
    results: ["Verified Installations", "Real-time Orders", "VoIP Communication"],
    product: "IMPRINT",
    icon: "mdi:point-of-sale",
  },
  // Case Study 11 - Municipal Corporation
  {
    id: "case-study-11",
    title: "Workforce Attendance Management",
    client: "Municipal Corporation",
    industry: "Government",
    challenge: "Ad-hocism by field workers with no location tracking and complaints from residents.",
    challengeDetails: [
      "Ad-hocism practiced by large number of field workers",
      "No way to track their location or check whether they have reached assigned cleaning area",
      "Difficult to find out the actual number of work hours clocked by each field worker",
      "Complaints by residents owing to frequent absence of designated cleaning staff"
    ],
    solution: "Real-time location tracking with accurate working hours data and broadcast updates to all workers.",
    solutionDetails: [
      "Real-time location tracking of each field worker",
      "Hassle-free attendance management including accurate data about total working hours each day",
      "Easy to send important updates/messages to all the field workers through broadcast option",
      "Tracking exact location helps in answering queries about their whereabouts and assuring residents from various localities",
      "If designated worker doesn't sign-in on time, alternate arrangements can be planned well in time"
    ],
    results: ["Real-time Tracking", "Accurate Attendance", "Resident Satisfaction"],
    product: "IMPRINT",
    icon: "mdi:city-variant",
  },
];

const products = ["All", "IMPRINT"];

// Modal Component
const CaseStudyModal: React.FC<{
  study: CaseStudy | null;
  isOpen: boolean;
  onClose: () => void;
}> = ({ study, isOpen, onClose }) => {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    
    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = 'hidden';
    }
    
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!study || !isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/80 z-[100]"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none">
        <div 
          className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden pointer-events-auto flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 w-8 h-8 bg-grey hover:bg-black/10 rounded-full flex items-center justify-center transition-colors"
            style={{ position: 'absolute' }}
          >
            <Icon icon="mdi:close" className="text-black/60 text-lg" />
          </button>

          {/* Header */}
          <div className="px-6 pt-6 pb-4 border-b border-grey flex-shrink-0 relative">
            <div className="flex items-center gap-2 mb-3 pr-10">
              <span className="bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
                {study.product}
              </span>
              <span className="bg-grey text-black/60 text-xs font-medium px-3 py-1 rounded-full">
                {study.industry}
              </span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-black leading-tight pr-10 mb-1">
              {study.title}
            </h2>
            <p className="text-primary font-medium">{study.client}</p>
          </div>
          
          {/* Scrollable Content */}
          <div 
            className="flex-1 overflow-y-auto px-6 py-5"
            style={{ overflowY: 'auto', minHeight: 0 }}
          >
            <div className="space-y-5">
              {/* Challenge */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-7 h-7 bg-red-100 rounded-lg flex items-center justify-center">
                    <Icon icon="mdi:alert-circle" className="text-red-500 w-4 h-4" />
                  </div>
                  <h3 className="font-bold text-black">Business Challenges</h3>
                </div>
                <ul className="space-y-2">
                  {study.challengeDetails.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-black/70">
                      <span className="text-red-400 mt-0.5">•</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Solution */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-7 h-7 bg-green-100 rounded-lg flex items-center justify-center">
                    <Icon icon="mdi:check-decagram" className="text-green-500 w-4 h-4" />
                  </div>
                  <h3 className="font-bold text-black">The IMPRINT Advantage</h3>
                </div>
                <ul className="space-y-2">
                  {study.solutionDetails.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-black/70">
                      <Icon icon="mdi:check" className="text-green-500 w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Results */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-7 h-7 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Icon icon="mdi:trophy" className="text-blue-500 w-4 h-4" />
                  </div>
                  <h3 className="font-bold text-black">Key Results</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {study.results.map((result, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 bg-primary/10 text-primary text-sm font-medium px-3 py-1.5 rounded-full"
                    >
                      <Icon icon="mdi:star" className="w-3.5 h-3.5" />
                      {result}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-grey bg-grey/30 flex-shrink-0">
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/contact"
                onClick={onClose}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-primary text-white font-semibold px-5 py-2.5 rounded-lg hover:bg-black transition-colors text-sm"
              >
                Get Similar Results
                <Icon icon="mdi:arrow-right" className="w-4 h-4" />
              </Link>
              <Link
                href="/solutions/imprint"
                onClick={onClose}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-white text-black font-medium px-5 py-2.5 rounded-lg hover:bg-black hover:text-white transition-colors text-sm border border-black/10"
              >
                Explore IMPRINT
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const CaseStudiesGrid: React.FC = () => {
  const [activeProduct, setActiveProduct] = useState("All");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredStudies = activeProduct === "All" 
    ? caseStudies 
    : caseStudies.filter(s => s.product === activeProduct);

  const openModal = (study: CaseStudy) => {
    setSelectedStudy(study);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedStudy(null), 300);
  };

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">

        {/* Stats Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-black rounded-2xl p-8 mb-12 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { value: "11+", label: "Success Stories" },
            { value: "50+", label: "Clients Served" },
            { value: "8+", label: "Industries" },
            { value: "95%", label: "Client Satisfaction" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-white/60 text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Filter Pills */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {products.map((product) => (
            <button
              key={product}
              onClick={() => setActiveProduct(product)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeProduct === product
                  ? "bg-primary text-white shadow-lg shadow-primary/30"
                  : "bg-grey text-black/70 hover:bg-black hover:text-white"
              }`}
            >
              {product === "All" ? "All Case Studies" : product}
            </button>
          ))}
        </div>

        {/* Case Studies Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredStudies.map((study, index) => (
              <motion.div
                key={study.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                onMouseEnter={() => setHoveredId(study.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => openModal(study)}
                className="group relative bg-grey rounded-2xl p-6 lg:p-8 hover:bg-black transition-all duration-500 cursor-pointer overflow-hidden"
              >
                {/* Background Glow */}
                <div className={`absolute -top-20 -right-20 w-40 h-40 bg-primary/20 rounded-full blur-3xl transition-opacity duration-500 ${hoveredId === study.id ? 'opacity-100' : 'opacity-0'}`} />
                
                {/* Header */}
                <div className="flex items-start justify-between mb-5 relative z-10">
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-500 ${
                    hoveredId === study.id ? 'bg-primary' : 'bg-white'
                  }`}>
                    <Icon 
                      icon={study.icon} 
                      className={`text-2xl transition-colors duration-500 ${
                        hoveredId === study.id ? 'text-white' : 'text-black'
                      }`} 
                    />
                  </div>
                  <span className={`text-xs font-bold px-3 py-1.5 rounded-full transition-all duration-500 ${
                    hoveredId === study.id 
                      ? 'bg-primary text-white' 
                      : 'bg-white text-primary'
                  }`}>
                    {study.product}
                  </span>
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <span className={`text-xs font-medium uppercase tracking-wider transition-colors duration-500 ${
                    hoveredId === study.id ? 'text-white/60' : 'text-black/50'
                  }`}>
                    {study.industry}
                  </span>
                  
                  <h3 className={`text-xl lg:text-2xl font-bold mt-2 mb-2 transition-colors duration-500 leading-tight ${
                    hoveredId === study.id ? 'text-white' : 'text-black'
                  }`}>
                    {study.title}
                  </h3>
                  
                  <p className={`text-sm font-medium mb-4 transition-colors duration-500 ${
                    hoveredId === study.id ? 'text-primary' : 'text-primary'
                  }`}>
                    {study.client}
                  </p>

                  {/* Challenge Preview */}
                  <p className={`text-sm mb-4 line-clamp-2 transition-colors duration-500 ${
                    hoveredId === study.id ? 'text-white/70' : 'text-black/60'
                  }`}>
                    {study.challenge}
                  </p>

                  {/* Results Preview */}
                  <div className="flex flex-wrap gap-2">
                    {study.results.slice(0, 2).map((result, idx) => (
                      <span 
                        key={idx}
                        className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full transition-all duration-500 ${
                          hoveredId === study.id 
                            ? 'bg-white/10 text-white' 
                            : 'bg-white text-black/70'
                        }`}
                      >
                        <Icon icon="mdi:check-circle" className="text-green-400 w-3.5 h-3.5" />
                        {result}
                      </span>
                    ))}
                  </div>

                  {/* Click hint */}
                  <p className={`text-xs mt-4 transition-colors duration-500 ${
                    hoveredId === study.id ? 'text-white/50' : 'text-black/40'
                  }`}>
                    Click to view full case study →
                  </p>
                </div>

                {/* Arrow indicator */}
                <div className={`absolute bottom-6 right-6 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${
                  hoveredId === study.id 
                    ? 'bg-primary opacity-100 translate-x-0' 
                    : 'bg-black/10 opacity-0 translate-x-4'
                }`}>
                  <Icon icon="mdi:arrow-right" className="text-white w-5 h-5" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filteredStudies.length === 0 && (
          <div className="text-center py-20">
            <Icon icon="mdi:file-search-outline" className="w-20 h-20 text-black/10 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-black mb-2">No case studies found</h3>
            <p className="text-black/60">Try selecting a different filter</p>
          </div>
        )}

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 relative overflow-hidden"
        >
          <div className="bg-gradient-to-br from-primary to-red-600 rounded-3xl p-10 md:p-16 text-center relative z-10">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
              <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
            </div>
            
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
                <Icon icon="mdi:rocket-launch" className="w-5 h-5 text-white" />
                <span className="text-sm font-medium text-white">Start Your Journey</span>
              </div>
              
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Ready to Transform Your<br />Field Operations?
              </h3>
              
              <p className="text-white/80 mb-8 max-w-lg mx-auto text-lg">
                Join 50+ enterprises who have achieved remarkable results with IMPRINT.
              </p>
              
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-3 bg-white text-black font-semibold px-8 py-4 rounded-full hover:bg-black hover:text-white transition-all duration-300 shadow-xl"
                >
                  Schedule a Demo
                  <Icon icon="mdi:arrow-right" className="w-5 h-5" />
                </Link>
                <Link
                  href="/solutions/imprint"
                  className="inline-flex items-center justify-center gap-2 text-white font-medium px-6 py-4 rounded-full border-2 border-white/30 hover:bg-white/10 transition-all duration-300"
                >
                  Explore IMPRINT
                </Link>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Case Study Modal */}
        <CaseStudyModal 
          study={selectedStudy} 
          isOpen={isModalOpen} 
          onClose={closeModal} 
        />
      </div>
    </section>
  );
};

export default CaseStudiesGrid;
