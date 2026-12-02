import { Metadata } from "next";
import {
  LogisticsHero,
  LogisticsServices,
  LogisticsChallenges,
  LogisticsHighlights,
  LogisticsWhyUs,
  LogisticsTechStack,
  LogisticsEngagement,
  LogisticsFAQ,
  LogisticsCTA,
} from "@/app/components/Logistics";
import JsonLd from "@/app/components/SEO/JsonLd";
import { generateServiceSchema, generateBreadcrumbSchema, generateFAQSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/config";

export const metadata: Metadata = {
  title: "Logistics & Transportation Solutions - Fleet Management & Supply Chain",
  description: "Optimize logistics operations with Asti Infotech's AI-powered solutions. Fleet management systems, route optimization, warehouse management, supply chain visibility, and transportation management software.",
  keywords: [
    "logistics software India",
    "fleet management system",
    "transport management system",
    "route optimization software",
    "warehouse management system",
    "supply chain software",
    "last mile delivery solution",
    "freight management software",
    "vehicle tracking system",
    "logistics automation",
  ],
  openGraph: {
    title: "Logistics & Transportation Solutions | Asti Infotech",
    description: "AI-powered logistics: Fleet management, route optimization, warehouse management, and supply chain visibility.",
    url: `${siteConfig.url}/industries/logistics`,
    type: "website",
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: "Logistics Transportation Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Logistics & Transportation Solutions | Asti Infotech",
    description: "Fleet management and supply chain solutions for logistics companies.",
  },
  alternates: {
    canonical: `${siteConfig.url}/industries/logistics`,
  },
};

const logisticsFaqs = [
  { question: "What logistics solutions does Asti Infotech offer?", answer: "We offer fleet management systems, route optimization, warehouse management, supply chain visibility platforms, last-mile delivery solutions, freight management, and transportation management software." },
  { question: "Can your solutions integrate with existing logistics systems?", answer: "Yes, we integrate with ERP systems, e-commerce platforms, carrier networks, GPS devices, and other logistics systems through APIs and EDI." },
  { question: "Do you support real-time tracking?", answer: "Yes, our solutions provide real-time GPS tracking, live status updates, ETA predictions, and instant alerts for shipments and vehicles." },
];

const LogisticsPage = () => {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Industries", url: "/industries" },
    { name: "Logistics", url: "/industries/logistics" },
  ];

  const pageSchemas = [
    generateServiceSchema({
      name: "Logistics & Transportation Solutions",
      description: "AI-powered logistics solutions including fleet management, route optimization, warehouse management, and supply chain visibility.",
      url: "/industries/logistics",
    }),
    generateBreadcrumbSchema(breadcrumbs),
    generateFAQSchema(logisticsFaqs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      <LogisticsHero />
      <LogisticsChallenges />
      <LogisticsServices />
      <LogisticsHighlights />
      <LogisticsWhyUs />
      <LogisticsTechStack />
      <LogisticsEngagement />
      <LogisticsFAQ />
      <LogisticsCTA />
    </>
  );
};

export default LogisticsPage;
