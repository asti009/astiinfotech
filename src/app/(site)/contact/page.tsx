import { Metadata } from "next";
import ContactHero from "@/app/components/Contact/ContactHero";
import JsonLd from "@/app/components/SEO/JsonLd";
import { generateContactPageSchema, generateBreadcrumbSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/config";

export const metadata: Metadata = {
  title: "Contact Us - Get in Touch for Your Digital Transformation",
  description:
    "Contact Asti Infotech for AI-powered digital solutions. Reach our team for fleet management, video KYC, enterprise software, and technology consulting services. Office in Bangalore, India.",
  keywords: [
    "contact asti infotech",
    "software development company Bangalore",
    "AI solutions contact",
    "fleet management inquiry",
    "enterprise software consultation",
    "technology partner India",
    "digital transformation services",
    "get a quote",
    "request demo",
    "IT consulting Bangalore",
  ],
  openGraph: {
    title: "Contact Asti Infotech - Get in Touch",
    description: "Contact us for AI-powered digital solutions. Fleet management, video KYC, and enterprise software services.",
    url: `${siteConfig.url}/contact`,
    type: "website",
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: "Contact Asti Infotech" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Asti Infotech - Get in Touch",
    description: "Contact us for AI-powered digital solutions and technology consulting.",
  },
  alternates: {
    canonical: `${siteConfig.url}/contact`,
  },
};

const ContactPage = () => {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Contact", url: "/contact" },
  ];

  const pageSchemas = [
    generateContactPageSchema(),
    generateBreadcrumbSchema(breadcrumbs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      <ContactHero />
    </>
  );
};

export default ContactPage;
