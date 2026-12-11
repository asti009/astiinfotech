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
  title: "Education Solutions - School Bus Tracking, Student Safety & Campus Management",
  description: "Secure your educational institution with Asti's IMPRINT school security and TRAKOM bus tracking solutions. GPS tracking, RFID attendance, parent apps, and comprehensive campus safety.",
  keywords: [
    "school bus tracking India",
    "student safety system",
    "RFID student attendance",
    "parent notification app",
    "school GPS tracking",
    "campus security solutions",
    "education fleet management",
    "school transport safety",
  ],
  openGraph: {
    title: "Education Solutions | Asti Infotech",
    description: "IMPRINT and TRAKOM solutions for school bus tracking, student safety, and campus security.",
    url: `${siteConfig.url}/industries/education`,
    type: "website",
  },
  alternates: {
    canonical: `${siteConfig.url}/industries/education`,
  },
};

// Products for Education - Only TRAKOM
const educationProducts = [
  {
    name: "TRAKOM",
    tagline: "Complete School Bus Safety Platform",
    description:
      "End-to-end school bus tracking and student safety solution with GPS tracking, RFID attendance, real-time parent notifications, route optimization, and driver behavior monitoring. Ensure every child's safety from pickup to drop-off.",
    icon: "mdi:bus-school",
    features: [
      "Live GPS bus tracking",
      "RFID-based student attendance",
      "Real-time parent app notifications",
      "Route optimization & fuel monitoring",
    ],
    link: "/solutions/trakom",
  },
];

// Use Cases - Only TRAKOM
const educationUseCases = [
  {
    title: "School Bus Safety & Tracking",
    challenge:
      "A school with 50 buses had no real-time visibility into bus locations. Parents constantly called the school asking about delays, and there were concerns about student safety during transit.",
    solution:
      "Implemented TRAKOM with GPS trackers on all buses, RFID cards for students, and a parent mobile app. Parents now track their child's bus in real-time and receive instant boarding notifications.",
    product: "TRAKOM",
    results: [
      "Parent complaint calls reduced by 95%",
      "Zero safety incidents in 2 years",
      "Bus route efficiency improved by 25%",
      "98% parent app adoption rate",
    ],
    icon: "mdi:bus-school",
  },
  {
    title: "Fleet Optimization & Cost Savings",
    challenge:
      "A school chain with 200 buses across 15 campuses was spending excessively on fuel and maintenance. There was no centralized view of fleet health or driver behavior.",
    solution:
      "Deployed TRAKOM for comprehensive fleet management with centralized dashboard, predictive maintenance, and driver scoring. All bus data now flows into a single platform.",
    product: "TRAKOM",
    results: [
      "Fuel costs reduced by 20%",
      "Maintenance costs down by 35%",
      "Fleet utilization improved by 30%",
      "Driver safety scores improved by 45%",
    ],
    icon: "mdi:chart-line",
  },
  {
    title: "RFID Student Attendance",
    challenge:
      "A school had difficulty tracking which students boarded and exited buses. Manual headcounts were unreliable and time-consuming, leading to safety concerns.",
    solution:
      "Implemented TRAKOM's RFID attendance system with card-based check-in/check-out. Parents receive instant notifications when their child boards or exits the bus.",
    product: "TRAKOM",
    results: [
      "100% accurate student boarding records",
      "Instant parent notifications",
      "Boarding time reduced by 50%",
      "Complete audit trail for all trips",
    ],
    icon: "mdi:card-account-details",
  },
];

// Benefits
const educationBenefits = [
  {
    title: "Student Safety First",
    description: "Real-time tracking and instant alerts ensure every student is protected throughout their school journey.",
    metric: "100%",
    icon: "mdi:shield-account",
  },
  {
    title: "Parent Trust",
    description: "Transparent communication and real-time visibility build strong parent confidence in your institution.",
    metric: "98%",
    icon: "mdi:emoticon-happy",
  },
  {
    title: "Operational Savings",
    description: "Optimize routes, reduce fuel costs, and improve fleet utilization with data-driven fleet management.",
    metric: "30%",
    icon: "mdi:cash-multiple",
  },
  {
    title: "Zero Incidents",
    description: "Proactive monitoring and instant alerts help prevent safety incidents before they occur.",
    metric: "90%↓",
    icon: "mdi:shield-check",
  },
];

const EducationPage = () => {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Industries", url: "/industries" },
    { name: "Education", url: "/industries/education" },
  ];

  const pageSchemas = [
    generateServiceSchema({
      name: "Education Solutions",
      description: "IMPRINT school security, TRAKOM bus tracking, and campus management solutions for educational institutions.",
      url: "/industries/education",
    }),
    generateBreadcrumbSchema(breadcrumbs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      
      <IndustryHero
        badge="Education Industry"
        title="Secure School Transport with"
        highlight="TRAKOM Bus Tracking"
        description="Complete school bus safety with GPS tracking, RFID student attendance, real-time parent notifications, and route optimization. Trusted by 1,500+ schools across India."
      />

      <IndustryProducts
        title="How TRAKOM Helps Schools"
        subtitle="TRAKOM is the complete school bus safety platform — giving you real-time visibility into every bus, every student, and every trip. Track buses live, verify student attendance with RFID, notify parents instantly, and optimize routes for efficiency."
        products={educationProducts}
      />

      {/* <IndustryUseCases
        title="Schools Achieving Results"
        subtitle="See how educational institutions are enhancing student safety and operational efficiency."
        useCases={educationUseCases}
      /> */}

      <IndustryBenefits
        title="The Asti Education Advantage"
        subtitle="Measurable improvements in safety, trust, and operations."
        benefits={educationBenefits}
      />

      <IndustryCTA
        title="Ready to Secure Your School Transport?"
        description="Join 1,500+ schools using TRAKOM for school bus safety. Schedule a demo to see live tracking, RFID attendance, and parent notifications in action."
        primaryCTA={{ text: "Schedule School Demo", href: "/contact" }}
        secondaryCTA={{ text: "Explore TRAKOM", href: "/solutions/trakom" }}
      />

      {/* <Location /> */}
    </>
  );
};

export default EducationPage;
