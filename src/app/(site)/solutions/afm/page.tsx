import SolutionDetail from "@/app/components/Solutions/SolutionDetail";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "AFM - Employee Transport Automation | Asti Infotech",
  description: "Seamless employee transport management with safety, routing, rostering, and analytics.",
};

const AfmPage = () => {
  const features = [
    {
      title: "Smart Routing",
      description: "AI-powered route optimization for efficient pick-up and drop-off schedules.",
      icon: "mdi:map-marker-path",
    },
    {
      title: "Real-time Tracking",
      description: "Live vehicle tracking with ETA notifications for employees.",
      icon: "mdi:bus-marker",
    },
    {
      title: "Safety Features",
      description: "SOS alerts, driver verification, and emergency response integration.",
      icon: "mdi:shield-check",
    },
    {
      title: "Rostering Management",
      description: "Automated shift-based rostering with dynamic adjustments.",
      icon: "mdi:calendar-clock",
    },
    {
      title: "Fleet Analytics",
      description: "Comprehensive reports on fleet utilization, costs, and efficiency.",
      icon: "mdi:chart-bar",
    },
    {
      title: "Employee App",
      description: "Mobile app for booking rides, tracking vehicles, and managing preferences.",
      icon: "mdi:cellphone-check",
    },
  ];

  const benefits = [
    { title: "Cost Reduction", value: "18%", icon: "mdi:cash-minus" },
    { title: "Safety Compliance", value: "100%", icon: "mdi:shield" },
    { title: "On-time Arrivals", value: "95%", icon: "mdi:clock-check" },
    { title: "Employee Satisfaction", value: "92%", icon: "mdi:emoticon-happy" },
  ];

  const useCases = [
    "Corporate employee transportation",
    "IT park shuttle management",
    "BPO shift-based transport",
    "Factory worker commute management",
    "Hospital staff transportation",
    "Special event transportation",
  ];

  return (
    <SolutionDetail
      title="AFM"
      shortName="Employee Transport Automation (ETS)"
      description="Seamless employee transport management at your fingertips. Safety, routing, rostering, analytics and more."
      longDescription="AFM is a comprehensive Employee Transport Solution (ETS) designed to streamline and automate corporate transportation. With AI-powered routing, real-time tracking, and robust safety features, AFM ensures your employees reach their destinations safely and on time while significantly reducing operational costs."
      icon="mdi:bus-clock"
      color="from-green-500 to-green-600"
      features={features}
      benefits={benefits}
      useCases={useCases}
    />
  );
};

export default AfmPage;
