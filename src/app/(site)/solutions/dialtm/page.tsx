import ProductPage from "@/app/components/Solutions/ProductPage";
import { Metadata } from "next";
import JsonLd from "@/app/components/SEO/JsonLd";
import { generateProductSchema, generateBreadcrumbSchema, generateFAQSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/config";

export const metadata: Metadata = {
  title: "DialTM - Employee Transport Management System",
  description: "DialTM is an AI-powered employee transport management system with roster management, route optimization, cab booking, real-time tracking, and compliance management for corporate offices and IT parks.",
  keywords: [
    "employee transport management",
    "corporate cab booking",
    "office transport system",
    "roster management software",
    "employee shuttle management",
    "corporate transport solution",
    "IT park transport management",
    "employee commute solution",
    "cab aggregator software",
    "transport compliance management",
  ],
  openGraph: {
    title: "DialTM - Employee Transport Management | Asti Infotech",
    description: "AI-powered employee transport with roster management, route optimization, and real-time tracking.",
    url: `${siteConfig.url}/solutions/dialtm`,
    type: "website",
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: "DialTM Employee Transport" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "DialTM - Employee Transport Management",
    description: "Corporate transport solution with roster management and real-time tracking.",
  },
  alternates: {
    canonical: `${siteConfig.url}/solutions/dialtm`,
  },
};

const dialtmFaqs = [
  { question: "What is DialTM?", answer: "DialTM is an AI-powered employee transport management system that handles roster management, route optimization, cab booking, and real-time tracking for corporate transport." },
  { question: "How does DialTM optimize routes?", answer: "DialTM uses AI algorithms to create optimal pickup/drop routes based on employee locations, shift timings, and traffic patterns to minimize travel time and costs." },
  { question: "Can employees book cabs through DialTM?", answer: "Yes, employees can book cabs through the DialTM mobile app for ad-hoc travel, late-night drops, and scheduled transport." },
];

const DialtmPage = () => {
  const features = [
    { title: "Roster Management", description: "Automated roster creation based on employee shifts, locations, and preferences.", icon: "solar:calendar-bold" },
    { title: "Route Optimization", description: "AI-powered routing to minimize travel time and maximize vehicle utilization.", icon: "solar:routing-bold" },
    { title: "Cab Booking", description: "Easy cab booking for employees with real-time availability and tracking.", icon: "solar:car-bold" },
    { title: "Real-time Tracking", description: "Live tracking of vehicles with ETA notifications and trip updates.", icon: "solar:map-point-wave-bold" },
    { title: "Compliance Management", description: "Automated compliance checks for vehicles, drivers, and safety protocols.", icon: "solar:shield-check-bold" },
    { title: "Analytics & Reports", description: "Comprehensive dashboards for cost analysis and operational insights.", icon: "solar:chart-bold" },
  ];

  const stats = [
    { value: "30%", label: "Cost Reduction" },
    { value: "200+", label: "Corporates" },
    { value: "1M+", label: "Trips Managed" },
    { value: "98%", label: "On-time Performance" },
  ];

  const useCases = [
    "IT and software companies",
    "BPO and call centers",
    "Manufacturing plants",
    "Corporate offices",
    "IT parks and tech hubs",
    "Healthcare institutions",
  ];

  const integrations = ["HRMS", "SAP", "Workday", "Cab Vendors", "Google Maps", "Access Control Systems"];

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Solutions", url: "/solutions" },
    { name: "DialTM", url: "/solutions/dialtm" },
  ];

  const pageSchemas = [
    generateProductSchema({
      name: "DialTM - Employee Transport Management System",
      description: "AI-powered employee transport management with roster optimization, cab booking, and real-time tracking.",
      url: "/solutions/dialtm",
      features: features.map(f => f.title),
    }),
    generateBreadcrumbSchema(breadcrumbs),
    generateFAQSchema(dialtmFaqs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      <ProductPage
        name="DialTM"
        tagline="Employee Transport Management System"
        description="AI-powered corporate transport solution that streamlines employee commute with intelligent roster management, route optimization, real-time tracking, and seamless booking experience."
        heroImage="/images/team/teamCTA.avif"
        features={features}
        stats={stats}
        useCases={useCases}
        integrations={integrations}
      />
    </>
  );
};

export default DialtmPage;
