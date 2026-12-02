import { Metadata } from "next";
import {
  EcommerceHero,
  EcommerceServices,
  EcommerceChallenges,
  EcommerceHighlights,
  EcommerceWhyUs,
  EcommerceTechStack,
  EcommerceEngagement,
  EcommerceFAQ,
  EcommerceCTA,
} from "@/app/components/Ecommerce";
import JsonLd from "@/app/components/SEO/JsonLd";
import { generateServiceSchema, generateBreadcrumbSchema, generateFAQSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/config";

export const metadata: Metadata = {
  title: "E-Commerce Solutions - Online Store Development & Retail Technology",
  description: "Build powerful e-commerce experiences with Asti Infotech. Custom e-commerce development, marketplace platforms, omnichannel retail, inventory management, and AI-powered personalization for online businesses.",
  keywords: [
    "e-commerce development India",
    "online store development",
    "marketplace platform development",
    "omnichannel retail solutions",
    "inventory management software",
    "order management system",
    "e-commerce personalization",
    "headless commerce",
    "B2B e-commerce platform",
    "retail technology solutions",
  ],
  openGraph: {
    title: "E-Commerce Solutions | Asti Infotech",
    description: "E-commerce development: Custom stores, marketplace platforms, omnichannel retail, and AI personalization.",
    url: `${siteConfig.url}/industries/ecommerce`,
    type: "website",
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: "E-Commerce Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "E-Commerce Solutions | Asti Infotech",
    description: "E-commerce development and retail technology solutions.",
  },
  alternates: {
    canonical: `${siteConfig.url}/industries/ecommerce`,
  },
};

const ecommerceFaqs = [
  { question: "What e-commerce solutions does Asti Infotech offer?", answer: "We offer custom e-commerce development, marketplace platforms, omnichannel retail solutions, inventory management, order management systems, AI-powered personalization, and headless commerce implementations." },
  { question: "Which e-commerce platforms do you work with?", answer: "We work with Shopify, Magento, WooCommerce, BigCommerce, and also build custom e-commerce platforms using modern frameworks like Next.js and React." },
  { question: "Can you integrate payment gateways?", answer: "Yes, we integrate with major payment gateways including Razorpay, PayU, Stripe, PayPal, and support UPI, credit cards, and other payment methods." },
];

const EcommercePage = () => {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Industries", url: "/industries" },
    { name: "E-Commerce", url: "/industries/ecommerce" },
  ];

  const pageSchemas = [
    generateServiceSchema({
      name: "E-Commerce Technology Solutions",
      description: "E-commerce development including custom stores, marketplace platforms, omnichannel retail, and AI-powered personalization.",
      url: "/industries/ecommerce",
    }),
    generateBreadcrumbSchema(breadcrumbs),
    generateFAQSchema(ecommerceFaqs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      <EcommerceHero />
      <EcommerceChallenges />
      <EcommerceServices />
      <EcommerceHighlights />
      <EcommerceWhyUs />
      <EcommerceTechStack />
      <EcommerceEngagement />
      <EcommerceFAQ />
      <EcommerceCTA />
    </>
  );
};

export default EcommercePage;
