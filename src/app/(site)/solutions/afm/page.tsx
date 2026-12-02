import ProductPage from "@/app/components/Solutions/ProductPage";
import { Metadata } from "next";
import JsonLd from "@/app/components/SEO/JsonLd";
import { generateProductSchema, generateBreadcrumbSchema, generateFAQSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/config";

export const metadata: Metadata = {
  title: "AFM - Asset & Facility Management System",
  description: "AFM is a comprehensive asset and facility management system with asset tracking, preventive maintenance, work order management, inventory control, and compliance tracking for enterprises and facility managers.",
  keywords: [
    "asset management software",
    "facility management system",
    "CMMS software",
    "preventive maintenance software",
    "work order management",
    "asset tracking system",
    "building maintenance software",
    "facility maintenance app",
    "equipment management software",
    "asset lifecycle management",
  ],
  openGraph: {
    title: "AFM - Asset & Facility Management | Asti Infotech",
    description: "Comprehensive asset and facility management with preventive maintenance, work orders, and compliance tracking.",
    url: `${siteConfig.url}/solutions/afm`,
    type: "website",
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: "AFM Asset Management" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AFM - Asset & Facility Management",
    description: "Enterprise asset management with preventive maintenance and work order tracking.",
  },
  alternates: {
    canonical: `${siteConfig.url}/solutions/afm`,
  },
};

const afmFaqs = [
  { question: "What is AFM?", answer: "AFM (Asset & Facility Management) is a comprehensive CMMS solution for tracking assets, managing maintenance schedules, handling work orders, and ensuring compliance." },
  { question: "What types of assets can AFM manage?", answer: "AFM can manage any type of asset including machinery, equipment, vehicles, IT infrastructure, buildings, and facilities." },
  { question: "Does AFM support preventive maintenance?", answer: "Yes, AFM includes robust preventive maintenance features with automated scheduling based on time, usage, or condition triggers." },
];

const AfmPage = () => {
  const features = [
    { title: "Asset Tracking", description: "Complete asset registry with QR/barcode scanning and location tracking.", icon: "solar:clipboard-list-bold" },
    { title: "Preventive Maintenance", description: "Automated maintenance scheduling based on time, usage, or condition.", icon: "solar:settings-minimalistic-bold" },
    { title: "Work Order Management", description: "Create, assign, and track work orders with mobile technician app.", icon: "solar:document-add-bold" },
    { title: "Inventory Control", description: "Spare parts inventory management with auto-reorder alerts.", icon: "solar:box-bold" },
    { title: "Compliance Tracking", description: "Track regulatory compliance, certifications, and audit schedules.", icon: "solar:shield-check-bold" },
    { title: "Analytics & Reports", description: "Dashboards for asset performance, maintenance costs, and KPIs.", icon: "solar:chart-square-bold" },
  ];

  const stats = [
    { value: "40%", label: "Downtime Reduction" },
    { value: "25%", label: "Maintenance Cost Savings" },
    { value: "1M+", label: "Assets Managed" },
    { value: "99%", label: "Compliance Rate" },
  ];

  const useCases = [
    "Manufacturing plant maintenance",
    "Commercial building management",
    "Healthcare facility management",
    "IT infrastructure management",
    "Hospitality asset management",
    "Educational institution facilities",
  ];

  const integrations = ["SAP", "Oracle", "Microsoft Dynamics", "IoT Sensors", "BMS Systems", "ERP Systems"];

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Solutions", url: "/solutions" },
    { name: "AFM", url: "/solutions/afm" },
  ];

  const pageSchemas = [
    generateProductSchema({
      name: "AFM - Asset & Facility Management System",
      description: "Comprehensive CMMS solution for asset tracking, preventive maintenance, work orders, and compliance management.",
      url: "/solutions/afm",
      features: features.map(f => f.title),
    }),
    generateBreadcrumbSchema(breadcrumbs),
    generateFAQSchema(afmFaqs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      <ProductPage
        name="AFM"
        tagline="Asset & Facility Management"
        description="Enterprise-grade asset and facility management solution that maximizes asset uptime, reduces maintenance costs, and ensures compliance with comprehensive tracking and automation."
        heroImage="/images/team/teamCTA.avif"
        features={features}
        stats={stats}
        useCases={useCases}
        integrations={integrations}
      />
    </>
  );
};

export default AfmPage;
