import SolutionDetail from "@/app/components/Solutions/SolutionDetail";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "DialTM - Video Conferencing Solution | Asti Infotech",
  description: "Video collaboration tool for seamless online communication with ERP integration and co-browsing capabilities.",
};

const DialtmPage = () => {
  const features = [
    {
      title: "HD Video Conferencing",
      description: "Crystal clear HD video and audio for seamless communication.",
      icon: "mdi:video-box",
    },
    {
      title: "Screen Sharing",
      description: "Share your screen, documents, and presentations in real-time.",
      icon: "mdi:monitor-share",
    },
    {
      title: "Co-browsing",
      description: "Browse web pages together with participants for better collaboration.",
      icon: "mdi:web",
    },
    {
      title: "Document Verification",
      description: "Verify documents during video calls with secure sharing.",
      icon: "mdi:file-check",
    },
    {
      title: "ERP Integration",
      description: "Seamlessly integrate with existing ERP and CRM systems.",
      icon: "mdi:puzzle",
    },
    {
      title: "Recording & Playback",
      description: "Record meetings for future reference and compliance.",
      icon: "mdi:record-circle",
    },
  ];

  const benefits = [
    { title: "Meeting Quality", value: "HD", icon: "mdi:high-definition-box" },
    { title: "Uptime", value: "99.9%", icon: "mdi:server" },
    { title: "Integration Time", value: "1 day", icon: "mdi:clock" },
    { title: "Cost Savings", value: "50%", icon: "mdi:cash-minus" },
  ];

  const useCases = [
    "Virtual exhibitions and trade fairs",
    "Remote customer support",
    "Online consultations",
    "Virtual sales meetings",
    "Remote document verification",
    "Team collaboration",
  ];

  return (
    <SolutionDetail
      title="DialTM"
      shortName="Video Conferencing Solution"
      description="Video collaboration tool for seamless online communication. Customizable, easily integrated with existing ERPs."
      longDescription="DialTM is a powerful video conferencing solution designed for businesses that need more than just video calls. With co-browsing capabilities, document verification, and seamless ERP integration, DialTM transforms how businesses conduct virtual meetings, exhibitions, and customer interactions."
      icon="mdi:video-box"
      color="from-cyan-500 to-cyan-600"
      features={features}
      benefits={benefits}
      useCases={useCases}
    />
  );
};

export default DialtmPage;
