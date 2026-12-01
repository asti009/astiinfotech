import React from "react";
import { Metadata } from "next";
import Hero from "@/app/components/Home/Hero";
import Partners from "@/app/components/Home/Partner";
import WhyNow from "@/app/components/Home/WhyNow";
import FeaturedProduct from "@/app/components/Home/FeaturedProduct";
import Practices from "@/app/components/Home/Practices";
import Work from "@/app/components/Home/Work";
import Industries from "@/app/components/Home/Industries";
import PointOfView from "@/app/components/Home/PointOfView";
import Insights from "@/app/components/Home/Insights";
import Recognition from "@/app/components/Home/Recognition";
import Clients from "@/app/components/Home/Clients";
import Testimonials from "@/app/components/Home/Testimonials";
import Locations from "@/app/components/Home/Locations";
import Services from "@/app/components/Home/Services";
import Features from "@/app/components/Home/Features";
import ProductDoc from "@/app/components/Home/ProductDoc";
import FAQ from "@/app/components/Home/FAQ";
import Info from "@/app/components/Home/Info";

export const metadata: Metadata = {
  title: "Asti Infotech",
};

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <Hero />
      
      {/* Partner Logos */}
      <Partners />
      
      {/* Why Now - Stats Section */}
      <WhyNow />
      
      {/* Featured Product - Asti AI */}
      <FeaturedProduct />
      
      {/* Our Practices */}
      <Practices />
      
      {/* Our Work - Case Studies */}
      {/* <Work /> */}
      
      {/* Industries We Serve */}
      <Industries />
      
      {/* Point of View - Perspectives */}
      <PointOfView />
      
      {/* Insights - Blog Preview */}
      <Insights />
      
      {/* Recognition - Awards */}
      <Recognition />
      
      {/* Partners Section */}
      <Clients />
      
      {/* Client Testimonials */}
      <Testimonials />
      
      {/* Office Locations - Just above footer */}
      <Locations />
    </main>
  );
}
