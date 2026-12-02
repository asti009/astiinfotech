import Link from "next/link";

const CareersHero = () => {
  return (
    <section className="bg-[#f5f5f5] pt-28 pb-0 lg:pt-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-12 lg:mb-16">
          <ol className="flex items-center gap-2 text-sm">
            <li>
              <Link 
                href="/" 
                className="text-gray-500 hover:text-gray-900 transition-colors"
              >
                Home
              </Link>
            </li>
            <li className="text-gray-400">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </li>
            <li>
              <span className="text-gray-900 font-medium">Join Us</span>
            </li>
          </ol>
        </nav>

        {/* Hero Content */}
        <div className="max-w-3xl mb-12 lg:mb-16">
          <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-normal text-gray-900 leading-tight mb-6">
            Join Asti Infotech
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
            We're looking for passionate individuals who want to make a difference. Join our team of innovators, collaborators, and builders.
          </p>
        </div>

        {/* Hero Image - Full Width */}
        <div className="relative -mx-4 sm:-mx-6 lg:-mx-8">
          <div className="aspect-[21/9] lg:aspect-[3/1] overflow-hidden">
            <img
              src="/images/culture/coverimage.jpeg"
              alt="Asti Infotech Office"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareersHero;
