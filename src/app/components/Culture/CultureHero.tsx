import Link from "next/link";

const CultureHero = () => {
  return (
    <section className="bg-[#f5f5f5] pt-28 pb-16 lg:pt-32 lg:pb-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-16 lg:mb-24">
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
              <span className="text-gray-900 font-medium">Culture</span>
            </li>
          </ol>
        </nav>

        {/* Hero Content */}
        <div className="max-w-4xl">
          <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-normal text-gray-900 leading-tight mb-6">
            The Asti Infotech Culture
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 leading-relaxed max-w-3xl">
            If you love pushing the boundaries of technology and collaborating with brilliant minds on bold experiments, you'll fit right in.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CultureHero;
