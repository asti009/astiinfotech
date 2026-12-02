import ProductPage from "@/app/components/Solutions/ProductPage";
import { Metadata } from "next";
import JsonLd from "@/app/components/SEO/JsonLd";
import { generateProductSchema, generateBreadcrumbSchema, generateFAQSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/config";

export const metadata: Metadata = {
  title: "IMPRINT AI - Field Force Automation Powered by AI",
  description: "IMPRINT AI is an AI-powered field force management software that helps you track field staff in real-time, streamline attendance, plan routes, manage expenses and gain actionable insights. Used by 100+ customers across 3 continents.",
  keywords: [
    "field force management software",
    "field force automation",
    "AI field tracking",
    "sales team tracking software",
    "field staff GPS tracking",
    "beat planning software",
    "expense management app",
    "field agent app",
    "sales manager app",
    "real-time location tracking",
    "field workforce management",
    "MOM AI meeting transcription",
    "NLP reporting",
    "AI lead generation",
  ],
  openGraph: {
    title: "IMPRINT AI - Field Force Automation Powered by AI",
    description: "Track field staff in real-time, streamline attendance, plan routes, manage expenses and gain actionable insights with AI-powered field force management.",
    url: `${siteConfig.url}/solutions/imprint`,
    type: "website",
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: "IMPRINT AI Field Force Management" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "IMPRINT AI - Field Force Automation Powered by AI",
    description: "AI-powered field force management with real-time tracking, beat planning, and performance analytics.",
  },
  alternates: {
    canonical: `${siteConfig.url}/solutions/imprint`,
  },
};

// Real FAQs from imprintai.us
const imprintFaqs = [
  { 
    question: "What is field force management software?", 
    answer: "Field force management software helps businesses coordinate employees who work outside a traditional office environment. It supports location tracking, attendance, task assignments, beat planning, customer visits, expense management and performance reporting." 
  },
  { 
    question: "How does IMPRINT help with field operations?", 
    answer: "IMPRINT provides field visibility through location tracking, attendance information, task management and centralised reporting. Managers can review relevant activity data to understand field progress and coordinate work across their teams." 
  },
  { 
    question: "What features does IMPRINT offer?", 
    answer: "IMPRINT includes real-time location tracking, attendance management, beat planning, expense and reimbursement management, client and lead management, analytics, dynamic forms, task assignment, campaign management and digital documentation." 
  },
  { 
    question: "Which industries can use IMPRINT?", 
    answer: "IMPRINT presents solutions for Banking & NBFCs, Pharmaceuticals, FMCG, Telecom, Transport & Supply Chain, and Construction industries. The configuration depends on the team's workflow and operational requirements." 
  },
  { 
    question: "What apps does IMPRINT provide?", 
    answer: "IMPRINT offers a Field Agent App for field representatives, a Sales Manager App for managers, and a web-based Dynamic Dashboard for comprehensive oversight and reporting." 
  },
];

const ImprintPage = () => {
  // Real features from imprintai.us
  const features = [
    { 
      title: "Real-time Location Tracking", 
      description: "Monitor your field team's location in real-time. Get live updates on agent locations and daily activities for complete field visibility.", 
      icon: "solar:map-point-wave-bold" 
    },
    { 
      title: "Attendance Management", 
      description: "Automated geo-tagged attendance tracking with check-ins and check-outs. Eliminate manual paperwork and get accurate time records.", 
      icon: "solar:clock-circle-bold" 
    },
    { 
      title: "Beat & Route Planning", 
      description: "Organize appointments, customer visits and daily assignments efficiently with intelligent beat scheduling and route optimization.", 
      icon: "solar:routing-bold" 
    },
    { 
      title: "Expense Management", 
      description: "Paperless expense claims and reimbursement approvals. Simplify spending reviews, budget control and financial recordkeeping.", 
      icon: "solar:wallet-bold" 
    },
    { 
      title: "Lead & Client Management", 
      description: "Centralized client histories and lead records with geo-tagged information. Access everything needed for effective customer interactions.", 
      icon: "solar:users-group-rounded-bold" 
    },
    { 
      title: "Dynamic Dashboard", 
      description: "Bird's eye view of tasks, clients, schedules, expenses and leave plans. Region-wise analysis with detailed reports.", 
      icon: "solar:chart-square-bold" 
    },
    { 
      title: "AI Meeting Transcription (MOM)", 
      description: "AI-powered meeting transcription with auto-generated summaries and action items. Never miss important decisions.", 
      icon: "solar:microphone-bold" 
    },
    { 
      title: "NLP Reporting", 
      description: "Natural language AI chat interface for generating reports. Ask questions in plain English and get instant insights.", 
      icon: "solar:chat-round-dots-bold" 
    },
    { 
      title: "AI Lead Generation", 
      description: "Intelligent lead scoring with potential prospects identification and follow-up recommendations powered by AI.", 
      icon: "solar:star-bold" 
    },
  ];

  // Real stats from imprintai.us
  const stats = [
    { value: "100+", label: "Customers Worldwide" },
    { value: "1000+", label: "Sales Managers" },
    { value: "3", label: "Continents" },
    { value: "20-22%", label: "Efficiency Improvement" },
  ];

  // Real industries from imprintai.us
  const useCases = [
    "Banking & NBFC - Coordinate loan sourcing and branch-related visits",
    "Pharmaceuticals - Organize medical representative visits and territory coverage",
    "FMCG & Distribution - Coordinate sales beats and order-taking activities",
    "Building & Construction - Coordinate site visits and field progress updates",
    "Transport & Supply Chain - Organize field assignments and route information",
    "Telecom - Coordinate technician visits and service calls",
  ];

  const integrations = ["Field Agent App", "Sales Manager App", "Web Dashboard", "Google Maps", "CRM Systems", "ERP Integration"];

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Solutions", url: "/solutions" },
    { name: "IMPRINT AI", url: "/solutions/imprint" },
  ];

  const pageSchemas = [
    generateProductSchema({
      name: "IMPRINT AI - Field Force Automation",
      description: "AI-powered field force management software with real-time tracking, beat planning, expense management, and AI-driven insights.",
      url: "/solutions/imprint",
      features: features.map(f => f.title),
    }),
    generateBreadcrumbSchema(breadcrumbs),
    generateFAQSchema(imprintFaqs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      <ProductPage
        name="IMPRINT AI"
        tagline="Field Force Automation, Powered by AI"
        description="Take control of your field operations with AI. Track field staff in real time, streamline attendance, plan routes, manage expenses and gain actionable insights. Used by 100+ customers across 3 continents."
        heroImage="/images/hero/imprintDashboard.png"
        features={features}
        stats={stats}
        useCases={useCases}
        integrations={integrations}
      />
    </>
  );
};

export default ImprintPage;
