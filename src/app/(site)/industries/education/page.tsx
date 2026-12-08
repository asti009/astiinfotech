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

// Products for Education
const educationProducts = [
  {
    name: "IMPRINT",
    tagline: "Complete School Security Platform",
    description:
      "End-to-end school security solution with GPS tracking, RFID attendance, real-time alerts, and parent mobile apps. Ensure every child's safety from pickup to drop-off.",
    icon: "mdi:shield-check",
    features: [
      "RFID-based student attendance",
      "Real-time parent notifications",
      "Driver behavior monitoring",
      "Emergency SOS alerts",
    ],
    link: "/solutions/imprint",
  },
  {
    name: "TRAKOM",
    tagline: "School Bus Fleet Management",
    description:
      "Comprehensive fleet management for school transport with route optimization, live tracking, and maintenance scheduling. Ensure safe, efficient school transportation.",
    icon: "mdi:map-marker-path",
    features: [
      "Live GPS bus tracking",
      "Route optimization",
      "Fuel consumption monitoring",
      "Maintenance alerts",
    ],
    link: "/solutions/trakom",
  },
  {
    name: "AFM",
    tagline: "Campus Staff Management",
    description:
      "Track and manage school staff, security personnel, and maintenance teams. Ensure complete campus coverage with real-time location tracking and task management.",
    icon: "mdi:account-group",
    features: [
      "Security guard tracking",
      "Maintenance staff management",
      "Geo-fenced attendance",
      "Duty schedule management",
    ],
    link: "/solutions/afm",
  },
  {
    name: "DialTM",
    tagline: "School Communication Platform",
    description:
      "Unified communication for schools with automated parent notifications, emergency broadcasts, and fee reminders. Keep parents informed and engaged.",
    icon: "mdi:phone-message",
    features: [
      "Automated parent notifications",
      "Emergency alert broadcasts",
      "Fee reminder campaigns",
      "Event announcements",
    ],
    link: "/solutions/dialtm",
  },
];

// Use Cases
const educationUseCases = [
  {
    title: "School Bus Safety",
    challenge:
      "A school with 50 buses had no real-time visibility into bus locations. Parents constantly called the school asking about delays, and there were concerns about student safety during transit.",
    solution:
      "Implemented IMPRINT with GPS trackers on all buses, RFID cards for students, and a parent mobile app. Parents now track their child's bus in real-time and receive instant boarding notifications.",
    product: "IMPRINT",
    results: [
      "Parent complaint calls reduced by 95%",
      "Zero safety incidents in 2 years",
      "Bus route efficiency improved by 25%",
      "98% parent app adoption rate",
    ],
    icon: "mdi:bus-school",
  },
  {
    title: "Fleet Optimization",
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
    title: "Campus Security",
    challenge:
      "A large university campus had difficulty ensuring security guard coverage across all areas. Manual check-in systems were unreliable, and patrol compliance was low.",
    solution:
      "Implemented AFM for security staff with geo-fenced checkpoints, real-time tracking, and automated patrol verification. Guards must physically visit checkpoints to log attendance.",
    product: "AFM",
    results: [
      "Patrol compliance increased to 98%",
      "Security incidents reduced by 60%",
      "Guard productivity improved by 40%",
      "Response time to emergencies cut by 50%",
    ],
    icon: "mdi:shield-lock",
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
        title="Secure Schools with"
        highlight="Asti's Safety Solutions"
        description="From school bus tracking to campus security, our products protect students and give parents peace of mind. Trusted by 1,500+ schools across India."
      />

      <IndustryProducts
        title="Products for Education"
        subtitle="Comprehensive safety and management solutions designed specifically for schools, colleges, and educational institutions."
        products={educationProducts}
      />

      <IndustryUseCases
        title="Schools Achieving Results"
        subtitle="See how educational institutions are enhancing student safety and operational efficiency."
        useCases={educationUseCases}
      />

      <IndustryBenefits
        title="The Asti Education Advantage"
        subtitle="Measurable improvements in safety, trust, and operations."
        benefits={educationBenefits}
      />

      <IndustryCTA
        title="Ready to Secure Your School?"
        description="Join 1,500+ schools using Asti's safety solutions. Schedule a demo to see IMPRINT and TRAKOM in action."
        primaryCTA={{ text: "Schedule School Demo", href: "/contact" }}
        secondaryCTA={{ text: "View Safety Solutions", href: "/solutions" }}
      />

      <Location />
    </>
  );
};

export default EducationPage;
