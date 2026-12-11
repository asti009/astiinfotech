import HeroSub from "@/app/components/SharedComponent/HeroSub";
import FAQsSection from "@/app/components/Resources/FAQsSection";
import { Metadata } from "next";
import JsonLd from "@/app/components/SEO/JsonLd";
import { generateBreadcrumbSchema, generateFAQSchema, generateWebPageSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/config";

export const metadata: Metadata = {
  title: "FAQs - Frequently Asked Questions About Our Solutions",
  description: "Find answers to frequently asked questions about Asti Infotech's solutions including IMPRINT, AFM, TRAKOM, pricing, implementation, and support services.",
  keywords: [
    "asti infotech faq",
    "fleet management questions",
    "field force management faq",
    "employee transport faq",
    "school bus tracking questions",
    "enterprise software support",
    "implementation questions",
    "pricing questions",
  ],
  openGraph: {
    title: "FAQs | Asti Infotech",
    description: "Find answers to frequently asked questions about our AI-powered solutions, pricing, and support.",
    url: `${siteConfig.url}/resources/faqs`,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "FAQs | Asti Infotech",
    description: "Find answers to frequently asked questions about our solutions, pricing, and support.",
  },
  alternates: {
    canonical: `${siteConfig.url}/resources/faqs`,
  },
};

// All FAQs for schema markup
const allFaqs = [
  {
    question: "What is Asti Infotech?",
    answer: "Asti Infotech is a technology company specializing in AI-powered solutions for business automation, field force management, fleet tracking, employee transport, and customer engagement. We help businesses optimize operations, reduce costs, and enhance productivity.",
  },
  {
    question: "Which industries do you serve?",
    answer: "We serve a wide range of industries including Healthcare, Education, Banking & Finance, E-Commerce, Logistics & Transport, and Manufacturing. Our solutions are customizable to meet the unique needs of each industry.",
  },
  {
    question: "What solutions does Asti Infotech offer?",
    answer: "We offer a comprehensive suite of solutions including IMPRINT (Field Force Monitoring), AFM (Employee Transport), TRAKOM (School Security), Video KYC, DialTM (Video Conferencing), mShop (Live Video Shopping), VTMS (Fleet Management), Workspace Management, and AI Assist (Customer Support).",
  },
  {
    question: "Can your solutions be customized?",
    answer: "Yes, all our solutions can be customized to meet your specific business requirements. We offer flexible configurations, custom integrations, and white-label options.",
  },
  {
    question: "Do you offer a free trial?",
    answer: "Yes, we offer free trials and pilot programs for most of our solutions. This allows you to evaluate the product before making a commitment.",
  },
  {
    question: "What kind of support do you provide?",
    answer: "We provide comprehensive support including 24/7 technical support, dedicated account managers, training sessions, documentation, and regular product updates.",
  },
  {
    question: "How long does implementation take?",
    answer: "Implementation time varies by solution and complexity. Simple deployments can be completed in 1-2 weeks, while enterprise implementations may take 4-8 weeks including customization and training.",
  },
  {
    question: "Can I integrate your solutions with existing systems?",
    answer: "Absolutely! Our solutions are designed with integration in mind. We provide APIs and support integration with popular ERP systems, CRMs, and other business applications.",
  },
];

const FAQsPage = () => {
  const breadcrumbLinks = [
    { href: "/", text: "Home" },
    { href: "/resources/faqs", text: "FAQs" },
  ];

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Resources", url: "/resources/faqs" },
    { name: "FAQs", url: "/resources/faqs" },
  ];

  const pageSchemas = [
    generateWebPageSchema({
      name: "Frequently Asked Questions",
      description: "Find answers to frequently asked questions about Asti Infotech's solutions, pricing, and support.",
      url: "/resources/faqs",
      breadcrumb: breadcrumbs,
    }),
    generateFAQSchema(allFaqs),
    generateBreadcrumbSchema(breadcrumbs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      <HeroSub
        title="FAQs"
        description="Find quick answers to commonly asked questions about our solutions, pricing, implementation, and support."
        breadcrumbLinks={breadcrumbLinks}
      />
      <FAQsSection />
    </>
  );
};

export default FAQsPage;
