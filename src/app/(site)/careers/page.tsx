import { Metadata } from "next";
import {
  CareersHero,
  CareersOpenings,
  CareersPerks,
  CareersCTA,
} from "@/app/components/Careers";
import Locations from "@/app/components/Home/Locations";
import JsonLd from "@/app/components/SEO/JsonLd";
import { generateJobPostingSchema, generateBreadcrumbSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/config";

export const metadata: Metadata = {
  title: "Careers - Join Our Team of Innovators & Builders",
  description:
    "Build your career at Asti Infotech. We're hiring software developers, AI engineers, product managers, and designers. Join our team of innovators working on cutting-edge AI-powered solutions.",
  keywords: [
    "asti infotech careers",
    "software developer jobs Bangalore",
    "AI engineer jobs India",
    "product manager jobs",
    "tech jobs Bangalore",
    "startup jobs India",
    "frontend developer jobs",
    "backend developer jobs",
    "full stack developer jobs",
    "UI UX designer jobs",
  ],
  openGraph: {
    title: "Careers at Asti Infotech - Join Our Team",
    description: "Build your career with us. We're hiring software developers, AI engineers, and product managers.",
    url: `${siteConfig.url}/careers`,
    type: "website",
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: "Careers at Asti Infotech" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Careers at Asti Infotech - Join Our Team",
    description: "Build your career with us. We're hiring software developers, AI engineers, and product managers.",
  },
  alternates: {
    canonical: `${siteConfig.url}/careers`,
  },
};

// Sample job postings - in production, these would come from a database or API
const jobOpenings = [
  {
    title: "Senior Software Engineer",
    description: "We are looking for a Senior Software Engineer to design, develop, and maintain scalable web applications using React, Node.js, and cloud technologies. You will work on AI-powered enterprise solutions.",
    datePosted: "2026-11-01",
    employmentType: "FULL_TIME",
    location: "Bangalore, India",
    salary: { min: 1500000, max: 2500000, currency: "INR" },
  },
  {
    title: "AI/ML Engineer",
    description: "Join our AI team to build machine learning models for document processing, computer vision, and predictive analytics. Experience with Python, TensorFlow, and PyTorch required.",
    datePosted: "2026-11-05",
    employmentType: "FULL_TIME",
    location: "Bangalore, India",
    salary: { min: 1800000, max: 3000000, currency: "INR" },
  },
  {
    title: "Product Manager",
    description: "Lead product strategy and roadmap for our fleet management and enterprise solutions. Work closely with engineering, design, and customers to deliver exceptional products.",
    datePosted: "2026-11-10",
    employmentType: "FULL_TIME",
    location: "Bangalore, India",
    salary: { min: 2000000, max: 3500000, currency: "INR" },
  },
  {
    title: "UI/UX Designer",
    description: "Create beautiful and intuitive user experiences for our web and mobile applications. Proficiency in Figma, design systems, and user research required.",
    datePosted: "2026-11-12",
    employmentType: "FULL_TIME",
    location: "Bangalore, India",
    salary: { min: 1200000, max: 2000000, currency: "INR" },
  },
  {
    title: "DevOps Engineer",
    description: "Build and maintain CI/CD pipelines, cloud infrastructure on AWS/GCP, and ensure high availability of our production systems. Kubernetes and Terraform experience preferred.",
    datePosted: "2026-11-15",
    employmentType: "FULL_TIME",
    location: "Bangalore, India",
    salary: { min: 1600000, max: 2800000, currency: "INR" },
  },
];

const CareersPage = () => {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Careers", url: "/careers" },
  ];

  // Generate JobPosting schemas for each opening
  const jobPostingSchemas = jobOpenings.map((job) =>
    generateJobPostingSchema({
      title: job.title,
      description: job.description,
      datePosted: job.datePosted,
      employmentType: job.employmentType,
      location: job.location,
      salary: job.salary,
    })
  );

  const pageSchemas = [
    ...jobPostingSchemas,
    generateBreadcrumbSchema(breadcrumbs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      <CareersHero />
      <CareersOpenings />
      <CareersPerks />
      <CareersCTA />
      <Locations />
    </>
  );
};

export default CareersPage;
