import SolutionDetail from "@/app/components/Solutions/SolutionDetail";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "mShop - Live Video Shopping | Asti Infotech",
  description: "Live video shopping experience through video calls between buyers and sellers, revolutionizing e-commerce.",
};

const MshopPage = () => {
  const features = [
    {
      title: "Live Video Calls",
      description: "One-on-one video shopping experience between buyers and sellers.",
      icon: "mdi:video-account",
    },
    {
      title: "Product Showcase",
      description: "Real-time product demonstration and showcase capabilities.",
      icon: "mdi:gift",
    },
    {
      title: "In-app Payments",
      description: "Secure payment processing within the video call experience.",
      icon: "mdi:credit-card-check",
    },
    {
      title: "Virtual Try-on",
      description: "AR-powered virtual try-on for fashion and accessories.",
      icon: "mdi:hanger",
    },
    {
      title: "Chat & Messaging",
      description: "Integrated chat for pre and post-sale communication.",
      icon: "mdi:chat",
    },
    {
      title: "Analytics Dashboard",
      description: "Track sales, conversions, and customer engagement metrics.",
      icon: "mdi:chart-donut",
    },
  ];

  const benefits = [
    { title: "Conversion Rate", value: "3x", icon: "mdi:trending-up" },
    { title: "Customer Trust", value: "95%", icon: "mdi:handshake" },
    { title: "Return Rate", value: "-40%", icon: "mdi:package-down" },
    { title: "Avg Order Value", value: "+25%", icon: "mdi:cart-plus" },
  ];

  const useCases = [
    "Fashion and apparel retail",
    "Jewelry and luxury goods",
    "Electronics and gadgets",
    "Home decor and furniture",
    "Art and collectibles",
    "B2B wholesale",
  ];

  return (
    <SolutionDetail
      title="mShop"
      shortName="Live Video Shopping"
      description="Live video shopping experience through video calls between buyers and sellers. Revolutionizing e-commerce with personalized experience."
      longDescription="mShop brings the in-store shopping experience online through live video calls between buyers and sellers. By enabling real-time product demonstrations, personalized recommendations, and instant purchasing, mShop transforms e-commerce from a transactional experience to a relationship-building opportunity."
      icon="mdi:shopping"
      color="from-pink-500 to-pink-600"
      features={features}
      benefits={benefits}
      useCases={useCases}
    />
  );
};

export default MshopPage;
