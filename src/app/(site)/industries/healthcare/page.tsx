import IndustryDetail from "@/app/components/Industries/IndustryDetail";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Healthcare Solutions | Asti Infotech",
  description: "Digital solutions for hospitals, clinics, and healthcare providers to improve patient care and operational efficiency.",
};

const HealthcarePage = () => {
  const challenges = [
    {
      title: "Patient Identification",
      description: "Ensuring accurate patient identification to prevent medical errors and fraud.",
      icon: "mdi:account-check",
    },
    {
      title: "Staff Management",
      description: "Managing field healthcare workers and home visit personnel efficiently.",
      icon: "mdi:doctor",
    },
    {
      title: "Patient Support",
      description: "Providing 24/7 patient support and handling high volumes of queries.",
      icon: "mdi:headset",
    },
    {
      title: "Facility Management",
      description: "Optimizing hospital space utilization and resource allocation.",
      icon: "mdi:hospital-building",
    },
    {
      title: "Transport Management",
      description: "Coordinating patient transport and staff commute efficiently.",
      icon: "mdi:ambulance",
    },
    {
      title: "Compliance & Documentation",
      description: "Maintaining regulatory compliance and proper documentation.",
      icon: "mdi:file-certificate",
    },
  ];

  const solutions = [
    {
      name: "Video KYC",
      description: "Secure patient onboarding with video-based identity verification for telemedicine and insurance.",
      href: "/solutions/video-kyc",
      icon: "mdi:face-recognition",
    },
    {
      name: "AI Assist",
      description: "AI-powered chatbot for handling patient queries, appointment booking, and health information.",
      href: "/solutions/ai-assist",
      icon: "mdi:robot",
    },
    {
      name: "IMPRINT",
      description: "Track and monitor field healthcare workers for home visits and community health programs.",
      href: "/solutions/imprint",
      icon: "mdi:account-group",
    },
    {
      name: "Workspace Management",
      description: "Optimize hospital space, manage visitor flow, and coordinate medical staff schedules.",
      href: "/solutions/workspace",
      icon: "mdi:office-building",
    },
  ];

  const stats = [
    { label: "Patient Satisfaction", value: "95%" },
    { label: "Query Resolution", value: "24/7" },
    { label: "Compliance Rate", value: "100%" },
    { label: "Efficiency Gain", value: "40%" },
  ];

  return (
    <IndustryDetail
      title="Healthcare"
      description="Digital solutions for hospitals, clinics, and healthcare providers to improve patient care and operational efficiency."
      longDescription="The healthcare industry faces unique challenges in patient care, compliance, and operational efficiency. Our AI-powered solutions help healthcare providers deliver better patient experiences, streamline operations, and maintain regulatory compliance while reducing costs and improving outcomes."
      icon="mdi:hospital-building"
      color="from-red-500 to-red-600"
      challenges={challenges}
      solutions={solutions}
      stats={stats}
    />
  );
};

export default HealthcarePage;
