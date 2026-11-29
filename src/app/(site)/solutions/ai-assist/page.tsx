import SolutionDetail from "@/app/components/Solutions/SolutionDetail";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Assist - AI Powered Customer Support | Asti Infotech",
  description: "Always-on, AI-powered customer support that scales with your growth and resolves issues instantly.",
};

const AiAssistPage = () => {
  const features = [
    {
      title: "AI Chatbot",
      description: "Intelligent chatbot that understands context and provides accurate responses.",
      icon: "mdi:robot",
    },
    {
      title: "Natural Language Processing",
      description: "Advanced NLP for understanding customer queries in multiple languages.",
      icon: "mdi:brain",
    },
    {
      title: "Self-Learning",
      description: "Continuously learns from interactions to improve response accuracy.",
      icon: "mdi:school",
    },
    {
      title: "Human Handoff",
      description: "Seamless escalation to human agents when needed.",
      icon: "mdi:account-switch",
    },
    {
      title: "Omnichannel Support",
      description: "Deploy across web, mobile, WhatsApp, and social media.",
      icon: "mdi:widgets",
    },
    {
      title: "Analytics & Insights",
      description: "Track customer satisfaction, resolution rates, and common queries.",
      icon: "mdi:chart-bubble",
    },
  ];

  const benefits = [
    { title: "Availability", value: "24/7", icon: "mdi:clock" },
    { title: "Resolution Rate", value: "80%", icon: "mdi:check-circle" },
    { title: "Response Time", value: "<1s", icon: "mdi:lightning-bolt" },
    { title: "Cost Savings", value: "60%", icon: "mdi:cash-minus" },
  ];

  const useCases = [
    "Customer service automation",
    "IT helpdesk support",
    "E-commerce product inquiries",
    "Banking FAQs and support",
    "Healthcare appointment booking",
    "Lead qualification",
  ];

  return (
    <SolutionDetail
      title="AI Assist"
      shortName="AI Powered Customer Support"
      description="Always-on, AI-powered support that scales with your growth. Learns from every interaction and resolves issues instantly."
      longDescription="AI Assist is an intelligent customer support solution powered by advanced artificial intelligence. It provides instant, accurate responses to customer queries 24/7, learns from every interaction to improve over time, and seamlessly hands off complex issues to human agents when needed. Scale your support operations without scaling your team."
      icon="mdi:robot"
      color="from-red-500 to-red-600"
      features={features}
      benefits={benefits}
      useCases={useCases}
    />
  );
};

export default AiAssistPage;
