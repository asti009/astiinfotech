import { Metadata } from "next";
import {
  IndustryHero,
  IndustryProducts,
  IndustryUseCases,
  IndustryBenefits,
  IndustryCTA,
} from "@/app/components/Industry";
import JsonLd from "@/app/components/SEO/JsonLd";
import { generateServiceSchema, generateBreadcrumbSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/config";
import Location from "@/app/components/Contact/OfficeLocation";

export const metadata: Metadata = {
  title: "Banking & Finance Solutions - Video KYC, Digital Onboarding & Field Verification",
  description: "Accelerate banking operations with Asti's Video KYC for digital onboarding, DialTM for collections, and AFM for field verification. RBI-compliant fintech solutions.",
  keywords: [
    "video KYC banking India",
    "digital onboarding NBFC",
    "RBI compliant KYC",
    "field verification software",
    "loan collection management",
  ],
  openGraph: {
    title: "Banking & Finance Solutions | Asti Infotech",
    description: "Video KYC, digital onboarding, and field verification solutions for banks and NBFCs.",
    url: `${siteConfig.url}/industries/banking-finance`,
  },
  alternates: {
    canonical: `${siteConfig.url}/industries/banking-finance`,
  },
};

const heroStats = [
  { value: "5M+", label: "KYC Verifications" },
  { value: "60%", label: "Faster Onboarding" },
  { value: "100%", label: "RBI Compliant" },
  { value: "₹500Cr+", label: "Collections Managed" },
];

const bankingProducts = [
  {
    name: "Video KYC",
    tagline: "RBI-Compliant Digital Onboarding",
    description: "Instant customer verification with live video KYC, Aadhaar authentication, and AI-powered document validation.",
    icon: "mdi:video-account",
    features: [
      "Live video customer verification",
      "Aadhaar-based authentication",
      "PAN & document validation",
      "Complete audit trail for RBI",
    ],
    link: "/solutions/video-kyc",
  },
  {
    name: "DialTM",
    tagline: "Collections & Customer Communication",
    description: "Automated calling for loan collections, payment reminders, and customer engagement campaigns.",
    icon: "mdi:phone-outgoing",
    features: [
      "Automated collection calls",
      "Payment reminder campaigns",
      "EMI due notifications",
      "Call analytics & reporting",
    ],
    link: "/solutions/dialtm",
  },
  {
    name: "AFM",
    tagline: "Field Verification & Collections",
    description: "Track and manage field verification officers and collection agents with GPS tracking and visit verification.",
    icon: "mdi:clipboard-account",
    features: [
      "Field verification tracking",
      "Geo-tagged documentation",
      "Collection agent monitoring",
      "Visit proof & reporting",
    ],
    link: "/solutions/afm",
  },
  {
    name: "Asti AI",
    tagline: "Financial Risk & Analytics",
    description: "AI-powered risk assessment, fraud detection, and customer analytics for smarter lending decisions.",
    icon: "mdi:brain",
    features: [
      "Credit risk scoring",
      "Fraud detection algorithms",
      "Customer behavior analytics",
      "Predictive collection models",
    ],
    link: "/solutions/ai-assist",
  },
];

const bankingUseCases = [
  {
    title: "Digital Account Opening",
    challenge: "A leading NBFC was losing 40% of loan applicants due to lengthy KYC processes requiring branch visits.",
    solution: "Implemented Video KYC for instant customer verification, integrating with Aadhaar and PAN databases.",
    product: "Video KYC",
    results: [
      "Account opening reduced to 15 minutes",
      "Customer acquisition up by 60%",
      "KYC cost reduced by 70%",
      "Zero RBI compliance issues",
    ],
    icon: "mdi:account-check",
  },
  {
    title: "Loan Collections",
    challenge: "A microfinance institution with ₹200Cr in outstanding loans had a 15% NPA rate. Manual collection calls were inefficient.",
    solution: "Deployed DialTM for automated collection reminders and AFM for field collection agent tracking.",
    product: "DialTM + AFM",
    results: [
      "Collection efficiency improved by 35%",
      "NPA reduced to 8%",
      "Field agent productivity up by 50%",
      "₹15 Cr additional recovery in Year 1",
    ],
    icon: "mdi:cash-multiple",
  },
  {
    title: "Field Verification",
    challenge: "A bank's loan verification process had no visibility into agent activities. Fake verification reports led to bad loans.",
    solution: "Implemented AFM for in-house verification teams with geo-tagged photos and digital verification forms.",
    product: "AFM",
    results: [
      "Verification fraud eliminated",
      "TAT reduced from 5 days to 1 day",
      "Bad loan rate down by 40%",
      "Complete audit trail for all verifications",
    ],
    icon: "mdi:file-document-check",
  },
];

const bankingBenefits = [
  {
    title: "Faster Onboarding",
    description: "Reduce customer onboarding time from days to minutes with digital KYC.",
    metric: "60%",
    icon: "mdi:lightning-bolt",
  },
  {
    title: "RBI Compliance",
    description: "Built-in compliance with RBI V-CIP guidelines and audit trails.",
    metric: "100%",
    icon: "mdi:shield-check",
  },
  {
    title: "Better Collections",
    description: "Improve collection rates with automated reminders and smart prioritization.",
    metric: "35%↑",
    icon: "mdi:cash-check",
  },
  {
    title: "Fraud Prevention",
    description: "AI-powered verification and tracking eliminate fake documents and fraud.",
    metric: "90%↓",
    icon: "mdi:shield-lock",
  },
];

const BankingFinancePage = () => {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Industries", url: "/industries" },
    { name: "Banking & Finance", url: "/industries/banking-finance" },
  ];

  const pageSchemas = [
    generateServiceSchema({
      name: "Banking & Finance Solutions",
      description: "Video KYC, digital onboarding, and field verification solutions for banks and NBFCs.",
      url: "/industries/banking-finance",
    }),
    generateBreadcrumbSchema(breadcrumbs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      
      <IndustryHero
        badge="Banking & Finance"
        title="Accelerate Banking with"
        highlight="Asti's Fintech Solutions"
        description="From digital KYC to collections management, our solutions help banks and NBFCs onboard faster, collect better, and stay compliant."
        stats={heroStats}
      />

      <IndustryProducts
        title="Products for Banking"
        subtitle="RBI-compliant solutions for digital onboarding, customer verification, and field operations."
        products={bankingProducts}
      />

      <IndustryUseCases
        title="Banking Transformations"
        subtitle="See how financial institutions are achieving results with our solutions."
        useCases={bankingUseCases}
      />

      <IndustryBenefits
        title="The Asti Banking Advantage"
        subtitle="Measurable improvements in onboarding, compliance, and collections."
        benefits={bankingBenefits}
      />

      <IndustryCTA
        title="Ready to Transform Your Banking Operations?"
        description="Join 100+ banks and NBFCs using Asti solutions. Schedule a demo to see Video KYC and DialTM in action."
        primaryCTA={{ text: "Schedule Demo", href: "/contact" }}
        secondaryCTA={{ text: "View Fintech Solutions", href: "/solutions" }}
      />

      <Location />
    </>
  );
};

export default BankingFinancePage;
