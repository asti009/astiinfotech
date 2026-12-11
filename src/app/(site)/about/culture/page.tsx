import { Metadata } from "next";
import {
  CultureHero,
  CultureScrollImage,
  CultureGallery,
  CultureCards,
  CultureLife,
  CultureValues,
  CulturePerks,
  CultureCTA,
} from "@/app/components/Culture";
import Locations from "@/app/components/Home/Locations";
import JsonLd from "@/app/components/SEO/JsonLd";
import { generateBreadcrumbSchema, generateWebPageSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/config";

export const metadata: Metadata = {
  title: "Our Culture - Life at Asti Infotech",
  description:
    "Discover the vibrant culture at Asti Infotech - our values, work environment, employee perks, team events, and what makes us a great place to work in Bengaluru.",
  keywords: [
    "asti infotech culture",
    "company culture Bangalore",
    "work life balance tech",
    "tech company culture India",
    "employee benefits startup",
    "workplace values",
    "team building activities",
    "great place to work",
  ],
  openGraph: {
    title: "Our Culture | Asti Infotech",
    description: "Discover the culture at Asti Infotech - behind the scenes of innovation and what makes us a great place to work.",
    url: `${siteConfig.url}/about/culture`,
    type: "website",
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: "Life at Asti Infotech" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Culture | Asti Infotech",
    description: "Discover the culture at Asti Infotech - behind the scenes of innovation.",
  },
  alternates: {
    canonical: `${siteConfig.url}/about/culture`,
  },
};

const CulturePage = () => {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "About", url: "/about" },
    { name: "Culture", url: "/about/culture" },
  ];

  const pageSchemas = [
    generateWebPageSchema({
      name: "Our Culture",
      description: "Discover the culture at Asti Infotech - our values, perks, and what makes us a great place to work.",
      url: "/about/culture",
      breadcrumb: breadcrumbs,
    }),
    generateBreadcrumbSchema(breadcrumbs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      <CultureHero />
      <CultureScrollImage />
      <CultureGallery />
      <CultureCards />
      {/* <CultureLife /> */}
      {/* <CultureValues /> */}
      {/* <CulturePerks /> */}
      {/* <CultureCTA /> */}
      <Locations />
    </>
  );
};

export default CulturePage;
