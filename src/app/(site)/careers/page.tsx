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
import { getAllCareers } from "@/lib/wordpress";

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

const CareersPage = async () => {
  // Fetch careers from WordPress CMS
  const careers = await getAllCareers();

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Careers", url: "/careers" },
  ];

  // Generate JobPosting schemas for each opening from WordPress
  const jobPostingSchemas = careers.map((career) =>
    generateJobPostingSchema({
      title: career.title,
      description: career.description,
      datePosted: career.datePosted,
      employmentType: career.type === "Full-time" ? "FULL_TIME" : 
                      career.type === "Part-time" ? "PART_TIME" :
                      career.type === "Contract" ? "CONTRACTOR" :
                      career.type === "Remote" ? "FULL_TIME" : "FULL_TIME",
      location: career.location,
      salary: career.salaryRange ? {
        min: 0,
        max: 0,
        currency: "INR",
      } : undefined,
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
      <CareersOpenings careers={careers} />
      <CareersPerks />
      <CareersCTA />
      <Locations />
    </>
  );
};

export default CareersPage;
