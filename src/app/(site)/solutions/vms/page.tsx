import { Metadata } from "next";
import JsonLd from "@/app/components/SEO/JsonLd";
import { generateProductSchema, generateBreadcrumbSchema, generateFAQSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/config";
import {
  VMSHero,
  VMSFeatures,
  VMSBenefits,
  VMSHowItWorks,
  VMSFAQ,
  VMSCTA,
} from "@/app/components/VMS";

export const metadata: Metadata = {
  title: "Visitor Management System - Digital Visitor Check-In & Badge Printing | Asti Infotech",
  description: "Transform your front desk with digital visitor registration, pre-registration, instant badge printing, and real-time host notifications. Complete visitor management with security compliance.",
  keywords: [
    "visitor management system",
    "digital visitor check-in",
    "visitor badge printing",
    "visitor pre-registration",
    "front desk management",
    "visitor tracking software",
    "visitor kiosk",
    "guest management system",
    "visitor sign-in app",
    "workplace visitor management",
    "enterprise visitor management",
    "contactless check-in",
  ],
  openGraph: {
    title: "Visitor Management System - Digital Visitor Check-In | Asti Infotech",
    description: "Digital visitor registration with self-service kiosks, instant badge printing, and real-time host notifications.",
    url: `${siteConfig.url}/solutions/vms`,
    type: "website",
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: "Visitor Management System" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Visitor Management System - Digital Visitor Check-In",
    description: "Transform your front desk with digital visitor management and instant badge printing.",
  },
  alternates: {
    canonical: `${siteConfig.url}/solutions/vms`,
  },
};

const vmsFaqs = [
  {
    question: "What is a Visitor Management System (VMS)?",
    answer: "A Visitor Management System is a digital solution that replaces paper logbooks with touchscreen kiosks for visitor check-in. It captures visitor information, prints badges, notifies hosts, and maintains a complete audit trail of all visitors.",
  },
  {
    question: "How does pre-registration work?",
    answer: "Hosts can pre-register visitors through the web portal or mobile app by entering visitor details and visit purpose. The visitor receives an email with a QR code, meeting details, and directions. On arrival, they simply scan the QR code for instant check-in.",
  },
  {
    question: "Can visitors sign documents during check-in?",
    answer: "Yes, the system supports digital document signing. You can configure NDAs, safety agreements, health declarations, or any custom documents that visitors must sign before receiving their badge.",
  },
  {
    question: "How does the host notification work?",
    answer: "When a visitor checks in, the host receives instant notifications via SMS, email, and mobile app push notification. The notification includes visitor details, photo, and check-in time.",
  },
  {
    question: "Does it integrate with access control systems?",
    answer: "Yes, VMS integrates with popular access control systems. Based on visitor type and destination, the system can grant temporary access to specific areas automatically.",
  },
  {
    question: "What about visitor screening and watchlists?",
    answer: "The system can screen visitors against internal watchlists and blocklists in real-time. If a flagged individual attempts to check in, security is immediately alerted.",
  },
];

const VMSPage = () => {
  const features = [
    { title: "Pre-Registration", description: "Hosts pre-register visitors with QR code delivery for instant check-in." },
    { title: "Self-Service Kiosk", description: "Touchscreen check-in with photo capture and document signing." },
    { title: "Badge Printing", description: "Instant professional badge printing with visitor photo." },
    { title: "Host Notifications", description: "Real-time SMS, email, and app alerts when visitors arrive." },
    { title: "Watchlist Screening", description: "Automatic security screening against blocklists." },
    { title: "Visitor Analytics", description: "Real-time dashboards and historical reports." },
  ];

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Solutions", url: "/solutions" },
    { name: "Visitor Management System", url: "/solutions/vms" },
  ];

  const pageSchemas = [
    generateProductSchema({
      name: "Visitor Management System - Digital Visitor Check-In Solution",
      description: "Transform your front desk with digital visitor registration, pre-registration, instant badge printing, and real-time host notifications with complete security compliance.",
      url: "/solutions/vms",
      features: features.map(f => f.title),
    }),
    generateBreadcrumbSchema(breadcrumbs),
    generateFAQSchema(vmsFaqs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      <VMSHero />
      <VMSFeatures />
      <VMSBenefits />
      <VMSHowItWorks />
      <VMSFAQ />
      <VMSCTA />
    </>
  );
};

export default VMSPage;
