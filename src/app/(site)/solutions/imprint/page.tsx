import { Metadata } from "next";
import JsonLd from "@/app/components/SEO/JsonLd";
import { RelatedContent } from "@/app/components/SEO";
import { generateProductSchema, generateBreadcrumbSchema, generateFAQSchema } from "@/lib/seo/schema";
import { solutionLinks } from "@/lib/seo/internal-links";
import { siteConfig } from "@/lib/seo/config";
import {
  IMPRINTHero,
  IMPRINTProblems,
  IMPRINTModules,
  IMPRINTEcosystem,
  IMPRINTWorkflow,
  IMPRINTIndustries,
  IMPRINTBenefits,
  IMPRINTCTA,
  IMPRINTFAQ,
} from "@/app/components/IMPRINT";
import Locations from "@/app/components/Home/Locations";

export const metadata: Metadata = {
  title: "IMPRINT AI - AI-Powered Real-Time Field Workforce Management",
  description: "Turn your field operations from a liability into a competitive advantage. IMPRINT AI is an AI-powered real-time field workforce management platform with GPS tracking, beat planning, expense management, and AI-driven insights.",
  keywords: [
    "field workforce management",
    "field force automation",
    "AI field tracking",
    "real-time field tracking",
    "sales team tracking software",
    "field staff GPS tracking",
    "beat planning software",
    "expense management app",
    "field agent app",
    "sales manager app",
    "real-time location tracking",
    "MOM AI meeting transcription",
    "NLP reporting",
    "AI lead generation",
    "field operations management",
    "face recognition attendance",
    "facial recognition attendance system",
    "biometric attendance",
    "anti-buddy punching",
  ],
  openGraph: {
    title: "IMPRINT AI - AI-Powered Real-Time Field Workforce Management",
    description: "Turn your field operations from a liability into a competitive advantage. Track field staff in real-time, streamline attendance, plan routes, manage expenses and gain actionable insights.",
    url: `${siteConfig.url}/solutions/imprint`,
    type: "website",
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: "IMPRINT AI Field Workforce Management" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "IMPRINT AI - AI-Powered Real-Time Field Workforce Management",
    description: "AI-powered field workforce management with real-time tracking, beat planning, and performance analytics.",
  },
  alternates: {
    canonical: `${siteConfig.url}/solutions/imprint`,
  },
};

const imprintFaqs = [
  { question: "What is field workforce management software?", answer: "Field workforce management software helps businesses coordinate employees who work outside a traditional office environment. It supports real-time location tracking, attendance, task assignments, beat planning, customer visits, expense management and performance reporting." },
  { question: "How does IMPRINT AI help with field operations?", answer: "IMPRINT AI turns your field operations from a liability into a competitive advantage by providing real-time field visibility through AI-powered location tracking, attendance information, task management and centralised reporting." },
  { question: "What features does IMPRINT AI offer?", answer: "IMPRINT AI includes real-time location tracking, geo-fenced attendance, face recognition attendance, beat planning, expense management, lead & client management, dynamic forms, task assignment, campaign management, AI meeting transcription (MOM), NLP reporting, and AI lead scoring." },
  { question: "How does Face Recognition Attendance work?", answer: "IMPRINT's Face Recognition Attendance uses advanced AI to verify employee identity through facial recognition. It includes liveness detection to prevent photo/video spoofing, works offline and syncs when connected, supports multi-face detection for group attendance, and provides 99.9% accuracy with sub-second verification. This eliminates buddy punching and ensures accurate attendance records." },
  { question: "Which industries can use IMPRINT AI?", answer: "IMPRINT AI serves multiple industries including Banking & NBFCs, Pharmaceuticals, FMCG & Distribution, Telecom, Transport & Supply Chain, and Building & Construction." },
  { question: "What apps does IMPRINT provide?", answer: "IMPRINT provides three connected apps: Field Agent App for field representatives, Sales Manager App for supervisors, and a comprehensive Web Dashboard for executives and admin teams." },
  { question: "What AI capabilities does IMPRINT have?", answer: "IMPRINT AI features AI-powered meeting transcription (MOM), NLP reporting that lets you ask questions in plain English, AI lead scoring with intelligent prioritization, and advanced face recognition with liveness detection." },
  { question: "Does IMPRINT work offline?", answer: "Yes, the IMPRINT mobile apps work offline. Field agents can log visits, capture data, and even use face recognition attendance without internet connectivity. All data syncs automatically when connected." },
  { question: "What support does IMPRINT provide?", answer: "IMPRINT offers 24/7 technical support across 3 continents. Enterprise customers get dedicated customer success managers and implementation support." },
];

const ImprintPage = () => {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Solutions", url: "/solutions" },
    { name: "IMPRINT AI", url: "/solutions/imprint" },
  ];

  const features = [
    "Real-time Location Tracking",
    "Geo-fenced Attendance",
    "Beat & Route Planning",
    "Expense Management",
    "Lead & Client Management",
    "Dynamic Forms",
    "AI Meeting Transcription (MOM)",
    "NLP Reporting",
    "AI Lead Scoring",
    "Face Recognition Attendance",
    "Liveness Detection",
    "Anti-Buddy Punching",
  ];

  const pageSchemas = [
    generateProductSchema({
      name: "IMPRINT AI - AI-Powered Real-Time Field Workforce Management",
      description: "Turn your field operations from a liability into a competitive advantage. AI-powered field workforce management software with real-time tracking, beat planning, expense management, and AI-driven insights.",
      url: "/solutions/imprint",
      features: features,
    }),
    generateBreadcrumbSchema(breadcrumbs),
    generateFAQSchema(imprintFaqs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      <IMPRINTHero />
      <IMPRINTProblems />
      <IMPRINTModules />
      <IMPRINTEcosystem />
      <IMPRINTWorkflow />
      <IMPRINTIndustries />
      <IMPRINTBenefits />
      <IMPRINTFAQ />
      <RelatedContent 
        links={solutionLinks.imprint} 
        title="Explore Related Solutions"
        showCTA={true}
      />
      <IMPRINTCTA />
      <Locations />
    </>
  );
};

export default ImprintPage;
