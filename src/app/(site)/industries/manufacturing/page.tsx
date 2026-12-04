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
  title: "Manufacturing Solutions - Field Force, Fleet Management & AI Analytics",
  description: "Optimize manufacturing operations with Asti's AFM for field service, TRAKOM for logistics fleet, and AI-powered analytics.",
  keywords: [
    "manufacturing field service",
    "industrial fleet management",
    "manufacturing AI analytics",
    "service technician tracking",
    "factory logistics software",
  ],
  openGraph: {
    title: "Manufacturing Solutions | Asti Infotech",
    description: "AFM field service, TRAKOM fleet management, and AI analytics for manufacturing.",
    url: `${siteConfig.url}/industries/manufacturing`,
  },
  alternates: {
    canonical: `${siteConfig.url}/industries/manufacturing`,
  },
};

const heroStats = [
  { value: "200+", label: "Manufacturing Clients" },
  { value: "40%", label: "Service Efficiency Gain" },
  { value: "25%", label: "Fleet Cost Reduction" },
  { value: "99%", label: "On-Time Service" },
];

const manufacturingProducts = [
  {
    name: "AFM",
    tagline: "Field Service Management",
    description: "Track and manage your service technicians with GPS tracking, job scheduling, and real-time reporting.",
    icon: "mdi:cog-outline",
    features: [
      "Service technician tracking",
      "Job scheduling & dispatch",
      "Parts inventory management",
      "Service completion verification",
    ],
    link: "/solutions/afm",
  },
  {
    name: "TRAKOM",
    tagline: "Industrial Fleet Management",
    description: "Manage your logistics fleet with GPS tracking, route optimization, and maintenance scheduling.",
    icon: "mdi:truck-fast",
    features: [
      "Supply chain vehicle tracking",
      "Route optimization",
      "Delivery scheduling",
      "Fleet maintenance alerts",
    ],
    link: "/solutions/trakom",
  },
  {
    name: "Asti AI",
    tagline: "Manufacturing Intelligence",
    description: "AI-powered analytics for predictive maintenance, quality control, and operational optimization.",
    icon: "mdi:brain",
    features: [
      "Predictive maintenance alerts",
      "Quality trend analysis",
      "Production optimization",
      "Real-time dashboards",
    ],
    link: "/solutions/ai-assist",
  },
  {
    name: "Video KYC",
    tagline: "Vendor & Worker Verification",
    description: "Streamline contractor and vendor onboarding with video-based identity verification.",
    icon: "mdi:badge-account",
    features: [
      "Contractor verification",
      "Worker ID management",
      "Compliance documentation",
      "Digital onboarding",
    ],
    link: "/solutions/video-kyc",
  },
];

const manufacturingUseCases = [
  {
    title: "Field Service Excellence",
    challenge: "A manufacturing company with 300 service technicians had no visibility into field activities. Customer complaints about delayed service were rising.",
    solution: "Deployed AFM with GPS tracking, smart job scheduling, and real-time customer notifications.",
    product: "AFM",
    results: [
      "Service response time reduced by 50%",
      "First-time fix rate improved to 92%",
      "Customer satisfaction up by 45%",
      "Technician productivity increased by 35%",
    ],
    icon: "mdi:wrench-cog",
  },
  {
    title: "Supply Chain Logistics",
    challenge: "A multi-plant manufacturer struggled with material movement visibility. Trucks had no tracking, leading to production delays.",
    solution: "Implemented TRAKOM for complete logistics fleet visibility, integrated with ERP for delivery scheduling.",
    product: "TRAKOM",
    results: [
      "Material delivery accuracy at 99%",
      "Transportation costs reduced by 25%",
      "Production delays cut by 70%",
      "Complete supply chain visibility",
    ],
    icon: "mdi:transit-connection-variant",
  },
  {
    title: "Predictive Maintenance",
    challenge: "Unplanned equipment breakdowns were causing significant production losses. Reactive maintenance meant fixing issues after downtime.",
    solution: "Deployed Asti AI with sensor integration for real-time equipment monitoring and predictive maintenance models.",
    product: "Asti AI",
    results: [
      "Unplanned downtime reduced by 60%",
      "Maintenance costs down by 30%",
      "Equipment lifespan extended by 25%",
      "Annual savings of ₹1.5 Cr",
    ],
    icon: "mdi:robot-industrial",
  },
];

const manufacturingBenefits = [
  {
    title: "Service Excellence",
    description: "Faster response times and higher first-time fix rates with optimized field service.",
    metric: "40%↑",
    icon: "mdi:star-check",
  },
  {
    title: "Cost Reduction",
    description: "Lower transportation and maintenance costs through optimization.",
    metric: "25%",
    icon: "mdi:trending-down",
  },
  {
    title: "Zero Downtime",
    description: "Predictive maintenance prevents production disruptions.",
    metric: "60%↓",
    icon: "mdi:clock-check",
  },
  {
    title: "Data-Driven Ops",
    description: "AI-powered insights for better decision making.",
    metric: "100%",
    icon: "mdi:chart-areaspline",
  },
];

const ManufacturingPage = () => {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Industries", url: "/industries" },
    { name: "Manufacturing", url: "/industries/manufacturing" },
  ];

  const pageSchemas = [
    generateServiceSchema({
      name: "Manufacturing Solutions",
      description: "AFM field service, TRAKOM fleet management, and AI analytics for manufacturing.",
      url: "/industries/manufacturing",
    }),
    generateBreadcrumbSchema(breadcrumbs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      
      <IndustryHero
        badge="Manufacturing"
        title="Optimize Manufacturing with"
        highlight="Asti's Smart Solutions"
        description="From field service management to supply chain logistics, our solutions help manufacturers improve efficiency and reduce costs."
        stats={heroStats}
      />

      <IndustryProducts
        title="Products for Manufacturing"
        subtitle="End-to-end solutions for field service, logistics, and operational intelligence."
        products={manufacturingProducts}
      />

      <IndustryUseCases
        title="Manufacturing Success Stories"
        subtitle="See how manufacturers are achieving operational excellence with our solutions."
        useCases={manufacturingUseCases}
      />

      <IndustryBenefits
        title="The Asti Manufacturing Advantage"
        subtitle="Measurable improvements across your manufacturing operations."
        benefits={manufacturingBenefits}
      />

      <IndustryCTA
        title="Ready to Optimize Your Manufacturing?"
        description="Join 200+ manufacturers using Asti solutions. Schedule a demo to see AFM and TRAKOM in action."
        primaryCTA={{ text: "Schedule Demo", href: "/contact" }}
        secondaryCTA={{ text: "View All Solutions", href: "/solutions" }}
      />

      <Location />
    </>
  );
};

export default ManufacturingPage;
