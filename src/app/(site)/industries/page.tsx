import HeroSub from "@/app/components/SharedComponent/HeroSub";
import IndustriesGrid from "@/app/components/Industries/IndustriesGrid";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Industries | Asti Infotech",
  description: "Discover how Asti Infotech's solutions transform businesses across Healthcare, Education, Banking, E-Commerce, Logistics, and Manufacturing.",
};

const IndustriesPage = () => {
  const breadcrumbLinks = [
    { href: "/", text: "Home" },
    { href: "/industries", text: "Industries" },
  ];

  return (
    <>
      <HeroSub
        title="Industries We Serve"
        description="Transforming businesses across diverse sectors with our AI-powered solutions tailored to meet unique industry challenges."
        breadcrumbLinks={breadcrumbLinks}
      />
      <IndustriesGrid />
    </>
  );
};

export default IndustriesPage;
