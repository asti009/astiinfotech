"use client";

import Image from "next/image";

const AboutHero = () => {
  return (
    <section className="bg-[#f5f5f5] pt-32 pb-0 lg:pt-40">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start pb-12 lg:pb-16">
          {/* Left - Title */}
          <div>
            <h1 className="text-3xl sm:text-4xl lg:text-[40px] font-normal text-gray-900 tracking-tight">
              ABOUT US
            </h1>
          </div>

          {/* Right - Description */}
          <div>
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
              At Asti Infotech, we stand apart by seamlessly blending AI innovation with expert digital product engineering and consulting. Our unique approach ensures transformative solutions that drive measurable business impact and foster lasting partnerships.
            </p>
          </div>
        </div>
      </div>

      {/* Full Width Office Image */}
      <div className="w-full">
        <div className="relative w-full aspect-[21/9] sm:aspect-[21/8] lg:aspect-[21/7]">
          <Image
            src="/images/hero/astiinfotechoffice.png"
            alt="Asti Infotech Team"
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
