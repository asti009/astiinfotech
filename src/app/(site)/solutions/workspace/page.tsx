import { Metadata } from "next";
import JsonLd from "@/app/components/SEO/JsonLd";
import { generateProductSchema, generateBreadcrumbSchema, generateFAQSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/config";
import {
  WorkspaceHero,
  WorkspaceFeatures,
  WorkspaceBenefits,
  WorkspaceHowItWorks,
  WorkspaceFAQ,
  WorkspaceCTA,
} from "@/app/components/Workspace";

export const metadata: Metadata = {
  title: "Desk & Parking Management - Smart Workspace Booking Solution | Asti Infotech",
  description: "Smart desk booking and parking management solution for hybrid workplaces. Book hot desks, reserve parking spots, manage meeting rooms, and optimize office space utilization with real-time analytics.",
  keywords: [
    "desk booking system",
    "hot desk booking software",
    "parking management software",
    "meeting room booking software",
    "office space management",
    "hybrid workplace software",
    "visitor management system",
    "parking spot reservation",
    "workspace booking app",
    "office utilization analytics",
    "smart office solution",
    "workplace management platform",
    "employee parking allocation",
    "desk reservation system",
    "office hoteling software",
  ],
  openGraph: {
    title: "Desk & Parking Management - Smart Workspace Booking | Asti Infotech",
    description: "Smart desk booking and parking management for hybrid workplaces. Real-time availability, floor maps, and space utilization analytics.",
    url: `${siteConfig.url}/solutions/workspace`,
    type: "website",
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: "Desk & Parking Management Solution" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Desk & Parking Management - Smart Workspace Booking",
    description: "Smart desk booking and parking management for hybrid workplaces with real-time availability.",
  },
  alternates: {
    canonical: `${siteConfig.url}/solutions/workspace`,
  },
};

const workspaceFaqs = [
  {
    question: "What is Desk & Parking Management?",
    answer: "Desk & Parking Management is a comprehensive workspace booking solution that enables employees to reserve desks, parking spots, and meeting rooms in hybrid work environments. It provides real-time availability, interactive floor maps, and analytics for space optimization.",
  },
  {
    question: "How does hot desk booking work?",
    answer: "Employees can browse available desks on an interactive floor map, filter by amenities (monitor, standing desk, etc.), and book their preferred spot for the day or in advance. The system shows real-time availability and allows neighbors to coordinate schedules.",
  },
  {
    question: "Can employees book parking spots in advance?",
    answer: "Yes, employees can reserve parking spots days or weeks in advance based on their office schedule. The system shows real-time parking availability, supports assigned spots for certain employees, and can integrate with parking access systems.",
  },
  {
    question: "Does it integrate with calendar apps like Outlook or Google Calendar?",
    answer: "Yes, the solution integrates seamlessly with Microsoft 365, Google Workspace, Slack, and Microsoft Teams. Desk and meeting room bookings sync automatically with your calendar.",
  },
  {
    question: "What analytics and reports are available?",
    answer: "The platform provides comprehensive analytics including space utilization rates, peak usage times, booking patterns, no-show rates, and occupancy trends. These insights help optimize office real estate and plan for growth.",
  },
  {
    question: "Is there a mobile app for employees?",
    answer: "Yes, employees can use our mobile app to book desks and parking on-the-go, check in upon arrival, find colleagues in the office, and manage their reservations from anywhere.",
  },
];

const WorkspacePage = () => {
  const features = [
    { title: "Desk Booking", description: "Easy hot desk and assigned desk booking with floor map visualization." },
    { title: "Parking Reservation", description: "Reserve parking spots in advance with real-time availability." },
    { title: "Meeting Room Scheduling", description: "Book meeting rooms with equipment and catering options." },
    { title: "Visitor Management", description: "Digital visitor registration and badge printing." },
    { title: "Space Analytics", description: "Real-time occupancy tracking and utilization insights." },
    { title: "Mobile App", description: "Employee app for booking and finding colleagues." },
  ];

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Solutions", url: "/solutions" },
    { name: "Desk & Parking Management", url: "/solutions/workspace" },
  ];

  const pageSchemas = [
    generateProductSchema({
      name: "Desk & Parking Management - Smart Workspace Booking Solution",
      description: "Smart desk booking and parking management solution for hybrid workplaces with real-time availability, floor maps, and space utilization analytics.",
      url: "/solutions/workspace",
      features: features.map(f => f.title),
    }),
    generateBreadcrumbSchema(breadcrumbs),
    generateFAQSchema(workspaceFaqs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      <WorkspaceHero />
      <WorkspaceFeatures />
      <WorkspaceBenefits />
      <WorkspaceHowItWorks />
      <WorkspaceFAQ />
      <WorkspaceCTA />
    </>
  );
};

export default WorkspacePage;
