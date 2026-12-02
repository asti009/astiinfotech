import ProductPage from "@/app/components/Solutions/ProductPage";
import { Metadata } from "next";
import JsonLd from "@/app/components/SEO/JsonLd";
import { generateProductSchema, generateBreadcrumbSchema, generateFAQSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/config";

export const metadata: Metadata = {
  title: "mShop - Retail & Distribution Management System",
  description: "mShop is a comprehensive retail and distribution management system with order management, inventory tracking, sales force automation, distributor management, and analytics for FMCG, pharma, and retail businesses.",
  keywords: [
    "retail management software",
    "distribution management system",
    "sales force automation",
    "DMS software",
    "order management system",
    "inventory management",
    "FMCG distribution software",
    "secondary sales tracking",
    "retailer management app",
    "pharma distribution software",
  ],
  openGraph: {
    title: "mShop - Retail & Distribution Management | Asti Infotech",
    description: "Complete retail and distribution management with order processing, inventory tracking, and sales automation.",
    url: `${siteConfig.url}/solutions/mshop`,
    type: "website",
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: "mShop Retail Management" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "mShop - Retail & Distribution Management",
    description: "Distribution management system for FMCG, pharma, and retail businesses.",
  },
  alternates: {
    canonical: `${siteConfig.url}/solutions/mshop`,
  },
};

const mshopFaqs = [
  { question: "What is mShop?", answer: "mShop is a comprehensive retail and distribution management system that handles order management, inventory tracking, sales force automation, and distributor management." },
  { question: "Which industries can use mShop?", answer: "mShop is ideal for FMCG companies, pharmaceutical distributors, consumer goods manufacturers, beverage companies, and retail chains." },
  { question: "Does mShop work offline?", answer: "Yes, mShop's mobile app works offline and syncs data automatically when internet connectivity is restored." },
];

const MshopPage = () => {
  const features = [
    { title: "Order Management", description: "Streamlined order capture, processing, and fulfillment with real-time status tracking.", icon: "solar:cart-large-bold" },
    { title: "Inventory Management", description: "Real-time inventory tracking across warehouses and distribution points.", icon: "solar:box-bold" },
    { title: "Sales Force Automation", description: "Empower your sales team with mobile tools for order booking and retailer visits.", icon: "solar:users-group-rounded-bold" },
    { title: "Distributor Portal", description: "Self-service portal for distributors to manage orders, claims, and inventory.", icon: "solar:shop-bold" },
    { title: "Scheme Management", description: "Create and manage trade schemes, discounts, and promotional offers.", icon: "solar:tag-bold" },
    { title: "Analytics Dashboard", description: "Real-time insights into sales performance, coverage, and market trends.", icon: "solar:chart-bold" },
  ];

  const stats = [
    { value: "50K+", label: "Retailers Managed" },
    { value: "500+", label: "Distributors" },
    { value: "10M+", label: "Orders Processed" },
    { value: "35%", label: "Efficiency Gain" },
  ];

  const useCases = [
    "FMCG distribution management",
    "Pharmaceutical sales and distribution",
    "Consumer goods companies",
    "Beverage distribution",
    "Retail chain management",
    "B2B wholesale operations",
  ];

  const integrations = ["SAP", "Tally", "Oracle", "Zoho Inventory", "Payment Gateways", "Logistics Partners"];

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Solutions", url: "/solutions" },
    { name: "mShop", url: "/solutions/mshop" },
  ];

  const pageSchemas = [
    generateProductSchema({
      name: "mShop - Retail & Distribution Management System",
      description: "Comprehensive retail and distribution management with order processing, inventory tracking, and sales force automation.",
      url: "/solutions/mshop",
      features: features.map(f => f.title),
    }),
    generateBreadcrumbSchema(breadcrumbs),
    generateFAQSchema(mshopFaqs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      <ProductPage
        name="mShop"
        tagline="Retail & Distribution Management"
        description="Complete retail and distribution management solution that streamlines your supply chain with intelligent order management, real-time inventory tracking, and powerful sales force automation."
        heroImage="/images/team/teamCTA.avif"
        features={features}
        stats={stats}
        useCases={useCases}
        integrations={integrations}
      />
    </>
  );
};

export default MshopPage;
