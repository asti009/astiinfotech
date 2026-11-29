import HeroSub from "@/app/components/SharedComponent/HeroSub";
import FAQsSection from "@/app/components/Resources/FAQsSection";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQs | Asti Infotech",
  description: "Find answers to frequently asked questions about Asti Infotech's solutions, pricing, and support.",
};

const FAQsPage = () => {
  const breadcrumbLinks = [
    { href: "/", text: "Home" },
    { href: "/resources", text: "Resources" },
    { href: "/resources/faqs", text: "FAQs" },
  ];

  return (
    <>
      <HeroSub
        title="FAQs"
        description="Find quick answers to commonly asked questions about our solutions, pricing, implementation, and support."
        breadcrumbLinks={breadcrumbLinks}
      />
      <FAQsSection />
    </>
  );
};

export default FAQsPage;
