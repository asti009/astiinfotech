import IndustryDetail from "@/app/components/Industries/IndustryDetail";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Manufacturing Solutions | Asti Infotech",
  description: "Smart factory solutions for manufacturers to improve productivity, safety, and workforce management.",
};

const ManufacturingPage = () => {
  const challenges = [
    {
      title: "Workforce Management",
      description: "Tracking and managing large workforces across shifts and locations.",
      icon: "mdi:account-hard-hat",
    },
    {
      title: "Employee Transport",
      description: "Coordinating transport for shift-based factory workers.",
      icon: "mdi:bus",
    },
    {
      title: "Field Operations",
      description: "Managing field service technicians and maintenance crews.",
      icon: "mdi:wrench",
    },
    {
      title: "Safety Compliance",
      description: "Ensuring workplace safety and regulatory compliance.",
      icon: "mdi:shield-check",
    },
    {
      title: "Facility Management",
      description: "Optimizing factory floor space and meeting room utilization.",
      icon: "mdi:factory",
    },
    {
      title: "Visitor Management",
      description: "Managing contractors, vendors, and visitors securely.",
      icon: "mdi:badge-account",
    },
  ];

  const solutions = [
    {
      name: "IMPRINT",
      description: "Track field technicians, maintenance crews, and sales teams with real-time monitoring.",
      href: "/solutions/imprint",
      icon: "mdi:account-group",
    },
    {
      name: "AFM",
      description: "Automated employee transport for factory workers with shift-based rostering.",
      href: "/solutions/afm",
      icon: "mdi:bus-clock",
    },
    {
      name: "Workspace Management",
      description: "Factory floor optimization, meeting rooms, and visitor management.",
      href: "/solutions/workspace",
      icon: "mdi:office-building",
    },
    {
      name: "VTMS",
      description: "Fleet management for logistics and material transport operations.",
      href: "/solutions/vtms",
      icon: "mdi:truck-delivery",
    },
  ];

  const stats = [
    { label: "Productivity Gain", value: "35%" },
    { label: "Transport Cost", value: "-18%" },
    { label: "Safety Compliance", value: "100%" },
    { label: "Workforce Visibility", value: "100%" },
  ];

  return (
    <IndustryDetail
      title="Manufacturing"
      description="Smart factory solutions for manufacturers to improve productivity, safety, and workforce management."
      longDescription="Manufacturing companies face complex challenges in workforce management, logistics, and facility operations. Our solutions help manufacturers track field teams, automate employee transport, optimize facilities, and ensure safety compliance - all contributing to improved productivity and reduced operational costs."
      icon="mdi:factory"
      color="from-cyan-500 to-cyan-600"
      challenges={challenges}
      solutions={solutions}
      stats={stats}
    />
  );
};

export default ManufacturingPage;
