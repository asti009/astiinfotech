import { Metadata } from "next";
import {
  AstiAIHero,
  AstiAICapabilities,
  AstiAIUseCases,
  AstiAIFeatures,
  AstiAIIntegrations,
  AstiAIBenefits,
  AstiAICTA,
  AstiAIFAQ,
} from "@/app/components/AstiAI";
import Locations from "@/app/components/Home/Locations";

export const metadata: Metadata = {
  title: "ASTI AI - Intelligent Enterprise Automation | Asti Infotech",
  description: "Transform your business with ASTI AI - our cutting-edge artificial intelligence platform for predictive analytics, process automation, and intelligent decision-making. Reduce costs by 40%, accelerate insights 10x.",
  keywords: [
    "enterprise AI",
    "artificial intelligence",
    "machine learning",
    "predictive analytics",
    "process automation",
    "AI platform",
    "business intelligence",
    "intelligent automation",
    "AI solutions",
    "enterprise automation",
    "NLP",
    "natural language processing",
    "computer vision",
    "AI integration",
    "workflow automation",
  ],
  openGraph: {
    title: "ASTI AI - Intelligent Enterprise Automation | Asti Infotech",
    description: "Transform your business with cutting-edge AI. Predictive analytics, process automation, and intelligent insights that drive measurable ROI.",
    url: "https://www.astiinfotech.com/solutions/asti-ai",
    type: "website",
    images: [{ url: "/images/og/asti-ai.jpg", width: 1200, height: 630, alt: "ASTI AI Platform" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ASTI AI - Intelligent Enterprise Automation",
    description: "Transform your business with cutting-edge AI. Predictive analytics, process automation, and intelligent insights.",
  },
  alternates: {
    canonical: "https://www.astiinfotech.com/solutions/asti-ai",
  },
};

const AstiAIPage = () => {
  return (
    <>
      <AstiAIHero />
      <AstiAICapabilities />
      <AstiAIUseCases />
      <AstiAIFeatures />
      <AstiAIBenefits />
      <AstiAIIntegrations />
      <AstiAIFAQ />
      <AstiAICTA />
      <Locations />
    </>
  );
};

export default AstiAIPage;
