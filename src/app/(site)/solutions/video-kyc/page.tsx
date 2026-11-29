import SolutionDetail from "@/app/components/Solutions/SolutionDetail";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Video KYC - Customer Identification Solution | Asti Infotech",
  description: "RBI-compliant digitized customer onboarding with AI-driven face detection and real-time document verification.",
};

const VideoKycPage = () => {
  const features = [
    {
      title: "Face Detection & Liveness",
      description: "AI-driven face detection with liveness checks to prevent fraud.",
      icon: "mdi:face-recognition",
    },
    {
      title: "Document Verification",
      description: "Real-time OCR-based document verification for Aadhaar, PAN, and more.",
      icon: "mdi:file-document-check",
    },
    {
      title: "RBI Compliance",
      description: "Fully compliant with RBI guidelines for video-based KYC.",
      icon: "mdi:certificate",
    },
    {
      title: "Geo-location Timestamps",
      description: "GPS-tagged verification with time stamps for audit trails.",
      icon: "mdi:map-clock",
    },
    {
      title: "Video Recording",
      description: "Secure video recording and storage for compliance and auditing.",
      icon: "mdi:video",
    },
    {
      title: "Integration APIs",
      description: "Easy integration with existing banking and fintech systems.",
      icon: "mdi:api",
    },
  ];

  const benefits = [
    { title: "Onboarding Time", value: "5 min", icon: "mdi:clock-fast" },
    { title: "Fraud Prevention", value: "99%", icon: "mdi:shield-lock" },
    { title: "Cost Savings", value: "60%", icon: "mdi:cash-minus" },
    { title: "Compliance", value: "100%", icon: "mdi:check-decagram" },
  ];

  const useCases = [
    "Bank account opening",
    "Insurance policy issuance",
    "Mutual fund investments",
    "Credit card applications",
    "Loan disbursement",
    "Digital wallet onboarding",
  ];

  return (
    <SolutionDetail
      title="Video KYC"
      shortName="Video Customer Identification Solution"
      description="RBI-compliant digitized customer onboarding in minutes. AI-driven face detection & liveness checks with real-time document verification."
      longDescription="Video KYC is a cutting-edge customer identification solution that enables financial institutions to onboard customers remotely in a secure and compliant manner. With AI-powered face recognition, liveness detection, and real-time document verification, Video KYC reduces onboarding time from days to minutes while ensuring complete regulatory compliance."
      icon="mdi:face-recognition"
      color="from-orange-500 to-orange-600"
      features={features}
      benefits={benefits}
      useCases={useCases}
    />
  );
};

export default VideoKycPage;
