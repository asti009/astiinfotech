import Link from "next/link";

const TeamCTA = () => {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="max-w-lg">
            {/* Red accent line */}
            <div className="w-12 h-1 bg-primary mb-8" />
            
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold text-gray-900 leading-tight mb-4">
              Want to be part
              <br />
              of Asti Infotech?
            </h2>
            
            <p className="text-gray-500 mb-8">
              If you are an <span className="text-gray-700">innovator</span>, <span className="text-gray-700">collaborator</span>, and <span className="text-gray-700">builder</span> of ideas,
              <br />
              Asti Infotech is the perfect place for you.
            </p>
            
            <Link
              href="/careers"
              className="group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-sm select-none transition-all duration-300 ease-in-out border border-black bg-black text-white hover:bg-white hover:text-black font-medium h-12 pl-5 pr-2 text-sm"
            >
              <span>Explore Open Positions</span>
              <span className="flex items-center justify-center w-8 h-8 rounded-sm bg-primary transition-colors">
                <svg
                  className="w-4 h-4 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </span>
            </Link>
          </div>

          {/* Right Image with Pink Background */}
          <div className="relative">
            <div className="bg-[#fef2f2] rounded-2xl p-8 lg:p-12 flex items-center justify-center min-h-[300px] lg:min-h-[400px]">
              <img
                src="/images/team/teamCTA.avif"
                alt="Connect with our experts"
                className="max-h-[350px] lg:max-h-[400px] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamCTA;
