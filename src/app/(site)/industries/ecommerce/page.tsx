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
import Location from "@/app/components/Contact/OfficeLocation";

export const metadata: Metadata = {
  title: "E-Commerce Solutions - Delivery Tracking, Fleet Management & Seller Verification",
  description: "Scale your e-commerce operations with Asti's AFM for delivery tracking, TRAKOM for fleet management, and Video KYC for seller verification.",
  keywords: [
    "ecommerce delivery tracking",
    "last mile delivery solution",
    "delivery fleet management",
    "seller verification KYC",
    "ecommerce logistics India",
  ],
  openGraph: {
    title: "E-Commerce Solutions | Asti Infotech",
    description: "AFM delivery tracking, TRAKOM fleet management, and Video KYC for e-commerce.",
    url: `${siteConfig.url}/industries/ecommerce`,
  },
  alternates: {
    canonical: `${siteConfig.url}/industries/ecommerce`,
  },
};

const heroStats = [
  { value: "10M+", label: "Deliveries Tracked" },
  { value: "40%", label: "Faster Delivery Times" },
  { value: "99.5%", label: "Delivery Success Rate" },
  { value: "4.8/5", label: "Customer Satisfaction" },
];

const ecommerceProducts = [
  {
    name: "AFM",
    tagline: "Delivery Personnel Management",
    description: "Real-time tracking of delivery agents with route optimization, digital proof of delivery, and automated notifications.",
    icon: "mdi:motorbike",
    features: [
      "Real-time delivery tracking",
      "Photo & signature POD",
      "Route optimization",
      "Failed delivery management",
    ],
    link: "/solutions/afm",
  },
  {
    name: "TRAKOM",
    tagline: "Logistics Fleet Management",
    description: "Manage your fulfillment fleet with GPS tracking, hub-to-hub visibility, and delivery scheduling.",
    icon: "mdi:truck-cargo-container",
    features: [
      "Hub-to-hub tracking",
      "Vehicle utilization analytics",
      "Delivery slot management",
      "Fleet cost optimization",
    ],
    link: "/solutions/trakom",
  },
  {
    name: "Video KYC",
    tagline: "Seller & Partner Verification",
    description: "Onboard sellers and delivery partners quickly with video-based identity verification.",
    icon: "mdi:store-check",
    features: [
      "Seller identity verification",
      "Delivery partner onboarding",
      "Document validation",
      "Fraud prevention",
    ],
    link: "/solutions/video-kyc",
  },
  {
    name: "DialTM",
    tagline: "Customer Communication Hub",
    description: "Automated notifications for order updates, delivery confirmations, and customer support.",
    icon: "mdi:message-badge",
    features: [
      "Order status notifications",
      "Delivery ETA updates",
      "Customer feedback collection",
      "Support automation",
    ],
    link: "/solutions/dialtm",
  },
];

const ecommerceUseCases = [
  {
    title: "Last Mile Delivery",
    challenge: "A D2C brand had no visibility into their 200 delivery partners. Customers complained about inaccurate delivery times.",
    solution: "Implemented AFM for all delivery partners with real-time tracking and digital POD (photo + signature + GPS).",
    product: "AFM",
    results: [
      "Delivery time accuracy improved to 95%",
      "WISMO queries reduced by 80%",
      "Failed delivery disputes eliminated",
      "Customer NPS increased by 35 points",
    ],
    icon: "mdi:package-variant-closed-check",
  },
  {
    title: "Fulfillment Logistics",
    challenge: "An e-commerce marketplace with 10 fulfillment centers had poor vehicle utilization. Trucks moved half-empty.",
    solution: "Deployed TRAKOM for the logistics fleet with load optimization and real-time hub-to-hub tracking.",
    product: "TRAKOM",
    results: [
      "Vehicle utilization improved by 45%",
      "Logistics costs reduced by 30%",
      "Inter-hub delivery time cut by 25%",
      "Complete shipment visibility achieved",
    ],
    icon: "mdi:warehouse",
  },
  {
    title: "Seller Onboarding",
    challenge: "A multi-vendor marketplace faced seller fraud issues. Fake sellers were opening accounts and disappearing.",
    solution: "Implemented Video KYC for mandatory seller verification with live ID verification and document validation.",
    product: "Video KYC",
    results: [
      "Seller fraud reduced by 95%",
      "Onboarding time cut from 7 days to 1 day",
      "Seller trust scores improved",
      "Zero fraudulent sellers in 12 months",
    ],
    icon: "mdi:shield-account",
  },
];

const ecommerceBenefits = [
  {
    title: "Faster Deliveries",
    description: "Route optimization and real-time tracking ensure faster deliveries.",
    metric: "40%",
    icon: "mdi:lightning-bolt",
  },
  {
    title: "Customer Trust",
    description: "Real-time tracking and digital POD build customer confidence.",
    metric: "4.8★",
    icon: "mdi:star",
  },
  {
    title: "Lower Costs",
    description: "Optimize logistics operations and reduce delivery costs.",
    metric: "30%↓",
    icon: "mdi:trending-down",
  },
  {
    title: "Zero Fraud",
    description: "Verified sellers and delivery partners ensure platform integrity.",
    metric: "95%↓",
    icon: "mdi:shield-lock",
  },
];

const EcommercePage = () => {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Industries", url: "/industries" },
    { name: "E-Commerce", url: "/industries/ecommerce" },
  ];

  const pageSchemas = [
    generateServiceSchema({
      name: "E-Commerce Solutions",
      description: "AFM delivery tracking, TRAKOM fleet management, and Video KYC for e-commerce.",
      url: "/industries/ecommerce",
    }),
    generateBreadcrumbSchema(breadcrumbs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      
      <IndustryHero
        badge="E-Commerce"
        title="Scale E-Commerce with"
        highlight="Asti's Delivery Solutions"
        description="From last-mile delivery to seller verification, our solutions help e-commerce companies deliver faster and build customer trust."
        stats={heroStats}
      />

      <IndustryProducts
        title="Products for E-Commerce"
        subtitle="End-to-end solutions for delivery management, logistics, and platform integrity."
        products={ecommerceProducts}
      />

      <IndustryUseCases
        title="E-Commerce Success Stories"
        subtitle="See how e-commerce companies are achieving delivery excellence with our solutions."
        useCases={ecommerceUseCases}
      />

      <IndustryBenefits
        title="The Asti E-Commerce Advantage"
        subtitle="Measurable improvements in delivery, costs, and customer satisfaction."
        benefits={ecommerceBenefits}
      />

      <IndustryCTA
        title="Ready to Scale Your E-Commerce Delivery?"
        description="Join 100+ e-commerce companies using Asti solutions. Schedule a demo today."
        primaryCTA={{ text: "Schedule Demo", href: "/contact" }}
        secondaryCTA={{ text: "View Delivery Solutions", href: "/solutions" }}
      />

      <Location />
    </>
  );
};

export default EcommercePage;
