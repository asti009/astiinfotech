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
  ],
  openGraph: {
    title: "Education Solutions | Asti Infotech",
    description: "IMPRINT and TRAKOM solutions for school bus tracking, student safety, and campus security.",
    url: `${siteConfig.url}/industries/education`,
  },
  alternates: {
    canonical: `${siteConfig.url}/industries/education`,
  },
};

const heroStats = [
  { value: "1,500+", label: "Schools Protected" },
  { value: "1M+", label: "Students Tracked Daily" },
  { value: "98%", label: "Parent Satisfaction" },
  { value: "90%", label: "Safety Incidents Reduced" },
];

const educationProducts = [
  {
    name: "IMPRINT",
    tagline: "Complete School Security Platform",
    description: "End-to-end school security solution with GPS tracking, RFID attendance, real-time alerts, and parent mobile apps. Ensure every child's safety from pickup to drop-off.",
    icon: "mdi:shield-account",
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
    description: "Comprehensive fleet management for school transport with route optimization, live tracking, and maintenance scheduling.",
    icon: "mdi:bus-school",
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
    description: "Track and manage school staff, security personnel, and maintenance teams with real-time location tracking and task management.",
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
    description: "Unified communication for schools with automated parent notifications, emergency broadcasts, and fee reminders.",
    icon: "mdi:message-text-clock",
    features: [
      "Automated parent notifications",
      "Emergency alert broadcasts",
      "Fee reminder campaigns",
      "Event announcements",
    ],
    link: "/solutions/dialtm",
  },
];

const educationUseCases = [
  {
    title: "School Bus Safety",
    challenge: "A school with 50 buses had no real-time visibility into bus locations. Parents constantly called the school asking about delays.",
    solution: "Implemented IMPRINT with GPS trackers on all buses, RFID cards for students, and a parent mobile app.",
    product: "IMPRINT",
    results: [
      "Parent complaint calls reduced by 95%",
      "Zero safety incidents in 2 years",
      "Bus route efficiency improved by 25%",
      "98% parent app adoption rate",
    ],
    icon: "mdi:bus-clock",
  },
  {
    title: "Fleet Optimization",
    challenge: "A school chain with 200 buses was spending excessively on fuel and maintenance. No centralized view of fleet health.",
    solution: "Deployed TRAKOM for comprehensive fleet management with centralized dashboard and predictive maintenance.",
    product: "TRAKOM",
    results: [
      "Fuel costs reduced by 20%",
      "Maintenance costs down by 35%",
      "Fleet utilization improved by 30%",
      "Driver safety scores improved by 45%",
    ],
    icon: "mdi:chart-line-variant",
  },
  {
    title: "Campus Security",
    challenge: "A large university campus had difficulty ensuring security guard coverage. Manual check-in systems were unreliable.",
    solution: "Implemented AFM for security staff with geo-fenced checkpoints and automated patrol verification.",
    product: "AFM",
    results: [
      "Patrol compliance increased to 98%",
      "Security incidents reduced by 60%",
      "Guard productivity improved by 40%",
      "Response time to emergencies cut by 50%",
    ],
    icon: "mdi:security",
  },
];

const educationBenefits = [
  {
    title: "Student Safety First",
    description: "Real-time tracking and instant alerts ensure every student is protected throughout their journey.",
    metric: "100%",
    icon: "mdi:shield-check",
  },
  {
    title: "Parent Trust",
    description: "Transparent communication and real-time visibility build strong parent confidence.",
    metric: "98%",
    icon: "mdi:heart",
  },
  {
    title: "Operational Savings",
    description: "Optimize routes, reduce fuel costs, and improve fleet utilization with data-driven management.",
    metric: "30%",
    icon: "mdi:trending-down",
  },
  {
    title: "Zero Incidents",
    description: "Proactive monitoring and instant alerts help prevent safety incidents before they occur.",
    metric: "90%↓",
    icon: "mdi:alert-circle-check",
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
      description: "IMPRINT school security, TRAKOM bus tracking, and campus management solutions.",
      url: "/industries/education",
    }),
    generateBreadcrumbSchema(breadcrumbs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      
      <IndustryHero
        badge="Education"
        title="Secure Schools with"
        highlight="Asti's Safety Solutions"
        description="From school bus tracking to campus security, our products protect students and give parents peace of mind. Trusted by 1,500+ schools across India."
        stats={heroStats}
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
        primaryCTA={{ text: "Schedule Demo", href: "/contact" }}
        secondaryCTA={{ text: "View Safety Solutions", href: "/solutions" }}
      />

      <Location />
    </>
  );
};

export default EducationPage;
