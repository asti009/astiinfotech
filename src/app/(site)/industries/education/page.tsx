import IndustryDetail from "@/app/components/Industries/IndustryDetail";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Education Solutions | Asti Infotech",
  description: "Smart solutions for schools, colleges, and educational institutions to enhance safety and learning experiences.",
};

const EducationPage = () => {
  const challenges = [
    {
      title: "Student Safety",
      description: "Ensuring student safety during commute and within campus premises.",
      icon: "mdi:shield-account",
    },
    {
      title: "Parent Communication",
      description: "Keeping parents informed about their child's whereabouts and activities.",
      icon: "mdi:message-text",
    },
    {
      title: "Transport Management",
      description: "Managing school bus fleets and optimizing routes efficiently.",
      icon: "mdi:bus-school",
    },
    {
      title: "Virtual Learning",
      description: "Facilitating online classes and virtual parent-teacher meetings.",
      icon: "mdi:laptop",
    },
    {
      title: "Campus Management",
      description: "Managing facilities, visitors, and resources across campuses.",
      icon: "mdi:domain",
    },
    {
      title: "Administrative Efficiency",
      description: "Reducing manual administrative tasks and paperwork.",
      icon: "mdi:clipboard-text",
    },
  ];

  const solutions = [
    {
      name: "TRAKOM",
      description: "Complete school security solution with student tracking, parent app, and emergency alerts.",
      href: "/solutions/trakom",
      icon: "mdi:school",
    },
    {
      name: "DialTM",
      description: "Video conferencing for online classes, virtual PTMs, and remote learning sessions.",
      href: "/solutions/dialtm",
      icon: "mdi:video-box",
    },
    {
      name: "AFM",
      description: "School bus management with route optimization and real-time tracking.",
      href: "/solutions/afm",
      icon: "mdi:bus-clock",
    },
    {
      name: "Workspace Management",
      description: "Campus facility management, visitor tracking, and resource booking.",
      href: "/solutions/workspace",
      icon: "mdi:office-building",
    },
  ];

  const stats = [
    { label: "Parent Satisfaction", value: "98%" },
    { label: "Safety Incidents", value: "-90%" },
    { label: "Schools Served", value: "500+" },
    { label: "Students Protected", value: "1M+" },
  ];

  return (
    <IndustryDetail
      title="Education"
      description="Smart solutions for schools, colleges, and educational institutions to enhance safety and learning experiences."
      longDescription="Educational institutions need to balance student safety, parent engagement, and operational efficiency. Our solutions provide end-to-end coverage from student transport safety to virtual learning platforms, helping schools focus on what matters most - education."
      icon="mdi:school"
      color="from-blue-500 to-blue-600"
      challenges={challenges}
      solutions={solutions}
      stats={stats}
    />
  );
};

export default EducationPage;
