import Link from "next/link";

const CareersCTA = () => {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gray-900 rounded-2xl p-8 lg:p-16">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-semibold text-white mb-4">
              Don't see the right role?
            </h2>
            <p className="text-gray-300 mb-8">
              We're always looking for talented people. Send us your resume and we'll keep you in mind for future opportunities.
            </p>
            <Link
              href="mailto:careers@astiinfotech.com"
              className="group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-sm select-none transition-all duration-300 ease-in-out border border-white bg-white text-gray-900 hover:bg-transparent hover:text-white font-medium h-12 pl-5 pr-2 text-sm"
            >
              <span>Send Your Resume</span>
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
        </div>
      </div>
    </section>
  );
};

export default CareersCTA;
