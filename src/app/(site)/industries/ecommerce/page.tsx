import IndustryDetail from "@/app/components/Industries/IndustryDetail";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "E-Commerce Solutions | Asti Infotech",
  description: "Innovative solutions for online retailers to enhance customer experience and boost conversions.",
};

const EcommercePage = () => {
  const challenges = [
    {
      title: "Customer Experience",
      description: "Replicating the in-store shopping experience in online channels.",
      icon: "mdi:shopping",
    },
    {
      title: "High Return Rates",
      description: "Managing product returns due to mismatch in expectations.",
      icon: "mdi:package-down",
    },
    {
      title: "Customer Support",
      description: "Providing instant support across multiple channels 24/7.",
      icon: "mdi:headset",
    },
    {
      title: "Delivery Logistics",
      description: "Managing last-mile delivery and tracking efficiently.",
      icon: "mdi:truck-delivery",
    },
    {
      title: "Trust Building",
      description: "Building customer trust and reducing cart abandonment.",
      icon: "mdi:handshake",
    },
    {
      title: "Personalization",
      description: "Delivering personalized shopping experiences at scale.",
      icon: "mdi:account-star",
    },
  ];

  const solutions = [
    {
      name: "mShop",
      description: "Live video shopping platform connecting buyers with sellers for personalized experiences.",
      href: "/solutions/mshop",
      icon: "mdi:shopping",
    },
    {
      name: "AI Assist",
      description: "AI-powered customer support for product queries, order tracking, and returns.",
      href: "/solutions/ai-assist",
      icon: "mdi:robot",
    },
    {
      name: "VTMS",
      description: "Fleet management for delivery operations with real-time tracking.",
      href: "/solutions/vtms",
      icon: "mdi:truck-delivery",
    },
    {
      name: "IMPRINT",
      description: "Track and manage delivery personnel and field sales teams.",
      href: "/solutions/imprint",
      icon: "mdi:account-group",
    },
  ];

  const stats = [
    { label: "Conversion Rate", value: "3x" },
    { label: "Return Rate", value: "-40%" },
    { label: "Customer Trust", value: "95%" },
    { label: "Support 24/7", value: "Yes" },
  ];

  return (
    <IndustryDetail
      title="E-Commerce"
      description="Innovative solutions for online retailers to enhance customer experience and boost conversions."
      longDescription="E-commerce businesses need to stand out in a crowded market by delivering exceptional customer experiences. Our solutions help online retailers bridge the gap between physical and digital shopping, build trust, and optimize operations from customer support to last-mile delivery."
      icon="mdi:cart"
      color="from-purple-500 to-purple-600"
      challenges={challenges}
      solutions={solutions}
      stats={stats}
    />
  );
};

export default EcommercePage;
