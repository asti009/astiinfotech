import ProductPage from "@/app/components/Solutions/ProductPage";
import { Metadata } from "next";
import JsonLd from "@/app/components/SEO/JsonLd";
import { generateProductSchema, generateBreadcrumbSchema, generateFAQSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/config";

export const metadata: Metadata = {
  title: "VTMS - Vehicle Tracking & Fleet Management System",
  description: "VTMS is a comprehensive GPS vehicle tracking and fleet management system with real-time monitoring, route optimization, driver behavior analysis, fuel management, and maintenance scheduling for logistics and transportation companies.",
  keywords: [
    "vehicle tracking system",
    "GPS fleet management",
    "fleet tracking software India",
    "vehicle monitoring system",
    "logistics software",
    "truck tracking system",
    "GPS tracker for vehicles",
    "fleet management solution",
    "transport management system",
    "vehicle telematics",
  ],
  openGraph: {
    title: "VTMS - Vehicle Tracking & Fleet Management | Asti Infotech",
    description: "Comprehensive GPS vehicle tracking with real-time monitoring, route optimization, and driver behavior analysis.",
    url: `${siteConfig.url}/solutions/vtms`,
    type: "website",
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: "VTMS Vehicle Tracking System" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "VTMS - Vehicle Tracking & Fleet Management",
    description: "GPS fleet management with real-time tracking, route optimization, and comprehensive analytics.",
  },
  alternates: {
    canonical: `${siteConfig.url}/solutions/vtms`,
  },
};

const vtmsFaqs = [
  { question: "What is VTMS?", answer: "VTMS (Vehicle Tracking Management System) is a comprehensive GPS-based fleet management solution that provides real-time vehicle tracking, route optimization, driver behavior monitoring, and fuel management." },
  { question: "What types of vehicles can VTMS track?", answer: "VTMS can track any type of vehicle including trucks, buses, cars, two-wheelers, and construction equipment with GPS devices." },
  { question: "Does VTMS integrate with existing systems?", answer: "Yes, VTMS integrates seamlessly with ERP systems, fuel cards, toll systems, and third-party logistics platforms." },
];

const VtmsPage = () => {
  const features = [
    { title: "Real-time Vehicle Tracking", description: "Track your entire fleet in real-time with precise GPS location updates every few seconds.", icon: "solar:map-point-wave-bold" },
    { title: "Route Optimization", description: "AI-powered route planning to reduce fuel costs and delivery times.", icon: "solar:routing-bold" },
    { title: "Driver Behavior Analysis", description: "Monitor speeding, harsh braking, and idling to improve driver safety.", icon: "solar:user-check-bold" },
    { title: "Fuel Management", description: "Track fuel consumption, detect theft, and optimize fuel efficiency.", icon: "solar:gas-station-bold" },
    { title: "Maintenance Scheduling", description: "Automated maintenance alerts based on mileage and service intervals.", icon: "solar:settings-bold" },
    { title: "Geofencing & Alerts", description: "Create virtual boundaries and receive alerts for unauthorized movement.", icon: "solar:bell-bold" },
  ];

  const stats = [
    { value: "30%", label: "Fuel Savings" },
    { value: "25%", label: "Operational Cost Reduction" },
    { value: "40%", label: "Improved Fleet Utilization" },
    { value: "50K+", label: "Vehicles Tracked" },
  ];

  const useCases = [
    "Logistics and transportation companies",
    "E-commerce delivery fleet management",
    "Construction equipment tracking",
    "Corporate fleet management",
    "Rental vehicle monitoring",
    "Public transport management",
  ];

  const integrations = ["SAP", "Oracle", "Toll Systems", "Fuel Cards", "ERP Systems", "Google Maps"];

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Solutions", url: "/solutions" },
    { name: "VTMS", url: "/solutions/vtms" },
  ];

  const pageSchemas = [
    generateProductSchema({
      name: "VTMS - Vehicle Tracking Management System",
      description: "Comprehensive GPS vehicle tracking and fleet management with real-time monitoring, route optimization, and driver behavior analysis.",
      url: "/solutions/vtms",
      features: features.map(f => f.title),
    }),
    generateBreadcrumbSchema(breadcrumbs),
    generateFAQSchema(vtmsFaqs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      <ProductPage
        name="VTMS"
        tagline="Vehicle Tracking Management System"
        description="Comprehensive GPS-based fleet management solution that gives you complete visibility and control over your vehicles. Track, monitor, and optimize your fleet operations with real-time data and intelligent analytics."
        heroImage="/images/team/teamCTA.avif"
        features={features}
        stats={stats}
        useCases={useCases}
        integrations={integrations}
      />
    </>
  );
};

export default VtmsPage;
