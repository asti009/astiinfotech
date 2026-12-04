"use client";

const AboutMission = () => {
  return (
    <section className="bg-[#f5f5f5] py-20 lg:py-32">
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Label */}
        <span className="text-sm font-medium text-gray-500 tracking-widest uppercase block mb-8">
          MISSION
        </span>

        {/* Mission Statement */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-[52px] font-bold text-gray-900 leading-[1.2]">
          Combine human expertise with modern technologies to{" "}
          <span className="text-primary">solve real-world problems.</span>
        </h2>
      </div>
    </section>
  );
};

export default AboutMission;
