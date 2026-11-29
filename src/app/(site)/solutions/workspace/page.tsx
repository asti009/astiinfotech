import SolutionDetail from "@/app/components/Solutions/SolutionDetail";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Workspace Management Solution | Asti Infotech",
  description: "360-degree workspace management solution for future-ready workplaces to optimize resources and enhance productivity.",
};

const WorkspacePage = () => {
  const features = [
    {
      title: "Desk Booking",
      description: "Smart desk reservation system for hybrid work environments.",
      icon: "mdi:desk",
    },
    {
      title: "Meeting Room Management",
      description: "Book and manage meeting rooms with calendar integration.",
      icon: "mdi:door-sliding",
    },
    {
      title: "Visitor Management",
      description: "Digital visitor registration and badge printing system.",
      icon: "mdi:account-badge",
    },
    {
      title: "Space Analytics",
      description: "Understand space utilization with occupancy sensors and analytics.",
      icon: "mdi:floor-plan",
    },
    {
      title: "Access Control",
      description: "Integrated access control with QR codes and mobile credentials.",
      icon: "mdi:key-wireless",
    },
    {
      title: "Employee App",
      description: "Mobile app for booking, navigation, and workplace services.",
      icon: "mdi:cellphone-cog",
    },
  ];

  const benefits = [
    { title: "Space Utilization", value: "+40%", icon: "mdi:chart-timeline" },
    { title: "Energy Savings", value: "25%", icon: "mdi:lightning-bolt" },
    { title: "Employee Experience", value: "90%", icon: "mdi:emoticon-happy" },
    { title: "Operational Cost", value: "-30%", icon: "mdi:cash-minus" },
  ];

  const useCases = [
    "Hybrid workplace management",
    "Co-working spaces",
    "Corporate headquarters",
    "Multi-tenant buildings",
    "Innovation hubs",
    "Government offices",
  ];

  return (
    <SolutionDetail
      title="Workspace Management"
      shortName="Workspace Solution"
      description="360-degree workspace management solution for future-ready workplaces. Optimize resources, enhance productivity & collaboration."
      longDescription="Our Workspace Management Solution is designed for the modern hybrid workplace. It provides complete control over desk booking, meeting rooms, visitor management, and space utilization, helping organizations create efficient, collaborative, and employee-friendly work environments."
      icon="mdi:office-building"
      color="from-teal-500 to-teal-600"
      features={features}
      benefits={benefits}
      useCases={useCases}
    />
  );
};

export default WorkspacePage;
