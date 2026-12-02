import ProductPage from "@/app/components/Solutions/ProductPage";
import { Metadata } from "next";
import JsonLd from "@/app/components/SEO/JsonLd";
import { generateProductSchema, generateBreadcrumbSchema, generateFAQSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/config";

export const metadata: Metadata = {
  title: "Video KYC - AI-Powered Customer Verification Solution",
  description: "Video KYC is an RBI-compliant AI-powered customer verification solution with live video verification, face matching, document OCR, liveness detection, and fraud prevention for banks, NBFCs, and fintech companies.",
  keywords: [
    "video KYC solution",
    "online KYC verification",
    "RBI compliant KYC",
    "digital KYC India",
    "face verification API",
    "document verification",
    "liveness detection",
    "eKYC solution",
    "bank KYC software",
    "fintech KYC solution",
  ],
  openGraph: {
    title: "Video KYC - AI-Powered Customer Verification | Asti Infotech",
    description: "RBI-compliant video KYC with live verification, face matching, and document OCR for seamless customer onboarding.",
    url: `${siteConfig.url}/solutions/video-kyc`,
    type: "website",
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: "Video KYC Solution" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Video KYC - AI-Powered Customer Verification",
    description: "RBI-compliant video KYC with AI-powered face matching and document verification.",
  },
  alternates: {
    canonical: `${siteConfig.url}/solutions/video-kyc`,
  },
};

const videoKycFaqs = [
  { question: "What is Video KYC?", answer: "Video KYC is an AI-powered remote customer verification solution that enables banks and financial institutions to verify customer identity through live video calls with document verification." },
  { question: "Is Video KYC RBI compliant?", answer: "Yes, our Video KYC solution is fully compliant with RBI guidelines for video-based customer identification process (V-CIP)." },
  { question: "How does liveness detection work?", answer: "Our liveness detection uses AI to verify that a real person is present during verification by analyzing facial movements, blink detection, and other biometric markers to prevent spoofing." },
];

const VideoKycPage = () => {
  const features = [
    { title: "Live Video Verification", description: "Real-time video calls with customers for identity verification by trained agents.", icon: "solar:videocamera-record-bold" },
    { title: "AI Face Matching", description: "Advanced facial recognition to match customer face with ID documents.", icon: "solar:face-scan-circle-bold" },
    { title: "Document OCR", description: "Automated document data extraction from Aadhaar, PAN, and other IDs.", icon: "solar:document-bold" },
    { title: "Liveness Detection", description: "AI-powered liveness detection to prevent spoofing and fraud.", icon: "solar:shield-user-bold" },
    { title: "Geo-tagging", description: "Capture customer location during verification for compliance.", icon: "solar:map-point-bold" },
    { title: "Audit Trail", description: "Complete audit trail with video recordings and timestamps.", icon: "solar:clipboard-list-bold" },
  ];

  const stats = [
    { value: "95%", label: "First-time Pass Rate" },
    { value: "3min", label: "Average Verification Time" },
    { value: "99.9%", label: "Accuracy" },
    { value: "5M+", label: "KYCs Completed" },
  ];

  const useCases = [
    "Bank account opening",
    "Loan and credit card applications",
    "Insurance policy issuance",
    "Mutual fund investments",
    "Demat account opening",
    "Digital wallet verification",
  ];

  const integrations = ["Core Banking", "Loan Management", "CRM Systems", "UIDAI", "NSDL", "DigiLocker"];

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Solutions", url: "/solutions" },
    { name: "Video KYC", url: "/solutions/video-kyc" },
  ];

  const pageSchemas = [
    generateProductSchema({
      name: "Video KYC - AI-Powered Customer Verification",
      description: "RBI-compliant video KYC solution with live verification, face matching, document OCR, and liveness detection.",
      url: "/solutions/video-kyc",
      features: features.map(f => f.title),
    }),
    generateBreadcrumbSchema(breadcrumbs),
    generateFAQSchema(videoKycFaqs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      <ProductPage
        name="Video KYC"
        tagline="AI-Powered Customer Verification"
        description="RBI-compliant video-based KYC solution that enables seamless remote customer onboarding with AI-powered face matching, document verification, and liveness detection."
        heroImage="/images/team/teamCTA.avif"
        features={features}
        stats={stats}
        useCases={useCases}
        integrations={integrations}
      />
    </>
  );
};

export default VideoKycPage;
