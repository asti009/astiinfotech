import { Metadata } from "next";
import {
  IndustryHero,
  IndustryProducts,
  IndustryUseCases,
  IndustryBenefits,
  IndustryCTA,
} from "@/app/components/Industry";
import JsonLd from "@/app/components/SEO/JsonLd";
import { generateServiceSchema, generateBreadcrumbSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/config";

export const metadata: Metadata = {
  title: "Corporate Transport Solutions | AFM Employee Transportation | Asti Infotech",
  description: "Complete employee transportation management with AFM. Manage shift-based pickups, cab allocation, real-time tracking, rostering, route optimization, and employee safety features.",
  keywords: [
    "employee transportation management",
    "corporate cab management",
    "employee shuttle service",
    "office transport management",
    "shift-based transport",
    "employee rostering software",
    "corporate fleet management",
    "employee commute solution",
  ],
  openGraph: {
    title: "Corporate Transport Solutions | Asti Infotech",
    description: "AFM employee transportation management — shift-based pickups, real-time tracking, and complete commute visibility.",
    url: `${siteConfig.url}/industries/corporate-transport`,
  },
  alternates: {
    canonical: `${siteConfig.url}/industries/corporate-transport`,
  },
};

// Products - AFM Only
const corporateTransportProducts = [
  {
    name: "AFM",
    tagline: "Employee Transportation Management",
    description: "Complete employee transportation solution for enterprises. AFM manages shift-based pickups, drop schedules, cab allocation, real-time tracking, rostering, and route optimization — ensuring your workforce reaches on time, every time, with full visibility into transport operations and employee safety.",
    icon: "mdi:bus-side",
    features: [
      "Shift-based pickup & drop scheduling",
      "Real-time cab tracking for employees & managers",
      "Automated roster management & route optimization",
      "Employee safety features with SOS alerts & escort tracking",
    ],
    link: "/solutions/afm",
  },
];

const corporateTransportUseCases = [
  {
    title: "Shift-Based Employee Transport",
    challenge: "A large IT company with 5,000+ employees across 3 shifts struggled to manage transport. Employees complained about delays, missed pickups, and no visibility into cab locations.",
    solution: "Deployed AFM for complete employee transport management with shift-based scheduling, real-time tracking, and automated notifications.",
    product: "AFM",
    results: [
      "On-time arrivals improved to 97%",
      "Employee complaints down by 90%",
      "Transport costs reduced by 25%",
      "Complete visibility for HR & operations",
    ],
    icon: "mdi:office-building",
  },
  {
    title: "Women Employee Safety",
    challenge: "A BPO company with 24/7 operations needed to ensure safety for women employees traveling late at night. Manual tracking was unreliable.",
    solution: "Implemented AFM with escort tracking, SOS alerts, real-time cab monitoring, and automated compliance reporting.",
    product: "AFM",
    results: [
      "100% compliance with safety regulations",
      "Zero safety incidents in 2 years",
      "Real-time alerts for route deviations",
      "Instant SOS response system",
    ],
    icon: "mdi:shield-account",
  },
  {
    title: "Multi-Location Transport Management",
    challenge: "A manufacturing company with 3 plants and 2,000+ employees had no centralized view of transport operations. Each location managed transport separately.",
    solution: "Deployed AFM as a centralized platform for all locations with unified rostering, cab allocation, and real-time dashboards.",
    product: "AFM",
    results: [
      "Transport costs reduced by 30%",
      "Fleet utilization improved by 40%",
      "Centralized visibility for management",
      "Standardized processes across locations",
    ],
    icon: "mdi:domain",
  },
];

const corporateTransportBenefits = [
  {
    title: "On-Time Arrivals",
    description: "Automated scheduling and real-time tracking ensure employees reach on time.",
    metric: "97%",
    icon: "mdi:clock-check",
  },
  {
    title: "Cost Savings",
    description: "Optimized routes and better fleet utilization reduce transport costs.",
    metric: "30%↓",
    icon: "mdi:cash-multiple",
  },
  {
    title: "Employee Safety",
    description: "SOS alerts, escort tracking, and real-time monitoring ensure complete safety.",
    metric: "100%",
    icon: "mdi:shield-check",
  },
  {
    title: "Employee Satisfaction",
    description: "Real-time tracking and notifications improve the commute experience.",
    metric: "4.8/5",
    icon: "mdi:emoticon-happy",
  },
];

const CorporateTransportPage = () => {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Industries", url: "/industries" },
    { name: "Corporate Transport", url: "/industries/corporate-transport" },
  ];

  const pageSchemas = [
    generateServiceSchema({
      name: "Corporate Transport Solutions",
      description: "AFM employee transportation management for enterprises with shift-based scheduling, real-time tracking, and safety features.",
      url: "/industries/corporate-transport",
    }),
    generateBreadcrumbSchema(breadcrumbs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      
      <IndustryHero
        badge="Corporate Transport"
        title="Every Employee On Time."
        highlight="Every Commute Safe."
        description="AFM manages your complete employee transportation — shift-based pickups, cab allocation, real-time tracking, rostering, route optimization, and safety features. Give your workforce a reliable commute experience."
      />

      <IndustryProducts
        title="How AFM Helps Enterprises"
        subtitle="AFM is the complete employee transportation platform — giving you full control over shift-based transport, cab allocation, and employee safety. Track every cab, monitor every trip, and ensure every employee reaches safely."
        products={corporateTransportProducts}
      />

      {/* <IndustryUseCases
        title="Corporate Transport Success Stories"
        subtitle="See how enterprises are transforming employee transportation with AFM."
        useCases={corporateTransportUseCases}
      /> */}

      <IndustryBenefits
        title="The AFM Corporate Transport Advantage"
        subtitle="Measurable improvements across your employee transportation."
        benefits={corporateTransportBenefits}
      />

      <IndustryCTA
        title="Ready to Transform Your Employee Transport?"
        description="Schedule a demo to see how AFM manages shift-based pickups, real-time tracking, and employee safety — tailored to your organization."
        primaryCTA={{ text: "Schedule Demo", href: "/contact" }}
        secondaryCTA={{ text: "Explore AFM", href: "/solutions/afm" }}
      />
    </>
  );
};

export default CorporateTransportPage;
