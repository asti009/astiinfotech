"use client";

import Link from "next/link";

const ManufacturingCTA = () => {
  return (
    <section className="bg-primary py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Build Your Smart Factory?
          </h2>
          <p className="text-lg sm:text-xl text-white/80 mb-8 leading-relaxed">
            Book a discovery session to explore how our smart factory solutions can improve your productivity and reduce operational costs.
          </p>
          <Link 
            href="/contact" 
            className="group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-sm select-none transition-all duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 border border-white bg-white text-black hover:bg-transparent hover:text-white font-medium h-12 pl-5 pr-2 text-sm"
          >
            Book a Discovery Session
            <span className="bg-black group-hover:bg-white rounded-sm p-1.5 flex items-center justify-center transition-colors duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#df0a0a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ManufacturingCTA;
