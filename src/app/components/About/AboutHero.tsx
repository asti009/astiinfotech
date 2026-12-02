const AboutHero = () => {
  return (
    <section className="bg-white pt-32 pb-16 lg:pt-40 lg:pb-24">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
      
         <div className="max-w-3xl mb-12 lg:mb-16">
          <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-normal text-gray-900 leading-tight mb-6">
            About Us
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
            At Asti Infotech, we stand apart by seamlessly blending AI innovation with expert digital product engineering and consulting.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left - Text Content */}
          <div>
            <p className="text-lg sm:text-xl lg:text-[22px] text-gray-600 leading-relaxed mb-8">
              At Asti Infotech, we stand apart by seamlessly blending AI innovation with expert digital product engineering and consulting. Our unique approach ensures transformative solutions that drive measurable business impact and foster lasting partnerships.
            </p>
            <p className="text-lg sm:text-xl lg:text-[22px] text-gray-600 leading-relaxed">
              Whether you are starting out, sustaining growth, or scaling up, we boost your ROI.
            </p>
          </div>

          {/* Right - Image Placeholder */}
          <div className="relative">
            <div className="aspect-[4/3] bg-gray-100 rounded-lg overflow-hidden">
              {/* Image placeholder - replace with actual image */}
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Tagline */}
        <div className="mt-16 lg:mt-24 pt-12 border-t border-gray-200">
          <p className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-gray-900 leading-snug max-w-4xl">
            We think big, innovate with passion, and are customer obsessed.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
