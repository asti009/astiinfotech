import { Metadata } from "next";
import {
  ManufacturingHero,
  ManufacturingServices,
  ManufacturingChallenges,
  ManufacturingHighlights,
  ManufacturingWhyUs,
  ManufacturingTechStack,
  ManufacturingEngagement,
  ManufacturingFAQ,
  ManufacturingCTA,
} from "@/app/components/Manufacturing";
import JsonLd from "@/app/components/SEO/JsonLd";
import { generateServiceSchema, generateBreadcrumbSchema, generateFAQSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/config";

export const metadata: Metadata = {
  title: "Manufacturing Solutions - Industry 4.0, MES & Smart Factory Systems",
  description: "Accelerate manufacturing digital transformation with Asti Infotech's Industry 4.0 solutions. Manufacturing execution systems (MES), IoT integration, predictive maintenance, quality management, and supply chain optimization.",
  keywords: [
    "manufacturing software India",
    "industry 4.0 solutions",
    "manufacturing execution system",
    "smart factory solutions",
    "IoT manufacturing",
    "predictive maintenance software",
    "quality management system",
    "production planning software",
    "supply chain optimization",
    "factory automation software",
  ],
  openGraph: {
    title: "Manufacturing Solutions | Asti Infotech",
    description: "Industry 4.0 solutions: MES, IoT integration, predictive maintenance, and smart factory systems.",
    url: `${siteConfig.url}/industries/manufacturing`,
    type: "website",
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: "Manufacturing Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Manufacturing Solutions | Asti Infotech",
    description: "Industry 4.0 and smart factory solutions for manufacturing companies.",
  },
  alternates: {
    canonical: `${siteConfig.url}/industries/manufacturing`,
  },
};

const manufacturingFaqs = [
  { question: "What manufacturing solutions does Asti Infotech offer?", answer: "We offer manufacturing execution systems (MES), IoT integration, predictive maintenance, quality management systems, production planning, supply chain optimization, and smart factory solutions." },
  { question: "Can your solutions integrate with existing factory equipment?", answer: "Yes, we integrate with PLCs, SCADA systems, ERP systems, and industrial IoT sensors through standard protocols like OPC-UA, MQTT, and custom APIs." },
  { question: "Do you provide predictive maintenance solutions?", answer: "Yes, our AI-powered predictive maintenance solutions use machine learning to analyze equipment data and predict failures before they occur, reducing downtime and maintenance costs." },
];

const ManufacturingPage = () => {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Industries", url: "/industries" },
    { name: "Manufacturing", url: "/industries/manufacturing" },
  ];

  const pageSchemas = [
    generateServiceSchema({
      name: "Manufacturing Technology Solutions",
      description: "Industry 4.0 solutions including MES, IoT integration, predictive maintenance, and smart factory systems.",
      url: "/industries/manufacturing",
    }),
    generateBreadcrumbSchema(breadcrumbs),
    generateFAQSchema(manufacturingFaqs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      <ManufacturingHero />
      <ManufacturingChallenges />
      <ManufacturingServices />
      <ManufacturingHighlights />
      <ManufacturingWhyUs />
      <ManufacturingTechStack />
      <ManufacturingEngagement />
      <ManufacturingFAQ />
      <ManufacturingCTA />
    </>
  );
};

export default ManufacturingPage;
