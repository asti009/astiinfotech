import ProductPage from "@/app/components/Solutions/ProductPage";
import { Metadata } from "next";
import JsonLd from "@/app/components/SEO/JsonLd";
import { generateProductSchema, generateBreadcrumbSchema, generateFAQSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/config";

export const metadata: Metadata = {
  title: "AI Assist - Enterprise AI & Automation Platform",
  description: "AI Assist is an enterprise AI platform with conversational AI, document processing, workflow automation, predictive analytics, and custom AI solutions for business process optimization.",
  keywords: [
    "enterprise AI platform",
    "conversational AI",
    "AI chatbot for business",
    "document processing AI",
    "workflow automation",
    "predictive analytics",
    "AI automation software",
    "business process AI",
    "intelligent automation",
    "AI solutions India",
  ],
  openGraph: {
    title: "AI Assist - Enterprise AI & Automation | Asti Infotech",
    description: "Enterprise AI platform with conversational AI, document processing, and workflow automation.",
    url: `${siteConfig.url}/solutions/ai-assist`,
    type: "website",
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: "AI Assist Platform" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Assist - Enterprise AI & Automation",
    description: "Enterprise AI platform for business process optimization.",
  },
  alternates: {
    canonical: `${siteConfig.url}/solutions/ai-assist`,
  },
};

const aiAssistFaqs = [
  { question: "What is AI Assist?", answer: "AI Assist is an enterprise AI platform that provides conversational AI, intelligent document processing, workflow automation, and predictive analytics capabilities." },
  { question: "Can AI Assist be customized for my industry?", answer: "Yes, AI Assist can be trained and customized for specific industries and use cases, including healthcare, banking, retail, and manufacturing." },
  { question: "Does AI Assist integrate with existing systems?", answer: "Yes, AI Assist offers APIs and pre-built connectors for popular enterprise systems like SAP, Salesforce, and Microsoft 365." },
];

const AiAssistPage = () => {
  const features = [
    { title: "Conversational AI", description: "AI-powered chatbots and virtual assistants for customer and employee support.", icon: "solar:chat-round-dots-bold" },
    { title: "Document Processing", description: "Intelligent document extraction, classification, and data capture.", icon: "solar:document-text-bold" },
    { title: "Workflow Automation", description: "AI-driven workflow automation for repetitive business processes.", icon: "solar:arrow-right-up-bold" },
    { title: "Predictive Analytics", description: "Machine learning models for forecasting and decision support.", icon: "solar:graph-up-bold" },
    { title: "Knowledge Management", description: "AI-powered search and knowledge base for enterprise information.", icon: "solar:library-bold" },
    { title: "Custom AI Solutions", description: "Tailored AI models and solutions for specific business needs.", icon: "solar:cpu-bolt-bold" },
  ];

  const stats = [
    { value: "60%", label: "Process Automation" },
    { value: "40%", label: "Cost Reduction" },
    { value: "90%", label: "Accuracy" },
    { value: "24/7", label: "Availability" },
  ];

  const useCases = [
    "Customer service automation",
    "Invoice and document processing",
    "HR query management",
    "Sales forecasting",
    "Quality control and inspection",
    "Fraud detection and prevention",
  ];

  const integrations = ["SAP", "Salesforce", "Microsoft 365", "ServiceNow", "Slack", "Custom APIs"];

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Solutions", url: "/solutions" },
    { name: "AI Assist", url: "/solutions/ai-assist" },
  ];

  const pageSchemas = [
    generateProductSchema({
      name: "AI Assist - Enterprise AI & Automation Platform",
      description: "Enterprise AI platform for conversational AI, document processing, workflow automation, and predictive analytics.",
      url: "/solutions/ai-assist",
      features: features.map(f => f.title),
    }),
    generateBreadcrumbSchema(breadcrumbs),
    generateFAQSchema(aiAssistFaqs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      <ProductPage
        name="AI Assist"
        tagline="Enterprise AI & Automation"
        description="Powerful enterprise AI platform that transforms business operations with conversational AI, intelligent document processing, workflow automation, and predictive analytics capabilities."
        heroImage="/images/team/teamCTA.avif"
        features={features}
        stats={stats}
        useCases={useCases}
        integrations={integrations}
      />
    </>
  );
};

export default AiAssistPage;
