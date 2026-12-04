import { Metadata } from "next";
import JsonLd from "@/app/components/SEO/JsonLd";
import { generateProductSchema, generateBreadcrumbSchema, generateFAQSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/config";
import {
  AFMHero,
  AFMModules,
  AFMFeatures,
  AFMBenefits,
  AFMIntegrations,
  AFMCTA,
  AFMFAQ,
} from "@/app/components/AFM";
import Locations from "@/app/components/Home/Locations";

export const metadata: Metadata = {
  title: "AFM - Automated Facility Management | Transport, Meals, Desk Booking",
  description: "AFM is a comprehensive automated facility management platform with vehicle management, meal management, desk booking, visitor management, parking, and facility maintenance for enterprises.",
  keywords: [
    "automated facility management",
    "employee transport management",
    "meal management system",
    "desk booking software",
    "visitor management system",
    "parking management",
    "facility maintenance software",
    "workplace management platform",
    "hybrid workspace solution",
    "corporate cafeteria management",
    "fleet management for employees",
    "smart office solutions",
  ],
  openGraph: {
    title: "AFM - Automated Facility Management | Asti Infotech",
    description: "Complete facility management platform with transport, meals, desk booking, visitors, parking, and maintenance modules.",
    url: `${siteConfig.url}/solutions/afm`,
    type: "website",
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: "AFM Facility Management" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AFM - Automated Facility Management",
    description: "Enterprise facility management with transport, meals, desk booking, and more.",
  },
  alternates: {
    canonical: `${siteConfig.url}/solutions/afm`,
  },
};

const afmFaqs = [
  { question: "What is AFM and how does it work?", answer: "AFM (Automated Facility Management) is a comprehensive enterprise platform that centralizes all facility operations including employee transport, meal management, desk booking, visitor management, parking, and maintenance into a single unified dashboard." },
  { question: "How long does implementation take?", answer: "Typical implementation takes 4-8 weeks depending on the number of modules and complexity of your existing systems. We follow an agile approach with phased rollouts." },
  { question: "Can AFM integrate with our existing HR and ERP systems?", answer: "Yes, AFM offers native integrations with major platforms including SAP, Oracle, Workday, Microsoft 365, Google Workspace, and many more." },
  { question: "Is AFM suitable for multi-location organizations?", answer: "Absolutely. AFM is designed for enterprise scale and supports multiple locations, campuses, buildings, and geographies from a single platform." },
  { question: "What security certifications does AFM have?", answer: "AFM is SOC 2 Type II certified, ISO 27001 compliant, and GDPR ready with end-to-end encryption and role-based access control." },
  { question: "What kind of support do you provide?", answer: "We offer 24/7 technical support via phone, email, and chat. Enterprise customers get dedicated account managers and priority support." },
];

const AfmPage = () => {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Solutions", url: "/solutions" },
    { name: "AFM", url: "/solutions/afm" },
  ];

  const features = [
    "Vehicle Management",
    "Meal Management", 
    "Desk Booking",
    "Visitor Management",
    "Parking Management",
    "Facility Maintenance",
  ];

  const pageSchemas = [
    generateProductSchema({
      name: "AFM - Automated Facility Management Platform",
      description: "Comprehensive automated facility management solution with transport, meals, desk booking, visitors, parking, and maintenance modules for enterprises.",
      url: "/solutions/afm",
      features: features,
    }),
    generateBreadcrumbSchema(breadcrumbs),
    generateFAQSchema(afmFaqs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      <AFMHero />
      <AFMModules />
      <AFMFeatures />
      <AFMBenefits />
      <AFMIntegrations />
      <AFMFAQ />
      <AFMCTA />
      <Locations />
    </>
  );
};

export default AfmPage;
