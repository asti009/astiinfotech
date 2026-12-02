import ProductPage from "@/app/components/Solutions/ProductPage";
import { Metadata } from "next";
import JsonLd from "@/app/components/SEO/JsonLd";
import { generateProductSchema, generateBreadcrumbSchema, generateFAQSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/config";

export const metadata: Metadata = {
  title: "Workspace - Smart Office & Desk Booking System",
  description: "Workspace is a smart office management system with desk booking, meeting room scheduling, visitor management, space utilization analytics, and hybrid work support for modern enterprises.",
  keywords: [
    "desk booking system",
    "meeting room booking software",
    "office space management",
    "hybrid workplace software",
    "visitor management system",
    "hot desking software",
    "workspace booking app",
    "office utilization analytics",
    "smart office solution",
    "workplace management platform",
  ],
  openGraph: {
    title: "Workspace - Smart Office Management | Asti Infotech",
    description: "Smart office management with desk booking, meeting room scheduling, and space utilization analytics.",
    url: `${siteConfig.url}/solutions/workspace`,
    type: "website",
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: "Workspace Smart Office" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Workspace - Smart Office Management",
    description: "Desk booking and meeting room scheduling for hybrid workplaces.",
  },
  alternates: {
    canonical: `${siteConfig.url}/solutions/workspace`,
  },
};

const workspaceFaqs = [
  { question: "What is Workspace?", answer: "Workspace is a smart office management platform that enables desk booking, meeting room scheduling, visitor management, and space utilization analytics for modern hybrid workplaces." },
  { question: "Does Workspace support hybrid work?", answer: "Yes, Workspace is designed for hybrid work environments, allowing employees to book desks and meeting rooms based on their office days." },
  { question: "Can Workspace integrate with calendar apps?", answer: "Yes, Workspace integrates with Microsoft 365, Google Workspace, and other calendar applications for seamless scheduling." },
];

const WorkspacePage = () => {
  const features = [
    { title: "Desk Booking", description: "Easy hot desk and assigned desk booking with floor map visualization.", icon: "solar:armchair-bold" },
    { title: "Meeting Room Scheduling", description: "Book meeting rooms with equipment, catering, and attendee management.", icon: "solar:calendar-bold" },
    { title: "Visitor Management", description: "Digital visitor registration, pre-registration, and badge printing.", icon: "solar:user-plus-bold" },
    { title: "Space Analytics", description: "Real-time occupancy tracking and space utilization insights.", icon: "solar:graph-new-bold" },
    { title: "Mobile App", description: "Employee app for booking, check-in, and finding colleagues.", icon: "solar:smartphone-bold" },
    { title: "Integration Hub", description: "Seamless integration with HRMS, access control, and calendar apps.", icon: "solar:widget-add-bold" },
  ];

  const stats = [
    { value: "30%", label: "Space Optimization" },
    { value: "50%", label: "Admin Time Saved" },
    { value: "100K+", label: "Bookings Monthly" },
    { value: "95%", label: "User Satisfaction" },
  ];

  const useCases = [
    "Corporate headquarters",
    "Co-working spaces",
    "IT and tech companies",
    "Banking and financial services",
    "Consulting firms",
    "Multi-location enterprises",
  ];

  const integrations = ["Microsoft 365", "Google Workspace", "Slack", "Teams", "Access Control", "HRMS"];

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Solutions", url: "/solutions" },
    { name: "Workspace", url: "/solutions/workspace" },
  ];

  const pageSchemas = [
    generateProductSchema({
      name: "Workspace - Smart Office Management System",
      description: "Smart office platform for desk booking, meeting room scheduling, visitor management, and space analytics.",
      url: "/solutions/workspace",
      features: features.map(f => f.title),
    }),
    generateBreadcrumbSchema(breadcrumbs),
    generateFAQSchema(workspaceFaqs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      <ProductPage
        name="Workspace"
        tagline="Smart Office Management"
        description="Modern workplace management platform that optimizes office space utilization with intelligent desk booking, meeting room scheduling, and comprehensive analytics for hybrid work environments."
        heroImage="/images/team/teamCTA.avif"
        features={features}
        stats={stats}
        useCases={useCases}
        integrations={integrations}
      />
    </>
  );
};

export default WorkspacePage;
