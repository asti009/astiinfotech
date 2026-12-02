"use client";

import { useEffect, useRef } from "react";

// Organize images into 5 columns for masonry layout
const columns = [
  // Column 1 - scrolls UP
  [
    "/images/culture/astilife.jpg",
    "/images/culture/event1.jpg",
    "/images/culture/party.jpg",
    "/images/culture/sonal.jpg",
    "/images/culture/event 1.jpg",
    "/images/culture/images (1).jpeg",
    "/images/culture/event 11.jpg",
  ],
  // Column 2 - scrolls DOWN (12 images)
  [
    "/images/culture/event2.jpg",
    "/images/culture/astilife2.jpg",
    "/images/culture/event3.jpg",
    "/images/culture/party2.jpg",
    "/images/culture/images (2).jpeg",
    "/images/culture/chrishtmas.jpeg",
    "/images/culture/team-asti.jpg",
    "/images/culture/sonal_event.jpg",
    "/images/culture/event4.jpg",
    "/images/culture/coverimage.jpeg",
    "/images/culture/astilifecricket.jpg",
    "/images/culture/party3.jpg",
  ],
  // Column 3 - scrolls UP
  [
    "/images/culture/coverimage.jpeg",
    "/images/culture/event4.jpg",
    "/images/culture/team-asti.jpg",
    "/images/culture/event5.jpg",
    "/images/culture/images (3).jpeg",
    "/images/culture/sonal_event.jpg",
    "/images/culture/astilifecricket.jpg",
  ],
  // Column 4 - scrolls DOWN (10 images)
  [
    "/images/culture/event6.jpg",
    "/images/culture/party3.jpg",
    "/images/culture/event7.jpg",
    "/images/culture/images.jpeg",
    "/images/culture/astilife.jpg",
    "/images/culture/event8.jpg",
    "/images/culture/party.jpg",
    "/images/culture/astilife2.jpg",
    "/images/culture/chrishtmas.jpeg",
    "/images/culture/sonal.jpg",
  ],
  // Column 5 - scrolls UP (12 images)
  [
    "/images/culture/party.jpg",
    "/images/culture/event1.jpg",
    "/images/culture/astilife2.jpg",
    "/images/culture/chrishtmas.jpeg",
    "/images/culture/team-asti.jpg",
    "/images/culture/event2.jpg",
    "/images/culture/sonal.jpg",
    "/images/culture/coverimage.jpeg",
    "/images/culture/event5.jpg",
    "/images/culture/images (1).jpeg",
    "/images/culture/party2.jpg",
    "/images/culture/event 11.jpg",
  ],
];

const CultureGallery = () => {
  const columnRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    // Animation speeds - columns 2,4 scroll DOWN (negative) at SLOWER speed
    // Columns 1,3,5 scroll UP (positive)
    const speeds = [0.3, -0.2, 0.3, -0.2, 0.3];
    const positions = [0, 0, 0, 0, 0];
    let animationId: number;

    const animate = () => {
      columnRefs.current.forEach((col, index) => {
        if (!col) return;

        const scrollHeight = col.scrollHeight / 2; // Half because we duplicate images
        positions[index] += speeds[index];

        // Reset position for seamless infinite loop
        if (speeds[index] > 0) {
          // Scrolling UP - reset when reached end
          if (positions[index] >= scrollHeight) {
            positions[index] = 0;
          }
        } else {
          // Scrolling DOWN - start from negative position
          if (positions[index] <= -scrollHeight) {
            positions[index] = 0;
          }
        }

        col.style.transform = `translateY(${-positions[index]}px)`;
      });

      animationId = requestAnimationFrame(animate);
    };

    // Initialize positions for down-scrolling columns (start from top)
    columnRefs.current.forEach((col, index) => {
      if (col && speeds[index] < 0) {
        positions[index] = 0;
      }
    });

    animationId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <section className="bg-white py-16 lg:py-24 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Gallery Container */}
        <div className="relative h-[500px] sm:h-[600px] lg:h-[700px] overflow-hidden rounded-2xl">
          {/* Gradient Overlays for smooth fade */}
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent z-10 pointer-events-none" />

          {/* Columns Container */}
          <div className="flex gap-3 sm:gap-4 h-full">
            {columns.map((images, colIndex) => (
              <div
                key={colIndex}
                className="flex-1 overflow-hidden"
              >
                <div
                  ref={(el) => { columnRefs.current[colIndex] = el; }}
                  className="flex flex-col gap-3 sm:gap-4"
                >
                  {/* Render images three times for seamless infinite loop */}
                  {[...images, ...images, ...images].map((src, imgIndex) => (
                    <div
                      key={imgIndex}
                      className="relative rounded-lg sm:rounded-xl overflow-hidden flex-shrink-0"
                    >
                      <img
                        src={src}
                        alt={`Culture ${colIndex + 1}-${imgIndex + 1}`}
                        className="w-full h-auto object-cover"
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CultureGallery;
