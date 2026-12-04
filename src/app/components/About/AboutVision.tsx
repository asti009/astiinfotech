"use client";

const AboutVision = () => {
  return (
    <section className="bg-[#f5f5f5] py-16 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          {/* Left - Label */}
          <div className="lg:col-span-4">
            <span className="text-sm font-medium text-gray-500 tracking-widest uppercase">
              VISION
            </span>
          </div>

          {/* Right - Vision Statement */}
          <div className="lg:col-span-8">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-[56px] font-bold text-gray-900 leading-[1.1]">
              Empower everyone to build things faster.
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutVision;
