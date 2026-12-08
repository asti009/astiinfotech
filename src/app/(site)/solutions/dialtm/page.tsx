import ProductPage from "@/app/components/Solutions/ProductPage";
import { Metadata } from "next";
import JsonLd from "@/app/components/SEO/JsonLd";
import { generateProductSchema, generateBreadcrumbSchema, generateFAQSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/config";

export const metadata: Metadata = {
  title: "DialTM - AI-Powered Video Conferencing Solution",
  description: "DialTM is a secure video conferencing platform with AI-powered features for automatic attendance, participant concentration analysis, screen sharing, webinars, live streaming, and OTT - all on a single platform.",
  keywords: [
    "video conferencing solution",
    "AI video conferencing",
    "secure video meetings",
    "webinar platform",
    "live streaming software",
    "online meeting solution",
    "virtual meeting platform",
    "video calling software",
    "enterprise video conferencing",
    "AES 256 encryption video",
    "automatic attendance tracking",
    "Make in India video conferencing",
  ],
  openGraph: {
    title: "DialTM - AI-Powered Video Conferencing | Asti Infotech",
    description: "Secure video conferencing with AI features for automatic attendance, concentration analysis, and seamless collaboration.",
    url: `${siteConfig.url}/solutions/dialtm`,
    type: "website",
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: "DialTM Video Conferencing" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "DialTM - AI-Powered Video Conferencing",
    description: "Secure video conferencing with AI-powered attendance tracking and concentration analysis.",
  },
  alternates: {
    canonical: `${siteConfig.url}/solutions/dialtm`,
  },
};

const dialtmFaqs = [
  { 
    question: "What is DialTM?", 
    answer: "DialTM is an AI-powered video conferencing platform that enables secure online meetings, webinars, and live streaming. It features automatic attendance tracking, participant concentration analysis, and AES 256 encryption for enterprise-grade security." 
  },
  { 
    question: "What makes DialTM different from other video conferencing tools?", 
    answer: "DialTM uniquely combines AI-powered features like automatic attendance marking and participant concentration level analysis. It also supports uninterrupted video calling even at low bandwidth and has no limit on call duration or number of participants." 
  },
  { 
    question: "Is DialTM secure for enterprise use?", 
    answer: "Yes, DialTM uses AES 256 encryption to ensure all meetings are private and protected. It's designed for secure team collaboration with enterprise-grade security features." 
  },
  { 
    question: "Can I use DialTM on mobile devices?", 
    answer: "Yes, DialTM is available on mobile phones, tablets, PCs, and web browsers. It integrates with native calendar applications for viewing scheduled meetings and quick reminders." 
  },
  { 
    question: "Does DialTM support webinars and live streaming?", 
    answer: "Yes, DialTM supports webinars and live streaming with simple setup steps and great quality. It's a complete platform for meetings, webinars, live streaming, and OTT." 
  },
];

const DialtmPage = () => {
  const features = [
    { 
      title: "AI-Powered Attendance", 
      description: "Automatic attendance tracking using AI to mark participants joining and leaving meetings.", 
      icon: "solar:user-check-rounded-bold" 
    },
    { 
      title: "Concentration Analysis", 
      description: "AI measures participant concentration levels during sessions for better engagement insights.", 
      icon: "solar:graph-new-bold" 
    },
    { 
      title: "Screen Sharing", 
      description: "Share your desktop screen or specific applications with all conference participants.", 
      icon: "solar:monitor-smartphone-bold" 
    },
    { 
      title: "Electronic Whiteboard", 
      description: "Collaborative virtual whiteboard for brainstorming and visual presentations.", 
      icon: "solar:pen-new-square-bold" 
    },
    { 
      title: "Meeting Recording", 
      description: "Record conferences for future reference with native recording functionality.", 
      icon: "solar:videocamera-record-bold" 
    },
    { 
      title: "Live Chat & Messaging", 
      description: "Text chat feature for 1:1 or group communication during conferences.", 
      icon: "solar:chat-round-dots-bold" 
    },
    { 
      title: "Webinars & Live Streaming", 
      description: "Host webinars and live stream events with high quality and simple setup.", 
      icon: "solar:play-stream-bold" 
    },
    { 
      title: "Host Controls", 
      description: "Mute/unmute participants, block video/audio, remove attendees, and manage hand raising.", 
      icon: "solar:shield-user-bold" 
    },
    { 
      title: "Calendar Integration", 
      description: "Sync with Google Calendar and Outlook for scheduled meetings and reminders.", 
      icon: "solar:calendar-bold" 
    },
    { 
      title: "No Call Limits", 
      description: "No limit on call duration or number of participants for video conferences.", 
      icon: "solar:infinity-bold" 
    },
    { 
      title: "Low Bandwidth Support", 
      description: "Uninterrupted video calling even at low bandwidth connections.", 
      icon: "solar:wifi-router-bold" 
    },
    { 
      title: "AES 256 Encryption", 
      description: "Enterprise-grade security with AES 256 encryption for all meetings.", 
      icon: "solar:lock-bold" 
    },
  ];

  const stats = [
    { value: "256-bit", label: "AES Encryption" },
    { value: "Unlimited", label: "Call Duration" },
    { value: "AI", label: "Powered Features" },
    { value: "4.5★", label: "G2 Rating" },
  ];

  const useCases = [
    "Corporate team meetings",
    "Educational institutions & virtual classrooms",
    "Webinars & online events",
    "Remote team collaboration",
    "Sales presentations & demos",
    "Healthcare telemedicine",
    "Government & public sector meetings",
    "Live streaming & OTT",
  ];

  const integrations = [
    "Google Calendar", 
    "Microsoft Outlook", 
    "WhatsApp", 
    "SMS", 
    "Messenger", 
    "Web Browser"
  ];

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Solutions", url: "/solutions" },
    { name: "DialTM", url: "/solutions/dialtm" },
  ];

  const pageSchemas = [
    generateProductSchema({
      name: "DialTM - AI-Powered Video Conferencing Solution",
      description: "Secure video conferencing platform with AI-powered attendance tracking, concentration analysis, webinars, and live streaming.",
      url: "/solutions/dialtm",
      features: features.map(f => f.title),
    }),
    generateBreadcrumbSchema(breadcrumbs),
    generateFAQSchema(dialtmFaqs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      <ProductPage
        name="DialTM"
        tagline="Video Conferencing Solution for All"
        description="Smart and intuitive AI-powered video conferencing platform for secure meetings, webinars, and live streaming. Join meetings quickly on mobile, PC, tablets, or web with AES 256 encryption. Features automatic attendance, concentration analysis, and seamless calendar integration - proudly contributing to the Make in India initiative."
        heroImage="/images/team/teamCTA.avif"
        features={features}
        stats={stats}
        useCases={useCases}
        integrations={integrations}
        externalUrl="https://dialtm.in/"
      />
    </>
  );
};

export default DialtmPage;
