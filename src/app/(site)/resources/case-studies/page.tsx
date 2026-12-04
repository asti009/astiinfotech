import HeroSub from "@/app/components/SharedComponent/HeroSub";
import CaseStudiesGrid from "@/app/components/Resources/CaseStudiesGrid";
import { Metadata } from "next";
import Locations from "@/app/components/Home/Locations";

export const metadata: Metadata = {
  title: "Case Studies | Asti Infotech",
  description: "Explore real-world success stories of how our solutions have transformed businesses across industries.",
};

const CaseStudiesPage = () => {
  const breadcrumbLinks = [
    { href: "/", text: "Home" },
    { href: "/resources", text: "Resources" },
    { href: "/resources/case-studies", text: "Case Studies" },
  ];

  return (
    <>
      <HeroSub
        title="Case Studies"
        description="Real-world success stories showcasing how our AI-powered solutions have helped businesses achieve remarkable results."
        breadcrumbLinks={breadcrumbLinks}
      />
      <CaseStudiesGrid />
      <Locations />
    </>
  );
};

export default CaseStudiesPage;
