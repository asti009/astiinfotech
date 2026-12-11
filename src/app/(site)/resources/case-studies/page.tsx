import HeroSub from "@/app/components/SharedComponent/HeroSub";
import CaseStudiesGrid from "@/app/components/Resources/CaseStudiesGrid";
import { Metadata } from "next";
import Locations from "@/app/components/Home/Locations";
import JsonLd from "@/app/components/SEO/JsonLd";
import { generateBreadcrumbSchema, generateWebPageSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/config";

export const metadata: Metadata = {
  title: "Case Studies - Real-World Success Stories & Client Results",
  description: "Explore real-world success stories of how Asti Infotech's AI-powered solutions have transformed businesses across pharma, banking, logistics, education, and corporate transport industries.",
  keywords: [
    "case studies",
    "success stories",
    "client results",
    "fleet management case study",
    "field force management results",
    "employee transport case study",
    "school bus tracking success",
    "enterprise software implementation",
  ],
  openGraph: {
    title: "Case Studies - Real-World Success Stories | Asti Infotech",
    description: "Explore how our AI-powered solutions have helped businesses achieve remarkable results across industries.",
    url: `${siteConfig.url}/resources/case-studies`,
    type: "website",
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: "Asti Infotech Case Studies" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Case Studies | Asti Infotech",
    description: "Real-world success stories showcasing business transformations with AI-powered solutions.",
  },
  alternates: {
    canonical: `${siteConfig.url}/resources/case-studies`,
  },
};

const CaseStudiesPage = () => {
  const breadcrumbLinks = [
    { href: "/", text: "Home" },
    { href: "/resources/case-studies", text: "Case Studies" },
  ];

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Resources", url: "/resources/case-studies" },
    { name: "Case Studies", url: "/resources/case-studies" },
  ];

  const pageSchemas = [
    generateWebPageSchema({
      name: "Case Studies",
      description: "Real-world success stories showcasing how our AI-powered solutions have helped businesses achieve remarkable results.",
      url: "/resources/case-studies",
      breadcrumb: breadcrumbs,
    }),
    generateBreadcrumbSchema(breadcrumbs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      <HeroSub
        title="Case Studies"
        description="Real-world success stories showcasing how our AI-powered solutions have helped businesses achieve remarkable results."
        breadcrumbLinks={breadcrumbLinks}
      />
      <CaseStudiesGrid />
      <Locations />
    </>
  );
};

export default CaseStudiesPage;
