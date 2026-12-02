import { Metadata } from "next";
import {
  TeamHero,
  TeamCollage,
  TeamLeadership,
  TeamMembers,
  TeamCTA,
} from "@/app/components/Team";
import Locations from "@/app/components/Home/Locations";

export const metadata: Metadata = {
  title: "Our Team | Asti Infotech",
  description:
    "Meet the team at Asti Infotech - innovators, collaborators, and builders driving digital transformation.",
  keywords: [
    "asti infotech team",
    "leadership team",
    "tech team",
    "software engineers",
    "company team",
  ],
};

const TeamPage = () => {
  return (
    <>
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
