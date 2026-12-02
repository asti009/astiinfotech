import Link from "next/link";

const CultureCards = () => {
  return (
    <section className="bg-[#f5f5f5] py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Left Card - Meet the Team */}
          <div className="bg-white rounded-xl overflow-hidden border border-gray-100 group">
            {/* Image */}
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src="/images/culture/chrishtmas.jpeg"
                alt="Meet the Team"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            {/* Content */}
            <div className="p-6 lg:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl lg:text-2xl font-semibold text-gray-900 mb-2">
                    Meet the Team Driving Innovation
                  </h3>
                  <p className="text-gray-600">
                    Explore our Teams, departments, expertise, and leadership.
                  </p>
                </div>
                <Link
                  href="/about/team"
                  className="flex-shrink-0 w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-primary hover:bg-primary hover:text-white hover:border-primary transition-all"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M7 17L17 7M17 7H7M17 7V17"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column - Two Cards Stacked */}
          <div className="flex flex-col gap-6">
            {/* Top Right Card - Experience the Culture (Image on top, text below) */}
            <div className="bg-white rounded-xl overflow-hidden border border-gray-100 flex-1 group">
              {/* Image */}
              <div className="aspect-[16/9] overflow-hidden">
                <img
                  src="/images/culture/coverimage.jpeg"
                  alt="Experience the Culture"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl lg:text-2xl font-semibold text-gray-900 mb-2">
                      Experience the Culture
                    </h3>
                    <p className="text-gray-600">
                      Dive into our workplace environment and values.
                    </p>
                  </div>
                  <Link
                    href="/about/culture"
                    className="flex-shrink-0 w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-primary hover:bg-primary hover:text-white hover:border-primary transition-all"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M7 17L17 7M17 7H7M17 7V17"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>

            {/* Bottom Right Card - Join Us */}
            <div className="bg-white rounded-xl overflow-hidden border border-gray-100">
              <div className="p-6 lg:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl lg:text-2xl font-semibold text-gray-900 mb-2">
                      Have a Knack of Building Ideas? Join Us.
                    </h3>
                    <p className="text-gray-600">
                      Visit our <Link href="/careers" className="underline hover:text-primary">job page</Link> for open roles.
                    </p>
                  </div>
                  <Link
                    href="/careers"
                    className="flex-shrink-0 w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-primary hover:bg-primary hover:text-white hover:border-primary transition-all"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M7 17L17 7M17 7H7M17 7V17"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CultureCards;
