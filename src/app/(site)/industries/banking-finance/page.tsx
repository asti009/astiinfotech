import IndustryDetail from "@/app/components/Industries/IndustryDetail";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Banking & Finance Solutions | Asti Infotech",
  description: "Secure and compliant solutions for banks, NBFCs, and financial institutions to streamline operations.",
};

const BankingFinancePage = () => {
  const challenges = [
    {
      title: "Customer Onboarding",
      description: "Time-consuming and costly physical KYC processes for new customers.",
      icon: "mdi:account-plus",
    },
    {
      title: "Fraud Prevention",
      description: "Detecting and preventing identity fraud and financial crimes.",
      icon: "mdi:shield-alert",
    },
    {
      title: "Regulatory Compliance",
      description: "Meeting evolving RBI and regulatory requirements efficiently.",
      icon: "mdi:gavel",
    },
    {
      title: "Field Operations",
      description: "Managing field agents for collections, verification, and sales.",
      icon: "mdi:walk",
    },
    {
      title: "Customer Support",
      description: "Handling high volumes of customer queries across channels.",
      icon: "mdi:headset",
    },
    {
      title: "Branch Management",
      description: "Optimizing branch operations and customer flow management.",
      icon: "mdi:bank",
    },
  ];

  const solutions = [
    {
      name: "Video KYC",
      description: "RBI-compliant video-based customer identification for instant account opening.",
      href: "/solutions/video-kyc",
      icon: "mdi:face-recognition",
    },
    {
      name: "AI Assist",
      description: "AI chatbot for handling banking queries, transactions, and customer support 24/7.",
      href: "/solutions/ai-assist",
      icon: "mdi:robot",
    },
    {
      name: "IMPRINT",
      description: "Track and manage field collection agents and verification officers.",
      href: "/solutions/imprint",
      icon: "mdi:account-group",
    },
    {
      name: "Workspace Management",
      description: "Branch optimization, visitor management, and meeting room booking.",
      href: "/solutions/workspace",
      icon: "mdi:office-building",
    },
  ];

  const stats = [
    { label: "Onboarding Time", value: "5 min" },
    { label: "Fraud Prevention", value: "99%" },
    { label: "Cost Reduction", value: "60%" },
    { label: "Compliance", value: "100%" },
  ];

  return (
    <IndustryDetail
      title="Banking & Finance"
      description="Secure and compliant solutions for banks, NBFCs, and financial institutions to streamline operations."
      longDescription="Financial institutions face intense pressure to digitize operations while maintaining security and compliance. Our solutions enable banks and NBFCs to onboard customers remotely, automate support, manage field operations, and optimize branches - all while meeting stringent regulatory requirements."
      icon="mdi:bank"
      color="from-green-500 to-green-600"
      challenges={challenges}
      solutions={solutions}
      stats={stats}
    />
  );
};

export default BankingFinancePage;
