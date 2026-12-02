import { Metadata } from "next";
import {
  EducationHero,
  EducationServices,
  EducationChallenges,
  EducationHighlights,
  EducationWhyUs,
  EducationTechStack,
  EducationEngagement,
  EducationFAQ,
  EducationCTA,
} from "@/app/components/Education";
import JsonLd from "@/app/components/SEO/JsonLd";
import { generateServiceSchema, generateBreadcrumbSchema, generateFAQSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/config";

export const metadata: Metadata = {
  title: "Education Technology Solutions - LMS, School ERP & EdTech Platforms",
  description: "Transform education with Asti Infotech's EdTech solutions. Learning management systems (LMS), school ERP, virtual classrooms, student information systems, online examination platforms, and educational mobile apps.",
  keywords: [
    "edtech solutions India",
    "learning management system",
    "school ERP software",
    "virtual classroom platform",
    "student information system",
    "online examination software",
    "educational app development",
    "e-learning platform",
    "school management software",
    "university management system",
  ],
  openGraph: {
    title: "Education Technology Solutions | Asti Infotech",
    description: "EdTech solutions: LMS, school ERP, virtual classrooms, and online examination platforms.",
    url: `${siteConfig.url}/industries/education`,
    type: "website",
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: "Education Technology Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Education Technology Solutions | Asti Infotech",
    description: "EdTech solutions for schools, colleges, and educational institutions.",
  },
  alternates: {
    canonical: `${siteConfig.url}/industries/education`,
  },
};

const educationFaqs = [
  { question: "What EdTech solutions does Asti Infotech offer?", answer: "We offer learning management systems (LMS), school ERP, virtual classroom platforms, student information systems, online examination software, educational mobile apps, and e-learning content platforms." },
  { question: "Can your solutions handle online and offline learning?", answer: "Yes, our solutions support hybrid learning with offline content access, sync capabilities, and seamless online-offline transitions for students in areas with limited connectivity." },
  { question: "Do you provide school transport tracking?", answer: "Yes, our TRAKOM solution provides comprehensive school bus tracking with RFID attendance, parent notifications, and real-time GPS monitoring." },
];

const EducationPage = () => {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Industries", url: "/industries" },
    { name: "Education", url: "/industries/education" },
  ];

  const pageSchemas = [
    generateServiceSchema({
      name: "Education Technology Solutions",
      description: "EdTech solutions including LMS, school ERP, virtual classrooms, and online examination platforms.",
      url: "/industries/education",
    }),
    generateBreadcrumbSchema(breadcrumbs),
    generateFAQSchema(educationFaqs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      <EducationHero />
      <EducationChallenges />
      <EducationServices />
      <EducationHighlights />
      <EducationWhyUs />
      <EducationTechStack />
      <EducationEngagement />
      <EducationFAQ />
      <EducationCTA />
    </>
  );
};

export default EducationPage;
