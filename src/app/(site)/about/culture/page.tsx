import { Metadata } from "next";
import {
  CultureHero,
  CultureScrollImage,
  CultureGallery,
  CultureCards,
  CultureLife,
  CultureValues,
  CulturePerks,
  CultureCTA,
} from "@/app/components/Culture";
import Locations from "@/app/components/Home/Locations";

export const metadata: Metadata = {
  title: "Culture | Asti Infotech",
  description:
    "Discover the culture at Asti Infotech - behind the scenes of innovation, our values, perks, and what makes us a great place to work.",
  keywords: [
    "asti infotech culture",
    "company culture",
    "work life balance",
    "tech company culture",
    "employee benefits",
    "workplace values",
  ],
};

const CulturePage = () => {
  return (
    <>
      <CultureHero />
      <CultureScrollImage />
      <CultureGallery />
      <CultureCards />
      {/* <CultureLife /> */}
      {/* <CultureValues /> */}
      {/* <CulturePerks /> */}
      {/* <CultureCTA /> */}
      <Locations />
    </>
  );
};

export default CulturePage;
