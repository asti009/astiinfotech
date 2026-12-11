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
  title: "Logistics Solutions | TRAKOM Fleet Tracking & IMPRINT Field Force | Asti Infotech",
  description: "Complete logistics solutions with TRAKOM for fleet tracking, route optimization, and fuel monitoring, plus IMPRINT for delivery agent tracking and field force management.",
  keywords: [
    "logistics fleet tracking",
    "delivery management software",
    "route optimization",
    "GPS fleet management",
    "delivery agent tracking",
    "logistics field force",
    "fleet monitoring",
    "last mile delivery tracking",
  ],
  openGraph: {
    title: "Logistics Solutions | Asti Infotech",
    description: "TRAKOM for fleet tracking and IMPRINT for delivery agent management — complete logistics visibility.",
    url: `${siteConfig.url}/industries/logistics`,
  },
  alternates: {
    canonical: `${siteConfig.url}/industries/logistics`,
  },
};

// Products - TRAKOM for Fleet, IMPRINT for Field Force
const logisticsProducts = [
  {
    name: "TRAKOM",
    tagline: "Fleet Tracking & Management",
    description: "Real-time GPS tracking for your entire logistics fleet. Monitor vehicle locations, optimize routes, track fuel consumption, and analyze driver behavior — all from a single dashboard. Reduce operational costs and improve delivery efficiency.",
    icon: "mdi:truck-fast-outline",
    features: [
      "Live GPS tracking with real-time location updates",
      "AI-powered route optimization",
      "Fuel consumption monitoring & theft detection",
      "Driver behavior scoring & safety alerts",
    ],
    link: "/solutions/trakom",
  },
  {
    name: "IMPRINT",
    tagline: "Delivery Agent Tracking",
    description: "Track delivery agents and field executives in real-time. Verify deliveries with geo-tagged proof, manage daily beats, capture digital proof of delivery, and monitor field activities across multiple locations.",
    icon: "mdi:map-marker-account",
    features: [
      "Live tracking of delivery agents & field staff",
      "Geo-tagged delivery verification with photo proof",
      "Beat planning for optimized delivery routes",
      "Digital task assignment & completion tracking",
    ],
    link: "/solutions/imprint",
  },
];

const logisticsUseCases = [
  {
    title: "Fleet Optimization & Cost Reduction",
    challenge: "A logistics company with 300 trucks was losing money on inefficient routes and excessive fuel consumption. No visibility into vehicle locations or driver behavior.",
    solution: "Deployed TRAKOM across the entire fleet with AI-powered route optimization, real-time tracking, and fuel monitoring.",
    product: "TRAKOM",
    results: [
      "Fuel costs reduced by 28%",
      "On-time delivery improved to 96%",
      "Vehicle utilization up by 35%",
      "Annual savings of ₹2.5 Cr",
    ],
    icon: "mdi:chart-timeline-variant-shimmer",
  },
  {
    title: "Delivery Agent Tracking",
    challenge: "A distribution company with 200+ delivery agents had no visibility into field activities. Managers couldn't verify if deliveries were completed on time.",
    solution: "Deployed IMPRINT for real-time agent tracking with geo-tagged delivery verification and digital proof of delivery.",
    product: "IMPRINT",
    results: [
      "100% visibility into delivery operations",
      "Delivery disputes reduced by 85%",
      "Agent productivity improved by 25%",
      "Real-time alerts for delayed deliveries",
    ],
    icon: "mdi:truck-delivery-outline",
  },
  {
    title: "Last Mile Delivery",
    challenge: "An e-commerce fulfillment company struggled with last-mile visibility. Customers complained about inaccurate ETAs and missing deliveries.",
    solution: "Implemented TRAKOM for fleet tracking and IMPRINT for delivery agents with customer notification integration.",
    product: "TRAKOM + IMPRINT",
    results: [
      "Customer complaints reduced by 70%",
      "Failed delivery disputes eliminated",
      "Delivery efficiency up by 40%",
      "Customer satisfaction at 4.8/5",
    ],
    icon: "mdi:package-variant-closed-check",
  },
];

const logisticsBenefits = [
  {
    title: "Fleet Visibility",
    description: "Real-time tracking of all vehicles and delivery agents with live location updates.",
    metric: "100%",
    icon: "mdi:eye-outline",
  },
  {
    title: "Fuel Savings",
    description: "Optimized routes and driver behavior monitoring reduce fuel consumption.",
    metric: "28%↓",
    icon: "mdi:gas-station",
  },
  {
    title: "Delivery Accuracy",
    description: "Geo-tagged verification ensures every delivery is authentic and on-time.",
    metric: "96%",
    icon: "mdi:package-variant-closed-check",
  },
  {
    title: "Operational Efficiency",
    description: "Better route planning and task allocation improves overall productivity.",
    metric: "35%↑",
    icon: "mdi:trending-up",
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
      description: "TRAKOM fleet tracking and IMPRINT delivery agent management for logistics companies.",
      url: "/industries/logistics",
    }),
    generateBreadcrumbSchema(breadcrumbs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      
      <IndustryHero
        badge="Logistics"
        title="Every Vehicle Tracked."
        highlight="Every Delivery Verified."
        description="TRAKOM tracks your fleet with real-time GPS, route optimization, and fuel monitoring. IMPRINT tracks your delivery agents with geo-tagged verification and digital proof of delivery."
      />

      <IndustryProducts
        title="Solutions for Logistics"
        subtitle="TRAKOM gives you complete fleet visibility — track vehicles, optimize routes, and monitor fuel. IMPRINT tracks your delivery agents and field staff with geo-tagged delivery verification."
        products={logisticsProducts}
      />

      <IndustryUseCases
        title="Logistics Success Stories"
        subtitle="See how logistics companies are transforming operations with TRAKOM and IMPRINT."
        useCases={logisticsUseCases}
      />

      <IndustryBenefits
        title="The Asti Logistics Advantage"
        subtitle="Measurable improvements across your logistics operations."
        benefits={logisticsBenefits}
      />

      <IndustryCTA
        title="Ready to Optimize Your Logistics?"
        description="Schedule a demo to see how TRAKOM tracks your fleet and IMPRINT monitors your delivery agents — tailored to your logistics workflows."
        primaryCTA={{ text: "Schedule Demo", href: "/contact" }}
        secondaryCTA={{ text: "Explore TRAKOM", href: "/solutions/trakom" }}
      />
    </>
  );
};

export default LogisticsPage;
