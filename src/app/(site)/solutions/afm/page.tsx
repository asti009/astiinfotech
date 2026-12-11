import { Metadata } from "next";
import JsonLd from "@/app/components/SEO/JsonLd";
import { RelatedContent } from "@/app/components/SEO";
import { generateProductSchema, generateBreadcrumbSchema, generateFAQSchema } from "@/lib/seo/schema";
import { solutionLinks } from "@/lib/seo/internal-links";
import { siteConfig } from "@/lib/seo/config";
import {
  AFMHero,
  AFMProblems,
  AFMModules,
  AFMEcosystem,
  AFMWorkflow,
  AFMFeatures,
  AFMConfiguration,
  AFMImplementation,
  AFMBenefits,
  AFMIntegrations,
  AFMCTA,
  AFMFAQ,
  AFMMealManagement,
} from "@/app/components/AFM";
import Locations from "@/app/components/Home/Locations";

export const metadata: Metadata = {
  title: "AFM - Asti Fleet Management | Employee Transport Operations Redefined",
  description: "AFM is a comprehensive employee transport management platform with smart rostering, real-time tracking, route optimization, driver & vendor management, and complete trip visibility for enterprises.",
  keywords: [
    "employee transport management",
    "fleet management software",
    "corporate transport solution",
    "smart rostering system",
    "vehicle tracking software",
    "route optimization",
    "driver management system",
    "vendor management portal",
    "employee cab booking",
    "transport automation",
    "employee safety tracking",
    "escort management",
    "shift transport management",
    "corporate cab management",
    "employee commute solution",
    "automated meal management",
    "cafeteria management system",
    "workplace meal ordering",
    "employee meal tracking",
  ],
  openGraph: {
    title: "AFM - Employee Transport Operations Redefined | Asti Infotech",
    description: "Complete employee transport management platform with smart rostering, live tracking, mobile apps for employees & drivers, vendor portal, and comprehensive analytics.",
    url: `${siteConfig.url}/solutions/afm`,
    type: "website",
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: "AFM Employee Transport Management" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AFM - Employee Transport Operations Redefined",
    description: "Enterprise transport management with smart rostering, live tracking, and complete trip visibility.",
  },
  alternates: {
    canonical: `${siteConfig.url}/solutions/afm`,
  },
};

const afmFaqs = [
  { question: "What is AFM and how does it work?", answer: "AFM (Asti Fleet Management) is a comprehensive employee transport management platform that handles everything from roster creation and route optimization to live tracking and reporting. It includes an Admin Portal, Employee App, Driver App, and Vendor Portal — all working together to streamline transport operations." },
  { question: "How is AFM different from other transport management solutions?", answer: "AFM is purpose-built for employee transport with features like escort management, compliance tracking, and multi-shift support that generic fleet solutions lack. It's highly configurable at client, branch, shift, and module levels." },
  { question: "How long does implementation take?", answer: "Typical implementation takes 4-6 weeks depending on the number of locations and complexity of your operations. We follow a proven 9-stage process including gap analysis, configuration, testing, training, and post-launch support." },
  { question: "Can AFM integrate with our existing HR and attendance systems?", answer: "Yes, AFM offers native integrations with major HR platforms including SAP, Oracle, Workday, and others. We also support custom integrations via APIs." },
  { question: "How does AFM handle female employee safety?", answer: "AFM includes comprehensive safety features: escort management for night shifts, in-app SOS button with instant alerts, live tracking shared with family, driver verification, and automatic compliance checks." },
  { question: "What kind of reports and analytics does AFM provide?", answer: "AFM offers 50+ pre-built reports covering trip efficiency, cost analysis, vendor performance, compliance status, and more. Custom dashboards and scheduled report delivery are also available." },
  { question: "Is AFM suitable for multi-city operations?", answer: "Absolutely. AFM is designed for enterprise scale and supports multiple cities, locations, and vendors from a single platform with centralized visibility and control." },
  { question: "What kind of support do you provide?", answer: "We offer 24/7 technical support via phone, email, and in-app chat. Enterprise customers get a dedicated account manager and customer success representative." },
];

const AfmPage = () => {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Solutions", url: "/solutions" },
    { name: "AFM", url: "/solutions/afm" },
  ];

  const features = [
    "Smart Rostering",
    "Route Optimization",
    "Live GPS Tracking",
    "Employee Mobile App",
    "Driver Mobile App",
    "Vendor Portal",
    "Escort Management",
    "Real-time Alerts",
    "Compliance Tracking",
    "Reports & Analytics",
    "HR Integration",
    "Multi-city Support",
  ];

  const pageSchemas = [
    generateProductSchema({
      name: "AFM - Asti Fleet Management Platform",
      description: "Comprehensive employee transport management solution with smart rostering, real-time tracking, mobile apps, and analytics for enterprises managing employee commute operations.",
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
      <AFMProblems />
      <AFMModules />
      <AFMEcosystem />
      <AFMWorkflow />
      <AFMFeatures />
      <AFMConfiguration />
      <AFMBenefits />
      {/* <AFMImplementation /> */}
      {/* <AFMIntegrations /> */}
      <AFMMealManagement />
      <AFMFAQ />
      <RelatedContent 
        links={solutionLinks.afm} 
        title="Explore Related Solutions"
        showCTA={true}
      />
      <AFMCTA />
      <Locations />
    </>
  );
};

export default AfmPage;
