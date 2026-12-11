import { Metadata } from "next";
import TestimonialsPage from "@/app/components/Testimonials/TestimonialsPage";
import JsonLd from "@/app/components/SEO/JsonLd";
import { generateBreadcrumbSchema, generateWebPageSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/config";

export const metadata: Metadata = {
  title: "Customer Testimonials - What Our Clients Say",
  description: "Read real reviews and testimonials from our satisfied customers. See how Asti Infotech's products like AFM, DialTM, TRAKOM, IMPRINT have transformed businesses across industries.",
  keywords: [
    "Asti Infotech reviews",
    "customer testimonials",
    "AFM reviews",
    "DialTM reviews",
    "TRAKOM reviews",
    "IMPRINT reviews",
    "client feedback",
    "G2 reviews",
    "fleet management reviews",
    "video conferencing reviews",
  ],
  openGraph: {
    title: "Customer Testimonials | Asti Infotech",
    description: "Read real reviews and testimonials from our satisfied customers across industries.",
    url: `${siteConfig.url}/testimonials`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Customer Testimonials | Asti Infotech",
    description: "Read real reviews and testimonials from our satisfied customers.",
  },
  alternates: {
    canonical: `${siteConfig.url}/testimonials`,
  },
};

export default function Testimonials() {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Testimonials", url: "/testimonials" },
  ];

  const pageSchemas = [
    generateWebPageSchema({
      name: "Customer Testimonials",
      description: "Read real reviews and testimonials from our satisfied customers across industries.",
      url: "/testimonials",
      breadcrumb: breadcrumbs,
    }),
    generateBreadcrumbSchema(breadcrumbs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      <TestimonialsPage />
    </>
  );
}
