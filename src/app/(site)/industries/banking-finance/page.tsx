import { Metadata } from "next";
import {
  IndustryHero,
  IndustryProducts,
  IndustryUseCases,
  IndustryBenefits,
  IndustryCTA,
} from "@/app/components/Industry";
import {
  BFSIProblem,
  BFSIStats,
  BFSIWhyImprint,
  BFSIHowItWorks,
  BFSIPlatform,
  BFSICapabilities,
  BFSIAudience,
} from "@/app/components/BFSI";
import JsonLd from "@/app/components/SEO/JsonLd";
import { generateServiceSchema, generateBreadcrumbSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/config";
import Location from "@/app/components/Contact/OfficeLocation";

export const metadata: Metadata = {
  title: "Field Force Management for Banks & NBFCs | IMPRINT for Lending",
  description: "Manage loan sourcing, borrower verification, customer onboarding and field collections with IMPRINT. Track field agents, plan daily visits, digitise documentation and monitor operations.",
  keywords: [
    "bank field force management",
    "NBFC field tracking",
    "loan sourcing software",
    "borrower verification system",
    "collection beat planning",
    "field verification software",
    "lending field operations",
    "loan officer tracking",
  ],
  openGraph: {
    title: "Banks & NBFCs Field Force Management | Asti Infotech",
    description: "Every loan officer visible. Every borrower visit verified. Transform your lending field operations with IMPRINT.",
    url: `${siteConfig.url}/industries/banking-finance`,
  },
  alternates: {
    canonical: `${siteConfig.url}/industries/banking-finance`,
  },
};

const bfsiProducts = [
  {
    name: "IMPRINT",
    tagline: "Complete Banking Field Force Platform",
    description: "IMPRINT transforms how banks and NBFCs manage field operations. From loan sourcing to collections, get real-time visibility into every field agent, verify every borrower visit with geo-tagged proof, plan optimized collection beats, and connect field data with your existing CRM and LOS systems — all from one platform.",
    icon: "mdi:bank-outline",
    features: [
      "Live field agent tracking with real-time location visibility",
      "Geo-tagged visit verification with photo proof & timestamps",
      "Smart collection beat planning for overdue accounts",
      "Seamless CRM & Loan Origination System integration",
    ],
    link: "/solutions/imprint",
  },
];

const bfsiUseCases = [
  {
    title: "Loan Sourcing & Lead Management",
    challenge: "Loan applications frequently moved between sourcing officers, verification teams and credit departments causing information gaps and leads being lost between teams.",
    solution: "Deployed IMPRINT with structured lead allocation, field visibility, and connected workflows to track leads from capture to disbursement.",
    product: "IMPRINT",
    results: [
      "Lead leakage reduced by 85%",
      "Sourcing officer productivity up 30%",
      "Complete lead journey visibility",
      "Faster lead-to-disbursement cycle",
    ],
    icon: "mdi:account-plus",
  },
  {
    title: "Borrower Verification",
    challenge: "Managers depended on field agent updates to confirm completed borrower visits without reliable verification. Documentation delays were increasing loan processing time.",
    solution: "Implemented geo-tagged visit verification with digital forms, photo capture, and timestamp recording for all borrower verification visits.",
    product: "IMPRINT",
    results: [
      "Visit authenticity improved to 98%",
      "Verification TAT reduced by 60%",
      "Zero fake verification reports",
      "Complete audit trail for compliance",
    ],
    icon: "mdi:clipboard-check",
  },
  {
    title: "Collection Beat Planning",
    challenge: "Without planned collection beats, field executives struggled to prioritise overdue accounts, organise borrower visits and maintain consistent follow-up schedules.",
    solution: "Deployed collection beat planning with structured daily schedules, overdue account prioritisation, and visit outcome recording.",
    product: "IMPRINT",
    results: [
      "Collection efficiency up by 35%",
      "Overdue account coverage improved 50%",
      "Better follow-up consistency",
      "Real-time collection activity visibility",
    ],
    icon: "mdi:cash-multiple",
  },
];

const bfsiBenefits = [
  {
    title: "Field Visibility",
    description: "Real-time visibility into loan officers and collection executives' field activities with live tracking.",
    metric: "100%",
    icon: "mdi:eye-outline",
  },
  {
    title: "Workforce Efficiency",
    description: "Structured beat planning and lead allocation improve field team productivity.",
    metric: "22%↑",
    icon: "mdi:trending-up",
  },
  {
    title: "Time Saved",
    description: "Automate documentation and eliminate paper-based verification with digital workflows.",
    metric: "16%",
    icon: "mdi:clock-fast",
  },
  {
    title: "Visit Verification",
    description: "Geo-tagged records with timestamps, photographs, and location data ensure authentic visits.",
    metric: "98%",
    icon: "mdi:map-marker-check",
  },
];

const BankingFinancePage = () => {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Industries", url: "/industries" },
    { name: "Banks & NBFCs", url: "/industries/banking-finance" },
  ];

  const pageSchemas = [
    generateServiceSchema({
      name: "Banks & NBFCs Field Force Management",
      description: "IMPRINT field force management software for banks and NBFCs to manage loan sourcing, borrower verification, and collection operations.",
      url: "/industries/banking-finance",
    }),
    generateBreadcrumbSchema(breadcrumbs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      
      {/* Hero - Same as other industry pages */}
      <IndustryHero
        badge="Banks & NBFCs"
        title="Every Loan Officer Visible."
        highlight="Every Borrower Visit Verified."
        description="Manage loan sourcing, borrower verification, customer onboarding and field collections with IMPRINT. Track field agents, plan daily visits, digitise documentation and monitor operational activities through a connected mobile and web-based platform."
        // stats={[
        //   { value: "20-22%", label: "Efficiency Improvement" },
        //   { value: "16%", label: "Time Saved" },
        //   { value: "70-80%", label: "Revenue from Field Teams" },
        //   { value: "98%", label: "Visit Accuracy" },
        // ]}
      />

      {/* The Problem - 5 Challenges */}
      <BFSIProblem />

      {/* Stats Section */}
      <BFSIStats />

      {/* Why IMPRINT - 5 Solutions */}
      <BFSIWhyImprint />

      {/* How It Works - 7 Steps */}
      <BFSIHowItWorks />

      {/* Core Platform Features */}
      <BFSIPlatform />

      {/* Additional Capabilities */}
      <BFSICapabilities />

      {/* Products for BFSI */}
      <IndustryProducts
        title="How IMPRINT Helps Banks & NBFCs"
        subtitle="IMPRINT is specifically configured for lending operations — giving you complete control over loan sourcing teams, verification officers, and collection executives. Track every field visit, verify borrower meetings with geo-tagged proof, plan efficient collection routes, and eliminate documentation delays with digital workflows."
        products={bfsiProducts}
      />

      {/* Use Cases */}
      {/* <IndustryUseCases
        title="Banking Field Force Transformations"
        subtitle="See how banks and NBFCs are achieving measurable improvements with IMPRINT."
        useCases={bfsiUseCases}
      /> */}

      {/* Who It's For */}
      <BFSIAudience />

      {/* Benefits */}
      <IndustryBenefits
        title="The IMPRINT Banking Advantage"
        subtitle="Measurable improvements across your lending field operations."
        benefits={bfsiBenefits}
      />

      {/* CTA */}
      <IndustryCTA
        title="Bring Your NBFC Field Team Onto One Live Map"
        description="See how IMPRINT tracks visits, speeds up verification and keeps collections on schedule — in a 30-minute walkthrough built around your loan products."
        primaryCTA={{ text: "Schedule Demo", href: "/contact" }}
        secondaryCTA={{ text: "Explore IMPRINT", href: "/solutions/imprint" }}
      />

      {/* Office Location */}
      {/* <Location /> */}
    </>
  );
};

export default BankingFinancePage;
