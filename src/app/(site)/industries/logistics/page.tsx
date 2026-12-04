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
  title: "Logistics Solutions - Fleet Tracking, Route Optimization & Delivery Management",
  description: "Optimize your logistics operations with Asti's TRAKOM fleet management and AFM delivery tracking solutions. Real-time GPS tracking, route optimization, driver management.",
  keywords: [
    "logistics fleet tracking India",
    "delivery management system",
    "route optimization software",
    "GPS fleet management",
    "last mile delivery tracking",
  ],
  openGraph: {
    title: "Logistics Solutions | Asti Infotech",
    description: "TRAKOM fleet management and AFM delivery tracking for logistics companies.",
    url: `${siteConfig.url}/industries/logistics`,
  },
  alternates: {
    canonical: `${siteConfig.url}/industries/logistics`,
  },
};

const heroStats = [
  { value: "50,000+", label: "Vehicles Tracked" },
  { value: "30%", label: "Fuel Cost Savings" },
  { value: "25%", label: "Faster Deliveries" },
  { value: "99%", label: "Delivery Accuracy" },
];

const logisticsProducts = [
  {
    name: "TRAKOM",
    tagline: "Complete Fleet Management Platform",
    description: "End-to-end fleet visibility with GPS tracking, route optimization, fuel monitoring, and driver management.",
    icon: "mdi:truck-delivery",
    features: [
      "Live GPS vehicle tracking",
      "AI-powered route optimization",
      "Fuel consumption analytics",
      "Driver behavior scoring",
    ],
    link: "/solutions/trakom",
  },
  {
    name: "AFM",
    tagline: "Delivery Personnel Management",
    description: "Track and manage your delivery staff with real-time location tracking, task assignment, and proof of delivery.",
    icon: "mdi:map-marker-account",
    features: [
      "Real-time delivery tracking",
      "Digital proof of delivery",
      "Task assignment & routing",
      "Customer ETA notifications",
    ],
    link: "/solutions/afm",
  },
  {
    name: "VTMS",
    tagline: "Vehicle & Trip Management",
    description: "Comprehensive trip management with vehicle allocation, trip scheduling, expense tracking, and performance analytics.",
    icon: "mdi:calendar-clock",
    features: [
      "Trip scheduling & planning",
      "Vehicle allocation",
      "Trip expense management",
      "Performance reporting",
    ],
    link: "/solutions/vtms",
  },
  {
    name: "DialTM",
    tagline: "Logistics Communication Hub",
    description: "Automated customer notifications for shipment updates, delivery confirmations, and feedback collection.",
    icon: "mdi:message-processing",
    features: [
      "Automated delivery notifications",
      "Customer ETA updates",
      "Feedback collection",
      "Exception alerts",
    ],
    link: "/solutions/dialtm",
  },
];

const logisticsUseCases = [
  {
    title: "Fleet Optimization",
    challenge: "A logistics company with 500 trucks was losing money on inefficient routes and excessive fuel consumption.",
    solution: "Deployed TRAKOM across the entire fleet with AI-powered route optimization and real-time fuel monitoring.",
    product: "TRAKOM",
    results: [
      "Fuel costs reduced by 28%",
      "On-time delivery improved to 96%",
      "Vehicle utilization up by 35%",
      "Annual savings of ₹3.5 Cr",
    ],
    icon: "mdi:chart-timeline-variant-shimmer",
  },
  {
    title: "Last Mile Delivery",
    challenge: "An e-commerce fulfillment company struggled with last-mile visibility. Customers complained about inaccurate ETAs.",
    solution: "Implemented AFM for delivery executives with real-time tracking and digital POD (photo + signature + GPS).",
    product: "AFM",
    results: [
      "Customer complaints reduced by 70%",
      "Failed delivery disputes eliminated",
      "Delivery efficiency up by 40%",
      "Customer satisfaction at 4.8/5",
    ],
    icon: "mdi:package-variant-closed-check",
  },
  {
    title: "Cold Chain Logistics",
    challenge: "A pharma distribution company needed strict temperature compliance during transport. Manual logging was unreliable.",
    solution: "Integrated TRAKOM with temperature sensors for real-time cold chain monitoring and automated alerts.",
    product: "TRAKOM",
    results: [
      "100% temperature compliance",
      "Spoilage reduced by 95%",
      "Audit time cut by 80%",
      "Complete chain of custody records",
    ],
    icon: "mdi:thermometer-check",
  },
];

const logisticsBenefits = [
  {
    title: "Fuel Savings",
    description: "Reduce fuel costs with optimized routes and driver behavior improvements.",
    metric: "30%",
    icon: "mdi:gas-station",
  },
  {
    title: "On-Time Delivery",
    description: "AI-powered route optimization ensures deliveries happen on schedule.",
    metric: "96%",
    icon: "mdi:clock-check",
  },
  {
    title: "Fleet Utilization",
    description: "Maximize vehicle usage with smart allocation and trip optimization.",
    metric: "35%↑",
    icon: "mdi:truck-check",
  },
  {
    title: "Complete Visibility",
    description: "Real-time tracking of vehicles, shipments, and personnel.",
    metric: "100%",
    icon: "mdi:eye-check",
  },
];

const LogisticsPage = () => {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Industries", url: "/industries" },
    { name: "Logistics", url: "/industries/logistics" },
  ];

  const pageSchemas = [
    generateServiceSchema({
      name: "Logistics Solutions",
      description: "TRAKOM fleet management and AFM delivery tracking solutions for logistics companies.",
      url: "/industries/logistics",
    }),
    generateBreadcrumbSchema(breadcrumbs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      
      <IndustryHero
        badge="Logistics"
        title="Optimize Logistics with"
        highlight="Asti's Fleet Solutions"
        description="From fleet tracking to last-mile delivery, our solutions help logistics companies reduce costs, improve efficiency, and delight customers."
        stats={heroStats}
      />

      <IndustryProducts
        title="Products for Logistics"
        subtitle="End-to-end solutions for fleet management, delivery tracking, and supply chain visibility."
        products={logisticsProducts}
      />

      <IndustryUseCases
        title="Logistics Success Stories"
        subtitle="See how logistics companies are transforming operations with our solutions."
        useCases={logisticsUseCases}
      />

      <IndustryBenefits
        title="The Asti Logistics Advantage"
        subtitle="Measurable improvements across your logistics operations."
        benefits={logisticsBenefits}
      />

      <IndustryCTA
        title="Ready to Optimize Your Logistics?"
        description="Join 500+ logistics companies using Asti solutions. Schedule a demo to see TRAKOM and AFM in action."
        primaryCTA={{ text: "Schedule Demo", href: "/contact" }}
        secondaryCTA={{ text: "View Fleet Solutions", href: "/solutions" }}
      />

      <Location />
    </>
  );
};

export default LogisticsPage;
