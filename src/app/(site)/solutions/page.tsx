import { Metadata } from "next";
import HeroSub from "@/app/components/SharedComponent/HeroSub";
import SolutionsGrid from "@/app/components/Solutions/SolutionsGrid";
import JsonLd from "@/app/components/SEO/JsonLd";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/config";

export const metadata: Metadata = {
  title: "AI-Powered Solutions - Fleet Management, Security & Enterprise Software",
  description: "Discover Asti Infotech's AI-powered solutions: VTMS for fleet tracking, IMPRINT for school security, Video KYC, AFM for field force, mShop for retail, and enterprise software solutions.",
  keywords: [
    "AI powered solutions",
    "fleet management software",
    "vehicle tracking system India",
    "school bus tracking system",
    "video KYC solution",
    "field force management app",
    "employee transport management",
    "retail management software",
    "enterprise software solutions",
    "GPS tracking software",
  ],
  openGraph: {
    title: "AI-Powered Solutions | Asti Infotech",
    description: "Empower your business with our AI-powered solutions for fleet management, school security, video KYC, and enterprise software.",
    url: `${siteConfig.url}/solutions`,
    type: "website",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "Asti Infotech Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI-Powered Solutions | Asti Infotech",
    description: "Empower your business with our AI-powered solutions for fleet management, school security, video KYC, and enterprise software.",
  },
  alternates: {
    canonical: `${siteConfig.url}/solutions`,
  },
};

const SolutionsPage = () => {
  const breadcrumbLinks = [
    { href: "/", text: "Home" },
    { href: "/solutions", text: "Solutions" },
  ];

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Solutions", url: "/solutions" },
  ];

  const solutionsServiceSchema = generateServiceSchema({
    name: "AI-Powered Enterprise Solutions",
    description: "Comprehensive suite of AI-powered solutions including fleet management, school security, video KYC, field force management, and enterprise software.",
    url: "/solutions",
  });

  const pageSchemas = [
    solutionsServiceSchema,
    generateBreadcrumbSchema(breadcrumbs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      <HeroSub
        title="Our Solutions"
        description="Empower Your Business: Discover Our Exceptional AI-Powered Solutions designed to enhance efficiency, security, and productivity."
        breadcrumbLinks={breadcrumbLinks}
      />
      <SolutionsGrid />
    </>
  );
};

export default SolutionsPage;
