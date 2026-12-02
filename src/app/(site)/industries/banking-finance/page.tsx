import { Metadata } from "next";
import {
  BFSIHero,
  BFSIChallenges,
  BFSIServices,
  BFSIHighlights,
  BFSICompliance,
  BFSIWhyUs,
  BFSIEngagement,
  BFSITechStack,
  BFSIFAQ,
  BFSICTA,
} from "@/app/components/BFSI";
import JsonLd from "@/app/components/SEO/JsonLd";
import { generateServiceSchema, generateBreadcrumbSchema, generateFAQSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/config";

export const metadata: Metadata = {
  title: "Banking & Finance Solutions - Fintech, Digital Banking & KYC Systems",
  description: "Transform financial services with Asti Infotech's BFSI solutions. Digital banking platforms, video KYC, loan management systems, payment gateways, and fintech software development for banks, NBFCs, and financial institutions.",
  keywords: [
    "BFSI solutions India",
    "fintech software development",
    "digital banking platform",
    "video KYC solution",
    "loan management system",
    "payment gateway integration",
    "core banking software",
    "wealth management software",
    "insurance technology solutions",
    "RBI compliant software",
  ],
  openGraph: {
    title: "Banking & Finance Solutions | Asti Infotech",
    description: "Fintech solutions: Digital banking, video KYC, loan management, and payment systems for BFSI sector.",
    url: `${siteConfig.url}/industries/banking-finance`,
    type: "website",
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: "Banking Finance Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Banking & Finance Solutions | Asti Infotech",
    description: "Fintech solutions for banks, NBFCs, and financial institutions.",
  },
  alternates: {
    canonical: `${siteConfig.url}/industries/banking-finance`,
  },
};

const bfsiFaqs = [
  { question: "What BFSI solutions does Asti Infotech offer?", answer: "We offer digital banking platforms, video KYC solutions, loan management systems, payment gateway integration, core banking modernization, wealth management software, and insurance technology solutions." },
  { question: "Are your solutions RBI compliant?", answer: "Yes, all our BFSI solutions comply with RBI guidelines, including video KYC (V-CIP), digital lending regulations, and data protection requirements." },
  { question: "Can you integrate with existing banking systems?", answer: "Yes, we specialize in banking integrations including core banking systems, payment networks (NPCI, SWIFT), and third-party fintech APIs." },
];

const BankingFinancePage = () => {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Industries", url: "/industries" },
    { name: "Banking & Finance", url: "/industries/banking-finance" },
  ];

  const pageSchemas = [
    generateServiceSchema({
      name: "Banking & Finance Technology Solutions",
      description: "Fintech solutions including digital banking, video KYC, loan management, and payment systems for BFSI sector.",
      url: "/industries/banking-finance",
    }),
    generateBreadcrumbSchema(breadcrumbs),
    generateFAQSchema(bfsiFaqs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      <BFSIHero />
      <BFSIChallenges />
      <BFSIServices />
      <BFSIHighlights />
      <BFSICompliance />
      <BFSIWhyUs />
      <BFSITechStack />
      <BFSIEngagement />
      <BFSIFAQ />
      <BFSICTA />
    </>
  );
};

export default BankingFinancePage;
