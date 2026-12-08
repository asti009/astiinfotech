import React from "react";
import { Metadata } from "next";
import Hero from "@/app/components/Home/Hero";
import Partners from "@/app/components/Home/Partner";
import WhyNow from "@/app/components/Home/WhyNow";
import FeaturedProduct from "@/app/components/Home/FeaturedProduct";
import Benefits from "@/app/components/Home/Benefits";
import Industries from "@/app/components/Home/Industries";
import PointOfView from "@/app/components/Home/PointOfView";
import Insights from "@/app/components/Home/Insights";
import Recognition from "@/app/components/Home/Recognition";
import Clients from "@/app/components/Home/Clients";
import Testimonials from "@/app/components/Home/Testimonials";
import Locations from "@/app/components/Home/Locations";
import JsonLd from "@/app/components/SEO/JsonLd";
import { generateLocalBusinessSchema, generateFAQSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/config";

export const metadata: Metadata = {
  title: "AI-Powered Digital Product Engineering & Consulting",
  description: "Asti Infotech is a leading AI-powered digital product engineering company. We build innovative solutions for fleet management, school security, video KYC, and enterprise software across Healthcare, BFSI, Logistics, E-Commerce, Education & Manufacturing.",
  keywords: [
    "AI solutions company India",
    "digital product engineering",
    "fleet management software",
    "vehicle tracking system",
    "school bus tracking",
    "video KYC solution",
    "field force management",
    "employee transport management",
    "enterprise software development",
    "mobile app development India",
    "healthcare IT solutions",
    "fintech software development",
    "logistics software solutions",
  ],
  openGraph: {
    title: "Asti Infotech | AI-Powered Digital Product Engineering & Consulting",
    description: "Transform your business with AI-powered solutions. Fleet management, school security, video KYC, and enterprise software for modern businesses.",
    url: siteConfig.url,
    type: "website",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "Asti Infotech - AI-Powered Digital Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Asti Infotech | AI-Powered Digital Product Engineering",
    description: "Transform your business with AI-powered solutions. Fleet management, school security, video KYC, and enterprise software.",
    images: [siteConfig.ogImage],
  },
  alternates: {
    canonical: siteConfig.url,
  },
};

// Home page FAQs for schema
const homeFaqs = [
  {
    question: "What services does Asti Infotech offer?",
    answer: "Asti Infotech offers AI-powered digital product engineering, fleet management solutions (VTMS, TRAKOM), school security systems (IMPRINT), video KYC, field force management (AFM), mobile app development, and enterprise software solutions.",
  },
  {
    question: "Which industries does Asti Infotech serve?",
    answer: "We serve Healthcare, Banking & Finance (BFSI), Logistics & Transportation, E-Commerce, Education, and Manufacturing industries with tailored AI-powered solutions.",
  },
  {
    question: "Where is Asti Infotech located?",
    answer: "Asti Infotech is headquartered in Bangalore, India, with clients across the globe. We provide digital solutions to businesses worldwide.",
  },
  {
    question: "How can I get started with Asti Infotech?",
    answer: "You can contact us through our website's contact form, email us at info@astiinfotech.com, or call us. Our team will understand your requirements and provide a tailored solution.",
  },
];

export default function Home() {
  const pageSchemas = [
    generateLocalBusinessSchema(),
    generateFAQSchema(homeFaqs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      
      {/* Hero Section */}
      <Hero />
      
      {/* Partner Logos */}
      <Partners />
      
      {/* Why Now - Stats Section */}
      <WhyNow />
      
      {/* Featured Product - Asti AI */}
      <FeaturedProduct />
      
      {/* Benefits Section */}
      <Benefits />
      
      {/* Industries We Serve */}
      <Industries />
      
      {/* Point of View - Perspectives */}
      {/* <PointOfView />  */}
   
      
      {/* Recognition - Awards */}
      <Recognition />
      
      {/* Partners Section */}
      {/* <Clients /> */}
      
      {/* Client Testimonials */}
      <Testimonials />
         
      {/* Insights - Blog Preview */}
      <Insights />
      
      {/* Office Locations - Just above footer */}
      <Locations />
    </>
  );
}
