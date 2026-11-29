import HeroSub from "@/app/components/SharedComponent/HeroSub";
import ResourcesGrid from "@/app/components/Resources/ResourcesGrid";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resources | Asti Infotech",
  description: "Access blogs, case studies, documentation, and FAQs to learn more about Asti Infotech's solutions.",
};

const ResourcesPage = () => {
  const breadcrumbLinks = [
    { href: "/", text: "Home" },
    { href: "/resources", text: "Resources" },
  ];

  return (
    <>
      <HeroSub
        title="Resources"
        description="Explore our comprehensive collection of blogs, case studies, documentation, and FAQs to help you get the most out of our solutions."
        breadcrumbLinks={breadcrumbLinks}
      />
      <ResourcesGrid />
    </>
  );
};

export default ResourcesPage;
