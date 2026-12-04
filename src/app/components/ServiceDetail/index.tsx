"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import ServiceHero from "./ServiceHero";
import ServiceOfferings from "./ServiceOfferings";
import ServiceCaseStudies from "./ServiceCaseStudies";
import ServiceTeam from "./ServiceTeam";
import ServiceCTA from "./ServiceCTA";
import ServiceFAQ from "./ServiceFAQ";
import ServiceDetailSkeleton from "../Skeleton/ServiceDetail/page";

interface Feature {
  title: string;
  description: string;
}

interface Service {
  icon: string;
  title: string;
  slug: string;
  image: string;
  description: string;
  detail: string;
  features: Feature[];
}

const ServiceDetail = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/service");
        if (!res.ok) throw new Error("Failed to fetch");

        const data = await res.json();
        setServices(data.ServicesData || []);
      } catch (error) {
        console.error("Error fetching services:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const { slug } = useParams();
  const item = services.find((service) => service.slug === slug);

  if (loading || !item) {
    return <ServiceDetailSkeleton />;
  }

  return (
    <>
      {/* Hero Section */}
      <ServiceHero title={item.title} description={item.description} />

      {/* Services/Features Section with numbered cards */}
      <ServiceOfferings
        title="Our Services"
        subtitle={item.detail}
        features={item.features}
      />

      {/* Case Studies Section */}
      <ServiceCaseStudies />

      {/* Team Section */}
      <ServiceTeam />

      {/* CTA Section */}
      <ServiceCTA />

      {/* FAQ Section */}
      <ServiceFAQ serviceTitle={item.title} />
    </>
  );
};

export default ServiceDetail;
