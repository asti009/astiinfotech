import SolutionDetail from "@/app/components/Solutions/SolutionDetail";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "IMPRINT - Field Force Performance Monitoring | Asti Infotech",
  description: "AI-powered field force performance monitoring solution for enhanced efficiency and visibility of field teams.",
};

const ImprintPage = () => {
  const features = [
    {
      title: "Real-time Location Tracking",
      description: "Monitor your field team's location in real-time with GPS precision and geofencing capabilities.",
      icon: "mdi:map-marker-radius",
    },
    {
      title: "Attendance Management",
      description: "Automated attendance tracking with geo-tagged check-ins and check-outs.",
      icon: "mdi:clock-check",
    },
    {
      title: "Task & Activity Monitoring",
      description: "Track tasks, activities, and productivity metrics of your field workforce.",
      icon: "mdi:clipboard-check",
    },
    {
      title: "Route Optimization",
      description: "AI-powered route planning to minimize travel time and maximize efficiency.",
      icon: "mdi:routes",
    },
    {
      title: "Performance Analytics",
      description: "Comprehensive dashboards and reports for data-driven decision making.",
      icon: "mdi:chart-line",
    },
    {
      title: "Mobile App",
      description: "User-friendly mobile application for field staff with offline capabilities.",
      icon: "mdi:cellphone",
    },
  ];

  const benefits = [
    { title: "Efficiency Increase", value: "40%", icon: "mdi:trending-up" },
    { title: "Cost Reduction", value: "25%", icon: "mdi:cash-minus" },
    { title: "Time Savings", value: "30%", icon: "mdi:clock-fast" },
    { title: "Accuracy", value: "99%", icon: "mdi:target" },
  ];

  const useCases = [
    "Sales team tracking and performance monitoring",
    "Service technician management",
    "Delivery personnel monitoring",
    "Healthcare field staff management",
    "Retail merchandiser tracking",
    "Insurance agent field visits",
  ];

  return (
    <SolutionDetail
      title="IMPRINT"
      shortName="Field Force Performance Monitoring"
      description="AI-powered field force performance monitoring solution for enhanced efficiency and visibility of field teams."
      longDescription="IMPRINT is a comprehensive field force management solution that leverages artificial intelligence to monitor, track, and optimize the performance of your field workforce. From real-time location tracking to detailed performance analytics, IMPRINT provides complete visibility into your field operations, helping you make data-driven decisions and improve overall efficiency."
      icon="mdi:account-group"
      color="from-blue-500 to-blue-600"
      features={features}
      benefits={benefits}
      useCases={useCases}
    />
  );
};

export default ImprintPage;
