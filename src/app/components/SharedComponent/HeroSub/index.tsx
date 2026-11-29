import React, { FC } from "react";
import Breadcrumb from "@/app/components/Breadcrumb";
import { BreadcrumbLink } from "@/app/types/breadcrumb";

interface HeroSubProps {
  title: string;
  description: string;
  breadcrumbLinks: BreadcrumbLink[];
}

const HeroSub: FC<HeroSubProps> = ({ title, description, breadcrumbLinks }) => {
  return (
    <section className="pt-32 lg:pt-40 pb-16 relative bg-grey dark:bg-darklight">
      <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4 relative z-10">
        <div className="grid grid-cols-12">
          <div className="lg:col-span-7 col-span-12">
            <h2 className="dark:text-white md:text-6xl text-4xl font-bold text-black">
              {title}
            </h2>
            <p className="md:text-xl text-lg text-black/50 dark:text-white/50 font-medium my-8">
              {description}
            </p>
          </div>
          <div className="lg:col-span-5 col-span-12 flex-auto flex items-center lg:justify-end z-0">
            <Breadcrumb links={breadcrumbLinks} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSub;
