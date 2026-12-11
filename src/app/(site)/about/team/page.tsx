import { Metadata } from "next";
import {
  TeamHero,
  TeamCollage,
  TeamLeadership,
  TeamMembers,
  TeamCTA,
} from "@/app/components/Team";
import Locations from "@/app/components/Home/Locations";
import JsonLd from "@/app/components/SEO/JsonLd";
import { generateBreadcrumbSchema, generateWebPageSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/config";

export const metadata: Metadata = {
  title: "Our Team - Meet the Innovators & Builders",
  description:
    "Meet the talented team at Asti Infotech - software engineers, product managers, designers, and business experts driving digital transformation for enterprises worldwide.",
  keywords: [
    "asti infotech team",
    "leadership team",
    "tech team Bangalore",
    "software engineers India",
    "product team",
    "company team",
    "AI engineers",
    "development team",
  ],
  openGraph: {
    title: "Our Team | Asti Infotech",
    description: "Meet the talented team driving digital transformation at Asti Infotech.",
    url: `${siteConfig.url}/about/team`,
    type: "website",
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: "Asti Infotech Team" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Team | Asti Infotech",
    description: "Meet the talented team driving digital transformation at Asti Infotech.",
  },
  alternates: {
    canonical: `${siteConfig.url}/about/team`,
  },
};

const TeamPage = () => {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "About", url: "/about" },
    { name: "Team", url: "/about/team" },
  ];

  const pageSchemas = [
    generateWebPageSchema({
      name: "Our Team",
      description: "Meet the talented team at Asti Infotech - innovators, collaborators, and builders driving digital transformation.",
      url: "/about/team",
      breadcrumb: breadcrumbs,
    }),
    generateBreadcrumbSchema(breadcrumbs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      <TeamHero />
      <TeamCollage />
      <TeamLeadership />
      {/* <TeamMembers /> */}
      <TeamCTA />
      <Locations />
    </>
  );
};

export default TeamPage;
