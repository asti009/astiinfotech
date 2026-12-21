import { Metadata } from "next";
import {
  AstiAIHero,
  AstiAIFeatures,
  AstiAICTA,
} from "@/app/components/AstiAI";
import Locations from "@/app/components/Home/Locations";

export const metadata: Metadata = {
  title: "ASTI AI - Smart AI Assistant | Asti Infotech",
  description: "ASTI AI is an intelligent chatbot that provides instant, accurate answers from your knowledge base. Try it free - 24/7 available, no sign-up required.",
  keywords: [
    "AI chatbot",
    "AI assistant",
    "RAG chatbot",
    "knowledge base AI",
    "enterprise chatbot",
    "intelligent assistant",
  ],
  openGraph: {
    title: "ASTI AI - Smart AI Assistant | Asti Infotech",
    description: "Get instant, accurate answers with ASTI AI. Try our intelligent chatbot - free, 24/7 available.",
    url: "https://www.astiinfotech.com/solutions/asti-ai",
    type: "website",
  },
  alternates: {
    canonical: "https://www.astiinfotech.com/solutions/asti-ai",
  },
};

const AstiAIPage = () => {
  return (
    <>
      <AstiAIHero />
      <AstiAIFeatures />
      <AstiAICTA />
      <Locations />
    </>
  );
};

export default AstiAIPage;
