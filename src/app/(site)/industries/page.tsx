import { Metadata } from "next";
import HeroSub from "@/app/components/SharedComponent/HeroSub";
import IndustriesGrid from "@/app/components/Industries/IndustriesGrid";
import JsonLd from "@/app/components/SEO/JsonLd";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/config";

export const metadata: Metadata = {
  title: "Industries We Serve - Healthcare, BFSI, Logistics, E-Commerce & More",
  description: "Asti Infotech delivers AI-powered digital solutions across Healthcare, Banking & Finance, Logistics, E-Commerce, Education, and Manufacturing industries. Transform your business with tailored technology solutions.",
  keywords: [
    "healthcare IT solutions India",
    "BFSI technology solutions",
    "logistics software solutions",
    "e-commerce technology partner",
    "edtech software development",
    "manufacturing software solutions",
    "industry specific software",
    "vertical software solutions",
    "enterprise technology solutions",
  ],
  openGraph: {
    title: "Industries We Serve | Asti Infotech",
    description: "AI-powered digital solutions for Healthcare, BFSI, Logistics, E-Commerce, Education, and Manufacturing industries.",
    url: `${siteConfig.url}/industries`,
    type: "website",
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: "Asti Infotech Industries" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Industries We Serve | Asti Infotech",
    description: "AI-powered digital solutions for Healthcare, BFSI, Logistics, E-Commerce, Education, and Manufacturing.",
  },
  alternates: {
    canonical: `${siteConfig.url}/industries`,
  },
};

const IndustriesPage = () => {
  const breadcrumbLinks = [
    { href: "/", text: "Home" },
    { href: "/industries", text: "Industries" },
  ];

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Industries", url: "/industries" },
  ];

  const pageSchemas = [
    generateServiceSchema({
      name: "Industry-Specific Digital Solutions",
      description: "AI-powered digital solutions tailored for Healthcare, Banking & Finance, Logistics, E-Commerce, Education, and Manufacturing industries.",
      url: "/industries",
    }),
    generateBreadcrumbSchema(breadcrumbs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      <HeroSub
        title="Industries We Serve"
        description="Transforming businesses across diverse sectors with our AI-powered solutions tailored to meet unique industry challenges."
        breadcrumbLinks={breadcrumbLinks}
      />
      <IndustriesGrid />
    </>
  );
};

export default IndustriesPage;
