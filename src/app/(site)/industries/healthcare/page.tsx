import { Metadata } from "next";
import {
  HealthcareHero,
  HealthcareImpact,
  HealthcareChallenges,
  HealthcareServices,
  HealthcareOutcomes,
  HealthcareCompliance,
  HealthcareWhyUs,
  HealthcareEngagement,
  HealthcareTechStack,
  HealthcareFAQ,
  HealthcareCTA,
} from "@/app/components/Healthcare";
import JsonLd from "@/app/components/SEO/JsonLd";
import { generateServiceSchema, generateBreadcrumbSchema, generateFAQSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/config";

export const metadata: Metadata = {
  title: "Healthcare IT Solutions - Hospital Management & Patient Care Systems",
  description: "Transform healthcare delivery with Asti Infotech's AI-powered solutions. Hospital management systems, telemedicine platforms, patient engagement apps, EHR/EMR systems, and healthcare analytics for hospitals and clinics.",
  keywords: [
    "healthcare IT solutions India",
    "hospital management system",
    "telemedicine platform",
    "patient engagement app",
    "EHR EMR software",
    "healthcare analytics",
    "clinical decision support",
    "medical practice management",
    "healthcare mobile app development",
    "HIPAA compliant software",
  ],
  openGraph: {
    title: "Healthcare IT Solutions | Asti Infotech",
    description: "AI-powered healthcare solutions: Hospital management, telemedicine, patient engagement, and EHR/EMR systems.",
    url: `${siteConfig.url}/industries/healthcare`,
    type: "website",
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: "Healthcare IT Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Healthcare IT Solutions | Asti Infotech",
    description: "AI-powered healthcare solutions for hospitals, clinics, and healthcare providers.",
  },
  alternates: {
    canonical: `${siteConfig.url}/industries/healthcare`,
  },
};

const healthcareFaqs = [
  { question: "What healthcare solutions does Asti Infotech offer?", answer: "We offer hospital management systems, telemedicine platforms, patient engagement apps, EHR/EMR systems, healthcare analytics, clinical decision support, and custom healthcare software development." },
  { question: "Are your healthcare solutions HIPAA compliant?", answer: "Yes, all our healthcare solutions are designed with security and compliance in mind, meeting HIPAA, HITECH, and other healthcare regulatory requirements." },
  { question: "Can you integrate with existing hospital systems?", answer: "Yes, we specialize in healthcare integrations including HL7, FHIR, and custom APIs to connect with existing EHR, billing, and laboratory systems." },
];

const HealthcarePage = () => {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Industries", url: "/industries" },
    { name: "Healthcare", url: "/industries/healthcare" },
  ];

  const pageSchemas = [
    generateServiceSchema({
      name: "Healthcare IT Solutions",
      description: "AI-powered healthcare solutions including hospital management, telemedicine, patient engagement, and EHR/EMR systems.",
      url: "/industries/healthcare",
    }),
    generateBreadcrumbSchema(breadcrumbs),
    generateFAQSchema(healthcareFaqs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      <HealthcareHero />
      <HealthcareImpact />
      <HealthcareChallenges />
      <HealthcareServices />
      <HealthcareOutcomes />
      <HealthcareCompliance />
      <HealthcareWhyUs />
      <HealthcareTechStack />
      <HealthcareEngagement />
      <HealthcareFAQ />
      <HealthcareCTA />
    </>
  );
};

export default HealthcarePage;
