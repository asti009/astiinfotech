import ProductPage from "@/app/components/Solutions/ProductPage";
import { Metadata } from "next";
import JsonLd from "@/app/components/SEO/JsonLd";
import { generateProductSchema, generateBreadcrumbSchema, generateFAQSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/config";
import { TRAKOMRfidAttendance } from "@/app/components/TRAKOM";

export const metadata: Metadata = {
  title: "TRAKOM - School Bus Tracking & Student Safety System",
  description: "TRAKOM is a comprehensive school bus tracking and student safety system with real-time GPS monitoring, RFID attendance, parent notifications, driver management, and route optimization for schools and educational institutions.",
  keywords: [
    "school bus tracking system",
    "student safety app",
    "school transport management",
    "RFID attendance system",
    "school bus GPS tracking",
    "parent notification app",
    "school vehicle tracking",
    "student transport safety",
    "school bus monitoring",
    "child safety tracking",
    "RFID student attendance",
    "automated attendance system",
    "school bus RFID",
  ],
  openGraph: {
    title: "TRAKOM - School Bus Tracking & Student Safety | Asti Infotech",
    description: "Real-time school bus tracking with RFID attendance, parent notifications, and comprehensive student safety features.",
    url: `${siteConfig.url}/solutions/trakom`,
    type: "website",
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: "TRAKOM School Bus Tracking" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "TRAKOM - School Bus Tracking & Student Safety",
    description: "School bus tracking with RFID attendance and real-time parent notifications.",
  },
  alternates: {
    canonical: `${siteConfig.url}/solutions/trakom`,
  },
};

const trakomFaqs = [
  { question: "What is TRAKOM?", answer: "TRAKOM is a comprehensive school bus tracking and student safety system that provides real-time GPS monitoring, RFID-based attendance, and instant parent notifications." },
  { question: "How does TRAKOM ensure student safety?", answer: "TRAKOM uses RFID cards for student boarding/alighting verification, sends instant notifications to parents, monitors driver behavior, and provides real-time bus location tracking." },
  { question: "Can parents track the school bus?", answer: "Yes, parents can track the school bus in real-time through the TRAKOM mobile app and receive notifications when their child boards or exits the bus." },
  { question: "How does RFID attendance work?", answer: "Students tap their unique RFID cards on a reader when boarding and exiting the bus. The system instantly records attendance with timestamp and GPS location, and sends automatic notifications to parents." },
  { question: "What happens if a student forgets their RFID card?", answer: "Teachers or bus attendants can manually mark attendance through the app. The system also supports backup attendance methods like QR codes and mobile verification." },
];

const TrakomPage = () => {
  const features = [
    { title: "Real-time Bus Tracking", description: "Track school buses in real-time with live location updates and ETA notifications.", icon: "solar:bus-bold" },
    { title: "RFID Attendance", description: "Automated student attendance using RFID cards when boarding and alighting.", icon: "solar:card-bold" },
    { title: "Parent Notifications", description: "Instant SMS and app notifications to parents about their child's location.", icon: "solar:bell-bing-bold" },
    { title: "Driver Management", description: "Monitor driver behavior, verify credentials, and track driving patterns.", icon: "solar:user-id-bold" },
    { title: "Route Optimization", description: "Optimize pickup and drop routes to minimize travel time.", icon: "solar:routing-bold" },
    { title: "Emergency Alerts", description: "Panic button and emergency alert system for immediate response.", icon: "solar:shield-warning-bold" },
  ];

  const stats = [
    { value: "500+", label: "Schools" },
    { value: "1M+", label: "Students Protected" },
    { value: "10K+", label: "Buses Tracked" },
    { value: "99.9%", label: "Uptime" },
  ];

  const useCases = [
    "K-12 schools and educational institutions",
    "College and university transport",
    "Daycare and preschool transport",
    "Special needs student transport",
    "School district fleet management",
    "Private school bus services",
  ];

  const integrations = ["School ERP", "Parent Apps", "SMS Gateways", "RFID Systems", "Google Maps", "Emergency Services"];

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Solutions", url: "/solutions" },
    { name: "TRAKOM", url: "/solutions/trakom" },
  ];

  const pageSchemas = [
    generateProductSchema({
      name: "TRAKOM - School Bus Tracking & Student Safety",
      description: "Comprehensive school bus tracking with RFID attendance, parent notifications, and student safety features.",
      url: "/solutions/trakom",
      features: features.map(f => f.title),
    }),
    generateBreadcrumbSchema(breadcrumbs),
    generateFAQSchema(trakomFaqs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      <ProductPage
        name="TRAKOM"
        tagline="School Bus Tracking & Student Safety"
        description="Complete school transport management solution ensuring student safety with real-time GPS tracking, RFID-based attendance, instant parent notifications, and comprehensive monitoring features."
        heroImage="/images/team/teamCTA.avif"
        features={features}
        stats={stats}
        useCases={useCases}
        integrations={integrations}
        beforeCta={<TRAKOMRfidAttendance />}
      />
    </>
  );
};

export default TrakomPage;
