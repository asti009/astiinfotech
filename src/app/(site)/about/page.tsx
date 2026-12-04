import { Metadata } from "next";
import {
  AboutHero,
  AboutMission,
  AboutVision,
  AboutValues,
  AboutPillars,
} from "@/app/components/About";
import JsonLd from "@/app/components/SEO/JsonLd";
import { generateAboutPageSchema, generateBreadcrumbSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/config";
import Locations from "@/app/components/Home/Locations";

export const metadata: Metadata = {
  title: "About Us - Our Vision, Values & Mission",
  description:
    "Learn about Asti Infotech - an AI-powered digital product engineering company. Discover our vision, values, and core pillars that drive innovation and deliver transformative solutions for businesses worldwide.",
  keywords: [
    "about asti infotech",
    "company values",
    "digital product engineering company",
    "AI consulting company India",
    "software development company Bangalore",
    "technology partner",
    "enterprise software company",
    "innovation driven company",
  ],
  openGraph: {
    title: "About Asti Infotech - Our Vision, Values & Mission",
    description: "Discover Asti Infotech's journey, vision, and the values that drive our AI-powered digital solutions.",
    url: `${siteConfig.url}/about`,
    type: "website",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "About Asti Infotech",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Asti Infotech - Our Vision, Values & Mission",
    description: "Discover Asti Infotech's journey, vision, and the values that drive our AI-powered digital solutions.",
  },
  alternates: {
    canonical: `${siteConfig.url}/about`,
  },
};

const AboutPage = () => {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "About Us", url: "/about" },
  ];

  const pageSchemas = [
    generateAboutPageSchema(),
    generateBreadcrumbSchema(breadcrumbs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      <AboutHero />
      <AboutMission />
      <AboutVision />
      <AboutValues />
      <AboutPillars />
      <Locations />
    </>
  );
};

export default AboutPage;
