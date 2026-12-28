"use client";

const leaders = [
  {
    name: "Mahendra Pratap",
    role: "Chief Executive Officer",
    image: "/images/team/mp.png",
  },
  {
    name: "Sunity Choudhary",
    role: "Chief Technology Officer",
    image: "/images/team/sunitychoudhary.png",
  },
  {
    name: "Nitin Yadav",
    role: "Mentor",
    image: "/images/team/ny.png",
  },
];

const TeamLeadership = () => {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-gray-900 mb-4">
            Our Leadership Team
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl">
            At Asti Infotech, our core pillars—Innovation, Customer Obsession, and Frugality—define the way we build, collaborate, and deliver impact. These pillars are deep rooted in what we build and solutions for now and the future.
          </p>
        </div>

        {/* Leadership Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-4xl">
          {leaders.map((leader, index) => (
            <div key={index} className="group">
              {/* Image Container - Fixed height */}
              <div className="relative w-full h-[320px] sm:h-[350px] lg:h-[380px] rounded-xl overflow-hidden bg-gray-100 mb-4">
                <img
                  src={leader.image}
                  alt={leader.name}
                  className="absolute inset-0 w-full h-full object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-500"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    target.parentElement!.innerHTML = `
                      <div class="absolute inset-0 w-full h-full flex items-center justify-center text-gray-300 bg-gray-100">
                        <svg class="w-20 h-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                      </div>
                    `;
                  }}
                />
              </div>
              {/* Info */}
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                {leader.name}
              </h3>
              <p className="text-sm text-gray-500">
                {leader.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamLeadership;
