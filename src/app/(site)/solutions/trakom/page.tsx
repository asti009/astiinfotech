import SolutionDetail from "@/app/components/Solutions/SolutionDetail";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "TRAKOM - School Security Solution | Asti Infotech",
  description: "End-to-end student security with a single app for worry-free school commute and seamless parent-school communication.",
};

const TrakomPage = () => {
  const features = [
    {
      title: "Student Tracking",
      description: "Real-time tracking of school buses with student boarding/deboarding alerts.",
      icon: "mdi:map-marker-account",
    },
    {
      title: "Parent App",
      description: "Dedicated app for parents to track their child's location and receive notifications.",
      icon: "mdi:cellphone-link",
    },
    {
      title: "RFID Integration",
      description: "RFID-based attendance and verification system for enhanced security.",
      icon: "mdi:card-account-details",
    },
    {
      title: "Communication Portal",
      description: "Seamless communication between parents, schools, and transport providers.",
      icon: "mdi:message-text",
    },
    {
      title: "Emergency Alerts",
      description: "Instant SOS alerts and emergency response coordination.",
      icon: "mdi:alert-circle",
    },
    {
      title: "Analytics Dashboard",
      description: "Comprehensive insights on routes, attendance, and safety compliance.",
      icon: "mdi:view-dashboard",
    },
  ];

  const benefits = [
    { title: "Parent Peace of Mind", value: "100%", icon: "mdi:heart" },
    { title: "Safety Compliance", value: "100%", icon: "mdi:shield-check" },
    { title: "Communication Speed", value: "Real-time", icon: "mdi:lightning-bolt" },
    { title: "Incident Reduction", value: "90%", icon: "mdi:trending-down" },
  ];

  const useCases = [
    "School bus tracking and management",
    "Student attendance monitoring",
    "Parent-school communication",
    "Emergency response coordination",
    "Route optimization for school transport",
    "Multi-school fleet management",
  ];

  return (
    <SolutionDetail
      title="TRAKOM"
      shortName="School Security Solution"
      description="End-to-end student security with a single App, for worry-free school commute and seamless parent-school communication."
      longDescription="TRAKOM is a comprehensive school security solution that ensures the safety of students during their commute. With real-time tracking, RFID integration, and instant parent notifications, TRAKOM provides complete peace of mind to parents while enabling schools to manage their transport operations efficiently."
      icon="mdi:school"
      color="from-purple-500 to-purple-600"
      features={features}
      benefits={benefits}
      useCases={useCases}
    />
  );
};

export default TrakomPage;
