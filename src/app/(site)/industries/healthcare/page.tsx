import { Metadata } from "next";
import {
  IndustryHero,
  IndustryProducts,
  IndustryUseCases,
  IndustryBenefits,
  IndustryCTA,
} from "@/app/components/Industry";
import JsonLd from "@/app/components/SEO/JsonLd";
import { RelatedContent } from "@/app/components/SEO";
import { generateServiceSchema, generateBreadcrumbSchema } from "@/lib/seo/schema";
import { industryLinks } from "@/lib/seo/internal-links";
import { siteConfig } from "@/lib/seo/config";
import Location from "@/app/components/Contact/OfficeLocation";
import {
  PharmaProblem,
  PharmaStats,
  PharmaWhyImprint,
  PharmaHowItWorks,
  PharmaPlatform,
  PharmaCapabilities,
  PharmaAudience,
} from "@/app/components/Pharma";

export const metadata: Metadata = {
  title: "Pharma Field Force Management Software | IMPRINT for Pharma",
  description: "Empower medical representatives with IMPRINT field force management software. Plan doctor visits, track field activities, manage territories, and capture feedback through one connected platform.",
  keywords: [
    "pharma field force management",
    "medical representative tracking",
    "doctor visit management",
    "pharma sales software",
    "MR tracking software",
    "healthcare field force",
    "territory management pharma",
    "pharmaceutical sales tracking",
    "field force automation",
  ],
  openGraph: {
    title: "Pharma Field Force Management | Asti Infotech",
    description: "Every doctor visit planned. Every field activity tracked. Transform your pharma sales operations with IMPRINT.",
    url: `${siteConfig.url}/industries/healthcare`,
  },
  alternates: {
    canonical: `${siteConfig.url}/industries/healthcare`,
  },
};

const pharmaProducts = [
  {
    name: "IMPRINT",
    tagline: "Complete Pharma Field Force Platform",
    description: "IMPRINT transforms how pharmaceutical companies manage medical representatives. Plan doctor visits with structured beat planning, verify every meeting with geo-tagged proof, capture feedback digitally, and give sales managers real-time visibility into territory coverage — all from one connected platform.",
    icon: "mdi:map-marker-account",
    features: [
      "Live MR location tracking with real-time territory visibility",
      "Geo-tagged doctor visit verification with photo proof",
      "Smart beat planning for optimized daily schedules",
      "Digital feedback capture with configurable forms",
    ],
    link: "/solutions/imprint",
  },
];

const pharmaUseCases = [
  {
    title: "Doctor Visit Management",
    challenge: "Sales managers lacked reliable information about planned appointments, completed visits, and territory coverage. Manual reporting caused delays in collecting doctor feedback.",
    solution: "Deployed IMPRINT with geo-tagged visit verification, digital forms for capturing feedback, and real-time dashboards for managers to monitor field activities.",
    product: "IMPRINT",
    results: [
      "Visit authenticity improved to 98%",
      "Feedback collection time reduced by 70%",
      "Territory visibility increased by 100%",
      "Same-day access to field reports",
    ],
    icon: "mdi:doctor",
  },
  {
    title: "Beat Planning & Territory Coverage",
    challenge: "Medical representatives struggled to coordinate multiple doctor appointments across different locations. Unstructured planning led to inefficient routes and missed appointments.",
    solution: "Implemented structured beat planning with appointment scheduling, route organization, and daily schedule management through IMPRINT mobile app.",
    product: "IMPRINT",
    results: [
      "20-22% improvement in workforce efficiency",
      "30% more doctor visits per day",
      "Reduced travel time between appointments",
      "Better territory coverage analytics",
    ],
    icon: "mdi:map-marker-path",
  },
  {
    title: "Paperless Field Operations",
    challenge: "Recording visit details, maintaining customer information, and preparing daily reports manually created significant administrative burden and repetitive documentation.",
    solution: "Replaced paper-based workflows with dynamic digital forms, mobile document capture, and automated report generation through IMPRINT.",
    product: "IMPRINT",
    results: [
      "16% time saved through automation",
      "Zero paper-based documentation",
      "Instant access to visit history",
      "Standardized field reporting",
    ],
    icon: "mdi:file-document-check",
  },
];

const pharmaBenefits = [
  {
    title: "Field Visibility",
    description: "Real-time visibility into medical representatives' field activities with live tracking and centralized reporting.",
    metric: "100%",
    icon: "mdi:eye-outline",
  },
  {
    title: "Workforce Efficiency",
    description: "Structured beat planning and appointment scheduling improve field team productivity.",
    metric: "22%↑",
    icon: "mdi:trending-up",
  },
  {
    title: "Time Saved",
    description: "Automate data management and eliminate paper documentation with digital workflows.",
    metric: "16%",
    icon: "mdi:clock-fast",
  },
  {
    title: "Visit Verification",
    description: "Geo-tagged records with timestamps, photographs, and location data ensure authentic visits.",
    metric: "98%",
    icon: "mdi:map-marker-check",
  },
];

const PharmaPage = () => {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Industries", url: "/industries" },
    { name: "Pharma", url: "/industries/healthcare" },
  ];

  const pageSchemas = [
    generateServiceSchema({
      name: "Pharma Field Force Management",
      description: "IMPRINT field force management software for pharmaceutical companies to track medical representatives, manage doctor visits, and optimize territory coverage.",
      url: "/industries/healthcare",
    }),
    generateBreadcrumbSchema(breadcrumbs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      
      {/* Hero - Same as other industry pages */}
      <IndustryHero
        badge="Pharma"
        title="IMPRINT Field Force Management"
        highlight="Configured for Pharma"
        description="Every doctor visit planned. Every field activity tracked. Empower medical representatives to plan visits, manage territories, capture feedback, and record field activities through one connected platform."

      />

      {/* The Problem - 5 Challenges */}
      <PharmaProblem />

      {/* Stats Section */}
      <PharmaStats />

      {/* Why IMPRINT - 5 Solutions */}
      <PharmaWhyImprint />

      {/* How It Works - 7 Steps */}
      <PharmaHowItWorks />

      {/* Core Platform Features */}
      <PharmaPlatform />

      {/* Additional Capabilities */}
      <PharmaCapabilities />

      {/* How IMPRINT Helps Pharma */}
      <IndustryProducts
        title="How IMPRINT Helps Pharma Companies"
        subtitle="IMPRINT is specifically configured for pharmaceutical field operations — giving you complete control over medical representatives. Track every doctor visit, verify meetings with geo-tagged proof, plan efficient territory coverage, and eliminate manual reporting with digital workflows that capture feedback in real-time."
        products={pharmaProducts}
      />

      {/* Who It's For */}
      <PharmaAudience />

      {/* Benefits */}
      <IndustryBenefits
        title="The IMPRINT Pharma Advantage"
        subtitle="Measurable improvements across your pharmaceutical field operations."
        benefits={pharmaBenefits}
      />

      {/* Related Solutions */}
      <RelatedContent 
        links={industryLinks.healthcare} 
        title="Explore Related Solutions"
        variant="list"
      />

      {/* CTA */}
      <IndustryCTA
        title="Bring Your Pharma Field Team Together"
        description="Book a personalized walkthrough to explore IMPRINT against your team's territory structure, reporting requirements, and field management workflows."
        primaryCTA={{ text: "Schedule Demo", href: "/contact" }}
        secondaryCTA={{ text: "Explore IMPRINT", href: "/solutions/imprint" }}
      />

      {/* Office Location */}
      {/* <Location /> */}
    </>
  );
};

export default PharmaPage;
