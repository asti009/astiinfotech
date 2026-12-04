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
  title: "Healthcare Solutions - Video KYC, Patient Verification & AI Analytics",
  description: "Transform healthcare operations with Asti Infotech's products. Video KYC for patient onboarding, AI-powered analytics, field force management for medical reps, and secure digital verification solutions.",
  keywords: [
    "healthcare video KYC",
    "patient identity verification",
    "medical rep tracking",
    "healthcare AI solutions",
    "pharma field force management",
  ],
  openGraph: {
    title: "Healthcare Solutions | Asti Infotech",
    description: "Video KYC, AI analytics, and field force solutions for healthcare providers and pharma companies.",
    url: `${siteConfig.url}/industries/healthcare`,
  },
  alternates: {
    canonical: `${siteConfig.url}/industries/healthcare`,
  },
};

const heroStats = [
  { value: "500+", label: "Healthcare Clients" },
  { value: "2M+", label: "Patient Verifications" },
  { value: "99.9%", label: "Verification Accuracy" },
  { value: "60%", label: "Faster Onboarding" },
];

const healthcareProducts = [
  {
    name: "Video KYC",
    tagline: "HIPAA-Compliant Patient Verification",
    description: "Streamline patient onboarding with secure video-based identity verification. Reduce registration time from hours to minutes while maintaining complete regulatory compliance.",
    icon: "mdi:video-account",
    features: [
      "Live video patient verification",
      "AI-powered document validation",
      "Aadhaar & insurance card verification",
      "Secure audit trails for compliance",
    ],
    link: "/solutions/video-kyc",
  },
  {
    name: "Asti AI",
    tagline: "Intelligent Healthcare Analytics",
    description: "Leverage AI to analyze patient data, predict health trends, and optimize hospital operations. Make data-driven decisions with real-time insights.",
    icon: "mdi:brain",
    features: [
      "Predictive patient flow analytics",
      "Resource utilization optimization",
      "Clinical decision support",
      "Real-time operational dashboards",
    ],
    link: "/solutions/ai-assist",
  },
  {
    name: "AFM",
    tagline: "Pharma Field Force Management",
    description: "Track and manage your pharmaceutical sales representatives with GPS tracking, visit verification, and real-time reporting.",
    icon: "mdi:map-marker-account",
    features: [
      "Medical rep GPS tracking",
      "Doctor visit verification",
      "Sample distribution tracking",
      "Territory coverage analytics",
    ],
    link: "/solutions/afm",
  },
  {
    name: "DialTM",
    tagline: "Healthcare Communication Hub",
    description: "Unified communication platform for patient engagement, appointment reminders, and follow-up management.",
    icon: "mdi:phone-message",
    features: [
      "Automated appointment reminders",
      "Patient follow-up campaigns",
      "Multi-channel communication",
      "Healthcare call analytics",
    ],
    link: "/solutions/dialtm",
  },
];

const healthcareUseCases = [
  {
    title: "Patient Onboarding",
    challenge: "A multi-specialty hospital was spending 45+ minutes per patient on registration, with manual document verification causing long wait times.",
    solution: "Implemented Video KYC for instant patient verification, integrating with their HMS for seamless data flow. Patients can now complete registration from home.",
    product: "Video KYC",
    results: [
      "Registration time reduced from 45 minutes to 8 minutes",
      "Patient satisfaction scores improved by 40%",
      "Front desk staff productivity increased by 3x",
      "Zero compliance issues in regulatory audits",
    ],
    icon: "mdi:shield-check",
  },
  {
    title: "Pharma Sales Tracking",
    challenge: "A pharmaceutical company had no visibility into their 500+ medical reps' field activities. Fake visit reports were affecting sales integrity.",
    solution: "Deployed AFM with geo-fenced visit verification, real-time tracking, and digital expense management.",
    product: "AFM",
    results: [
      "Visit authenticity improved to 98%",
      "Field productivity increased by 35%",
      "Expense fraud reduced by 90%",
      "Territory coverage optimized by 25%",
    ],
    icon: "mdi:map-marker-path",
  },
  {
    title: "Hospital Operations",
    challenge: "A hospital chain was struggling with unpredictable patient volumes, leading to staff shortages during peak hours.",
    solution: "Implemented Asti AI for predictive analytics, analyzing historical data to forecast patient flow and optimize resource allocation.",
    product: "Asti AI",
    results: [
      "Patient wait times reduced by 50%",
      "Staff utilization improved by 30%",
      "Operational costs reduced by ₹2 Cr annually",
      "Emergency response time improved by 40%",
    ],
    icon: "mdi:chart-timeline-variant",
  },
];

const healthcareBenefits = [
  {
    title: "Faster Patient Care",
    description: "Reduce administrative time and get patients to care faster with automated verification.",
    metric: "60%",
    icon: "mdi:lightning-bolt",
  },
  {
    title: "Compliance Ready",
    description: "Built-in HIPAA, NABH, and regulatory compliance with complete audit trails.",
    metric: "100%",
    icon: "mdi:shield-check",
  },
  {
    title: "Cost Reduction",
    description: "Lower operational costs through automation and optimized resource allocation.",
    metric: "40%",
    icon: "mdi:trending-down",
  },
  {
    title: "Data-Driven Insights",
    description: "Make informed decisions with AI-powered analytics and real-time dashboards.",
    metric: "3x",
    icon: "mdi:chart-areaspline",
  },
];

const HealthcarePage = () => {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Industries", url: "/industries" },
    { name: "Healthcare", url: "/industries/healthcare" },
  ];

  const pageSchemas = [
    generateServiceSchema({
      name: "Healthcare Solutions",
      description: "Video KYC, AI analytics, and field force management solutions for healthcare providers.",
      url: "/industries/healthcare",
    }),
    generateBreadcrumbSchema(breadcrumbs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      
      <IndustryHero
        badge="Healthcare"
        title="Transform Healthcare with"
        highlight="Asti's Digital Solutions"
        description="From patient verification to pharma field force management, our products help healthcare organizations deliver better care, ensure compliance, and optimize operations."
        stats={heroStats}
      />

      <IndustryProducts
        title="Products for Healthcare"
        subtitle="Purpose-built solutions addressing the unique challenges of hospitals, clinics, and pharmaceutical companies."
        products={healthcareProducts}
      />

      <IndustryUseCases
        title="Real Healthcare Transformations"
        subtitle="See how healthcare organizations are achieving measurable results with our solutions."
        useCases={healthcareUseCases}
      />

      <IndustryBenefits
        title="The Asti Healthcare Advantage"
        subtitle="Measurable improvements across your healthcare operations."
        benefits={healthcareBenefits}
      />

      <IndustryCTA
        title="Ready to Transform Your Healthcare Operations?"
        description="Join 500+ healthcare organizations using Asti products. Schedule a demo to see how our solutions can help you."
        primaryCTA={{ text: "Schedule Demo", href: "/contact" }}
        secondaryCTA={{ text: "View All Products", href: "/solutions" }}
      />

      <Location />
    </>
  );
};

export default HealthcarePage;
