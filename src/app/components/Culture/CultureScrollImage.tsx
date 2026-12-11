"use client";

import { useEffect, useRef, useState } from "react";

const CultureScrollImage = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [scrollX, setScrollX] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const section = sectionRef.current;
      const rect = section.getBoundingClientRect();
      const sectionTop = rect.top;
      const sectionHeight = rect.height;
      const windowHeight = window.innerHeight;

      // Calculate scroll progress when section is in view
      const scrollStart = windowHeight;
      const scrollEnd = -sectionHeight;
      const scrollRange = scrollStart - scrollEnd;
      
      // Current position relative to scroll range
      const currentPosition = sectionTop;
      const progress = Math.max(0, Math.min(1, (scrollStart - currentPosition) / scrollRange));

      // Calculate horizontal scroll amount
      const maxScrollX = 800;
      const newScrollX = progress * maxScrollX;
      
      setScrollX(newScrollX);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#f5f5f5]  overflow-hidden">
     

      {/* Horizontal Scroll Image - Full Width */}
      {/* <div className="relative overflow-hidden">
        <div
          className="transition-transform duration-75 ease-out"
          style={{
            transform: `translateX(-${scrollX}px)`,
          }}
        >
          <img
            src="/images/culture/cultureHeader.avif"
            alt="Asti Infotech Culture"
            className="w-auto h-[300px] sm:h-[400px] lg:h-[500px] max-w-none object-cover"
          />
        </div>
      </div> */}
       {/* Scroll to Explore - Full Width Centered */}
      {/* <div className="w-full border-t border-gray-200 py-4 mb-8">
        <p className="text-center text-sm text-gray-500">Scroll to Explore</p>
      </div> */}
    </section>
  );
};

export default CultureScrollImage;
