import IndustryDetail from "@/app/components/Industries/IndustryDetail";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Logistics & Transport Solutions | Asti Infotech",
  description: "Fleet management and tracking solutions for logistics companies to optimize operations and reduce costs.",
};

const LogisticsPage = () => {
  const challenges = [
    {
      title: "Fleet Visibility",
      description: "Tracking vehicles in real-time across large geographical areas.",
      icon: "mdi:map-marker-multiple",
    },
    {
      title: "Fuel Management",
      description: "Monitoring fuel consumption and preventing theft or misuse.",
      icon: "mdi:fuel",
    },
    {
      title: "Driver Management",
      description: "Tracking driver behavior, routes, and performance metrics.",
      icon: "mdi:steering",
    },
    {
      title: "Maintenance Planning",
      description: "Preventing breakdowns with timely maintenance scheduling.",
      icon: "mdi:wrench",
    },
    {
      title: "Employee Transport",
      description: "Managing staff transportation for shift-based operations.",
      icon: "mdi:bus",
    },
    {
      title: "Compliance",
      description: "Meeting regulatory requirements and documentation.",
      icon: "mdi:file-certificate",
    },
  ];

  const solutions = [
    {
      name: "VTMS",
      description: "Comprehensive fleet management with GPS tracking, fuel analytics, and maintenance scheduling.",
      href: "/solutions/vtms",
      icon: "mdi:truck-delivery",
    },
    {
      name: "AFM",
      description: "Employee transport automation for logistics staff with safety features.",
      href: "/solutions/afm",
      icon: "mdi:bus-clock",
    },
    {
      name: "IMPRINT",
      description: "Field force tracking for delivery personnel and operations staff.",
      href: "/solutions/imprint",
      icon: "mdi:account-group",
    },
    {
      name: "AI Assist",
      description: "Automated customer support for shipment tracking and delivery queries.",
      href: "/solutions/ai-assist",
      icon: "mdi:robot",
    },
  ];

  const stats = [
    { label: "Fleet Visibility", value: "100%" },
    { label: "Fuel Savings", value: "20%" },
    { label: "On-time Delivery", value: "95%" },
    { label: "Maintenance Cost", value: "-30%" },
  ];

  return (
    <IndustryDetail
      title="Logistics & Transport"
      description="Fleet management and tracking solutions for logistics companies to optimize operations and reduce costs."
      longDescription="The logistics industry operates on thin margins where efficiency is everything. Our solutions provide complete visibility into fleet operations, optimize fuel consumption, improve driver safety, and streamline employee transport - helping logistics companies deliver more with less."
      icon="mdi:truck-fast"
      color="from-orange-500 to-orange-600"
      challenges={challenges}
      solutions={solutions}
      stats={stats}
    />
  );
};

export default LogisticsPage;
