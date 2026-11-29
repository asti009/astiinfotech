import SolutionDetail from "@/app/components/Solutions/SolutionDetail";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "VTMS - Fleet Management Solution | Asti Infotech",
  description: "Enhanced fleet efficiency and visibility with multiple tracking metrics, optimization, and compliance management.",
};

const VtmsPage = () => {
  const features = [
    {
      title: "GPS Tracking",
      description: "Real-time vehicle tracking with historical route playback.",
      icon: "mdi:crosshairs-gps",
    },
    {
      title: "Fuel Analytics",
      description: "Monitor fuel consumption, detect theft, and optimize costs.",
      icon: "mdi:fuel",
    },
    {
      title: "Maintenance Alerts",
      description: "Predictive maintenance scheduling to minimize downtime.",
      icon: "mdi:wrench-clock",
    },
    {
      title: "Driver Behavior",
      description: "Monitor driving patterns, speed violations, and safety compliance.",
      icon: "mdi:steering",
    },
    {
      title: "Trip Management",
      description: "Automated trip sheets, expense tracking, and billing.",
      icon: "mdi:map-marker-distance",
    },
    {
      title: "Compliance Management",
      description: "Track documents, licenses, and regulatory compliance.",
      icon: "mdi:file-certificate",
    },
  ];

  const benefits = [
    { title: "Fuel Savings", value: "20%", icon: "mdi:fuel" },
    { title: "Fleet Visibility", value: "100%", icon: "mdi:eye" },
    { title: "Maintenance Cost", value: "-30%", icon: "mdi:tools" },
    { title: "Compliance", value: "100%", icon: "mdi:check-all" },
  ];

  const useCases = [
    "Logistics and delivery fleets",
    "Construction vehicle management",
    "Public transport operations",
    "Rental and leasing companies",
    "Emergency vehicle tracking",
    "Corporate fleet management",
  ];

  return (
    <SolutionDetail
      title="VTMS"
      shortName="Fleet Management Solution"
      description="Enhanced fleet efficiency & visibility with multiple tracking metrics. Fleet optimization, maintenance, fuel analytics, and compliance."
      longDescription="VTMS is a comprehensive fleet management solution that provides complete visibility and control over your vehicle operations. From real-time tracking to predictive maintenance, fuel analytics to compliance management, VTMS helps you optimize your fleet operations, reduce costs, and ensure regulatory compliance."
      icon="mdi:truck-delivery"
      color="from-indigo-500 to-indigo-600"
      features={features}
      benefits={benefits}
      useCases={useCases}
    />
  );
};

export default VtmsPage;
