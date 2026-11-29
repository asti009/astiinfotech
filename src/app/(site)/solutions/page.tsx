import HeroSub from "@/app/components/SharedComponent/HeroSub";
import SolutionsGrid from "@/app/components/Solutions/SolutionsGrid";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Solutions | Asti Infotech",
  description: "Discover our exceptional AI-powered solutions for field force monitoring, employee transport, school security, video KYC, and more.",
};

const SolutionsPage = () => {
  const breadcrumbLinks = [
    { href: "/", text: "Home" },
    { href: "/solutions", text: "Solutions" },
  ];

  return (
    <>
      <HeroSub
        title="Our Solutions"
        description="Empower Your Business: Discover Our Exceptional AI-Powered Solutions designed to enhance efficiency, security, and productivity."
        breadcrumbLinks={breadcrumbLinks}
      />
      <SolutionsGrid />
    </>
  );
};

export default SolutionsPage;
