"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";

const FeaturedProduct = () => {
  const ref = useRef(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, { once: true });
  const [isPlaying, setIsPlaying] = useState(true);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <section className="bg-black py-16 lg:py-20 overflow-hidden">
      <div ref={ref} className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
        {/* Header with animated text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-6 sm:mb-8"
        >
          {/* Product Label */}
          <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
            <span className="text-white/60 text-xs sm:text-sm">Asti Infotech</span>
            <span className="text-white/30">·</span>
            <span className="text-white/60 text-xs sm:text-sm">Our flagship products</span>
          </div>

          {/* Main Headline with gradient animation */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 animate-gradient-x">
              AFM · IMPRINT · TRAKOM
            </span>
            <br />
            <span className="text-white">Smart Solutions for Modern Enterprises</span>
          </h2>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-white/60 text-base sm:text-lg max-w-2xl mb-8 sm:mb-10"
        >
          From employee transport management (AFM) to field force monitoring (IMPRINT) and school bus tracking (TRAKOM) — our integrated solutions help organizations streamline operations, ensure safety, and boost productivity.
        </motion.p>

        {/* Video Container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-purple-900/30 via-black to-orange-900/20 border border-white/10"
        >
          {/* Gradient Overlay on top */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10 pointer-events-none" />
          
          {/* Video */}
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-auto aspect-video object-cover"
          >
            <source src="/video/Asti_AFM_IMPRINT_TRAKOM_v4.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          {/* Play/Pause Button */}
          <button
            onClick={togglePlay}
            className="absolute bottom-4 right-4 z-20 w-12 h-12 flex items-center justify-center bg-white/10 backdrop-blur-sm rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300"
            aria-label={isPlaying ? "Pause video" : "Play video"}
          >
            <Icon
              icon={isPlaying ? "tabler:player-pause" : "tabler:player-play"}
              className="text-white"
              width="20"
              height="20"
            />
          </button>

          {/* Decorative gradient corners */}
          <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-purple-500/20 to-transparent rounded-br-full" />
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-orange-500/20 to-transparent rounded-tl-full" />
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-8 flex justify-center"
        >
          <Link
            href="/solutions"
            className="group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-full select-none transition-all duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 bg-white text-black hover:bg-primary hover:text-white font-medium h-12 px-6 text-sm"
          >
            Explore our solutions
            <span className="bg-black/10 group-hover:bg-white/20 rounded-full p-1.5 flex items-center justify-center transition-colors duration-300">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
          </Link>
        </motion.div>
      </div>

      {/* Add gradient animation keyframes */}
      <style jsx global>{`
        @keyframes gradient-x {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 4s ease infinite;
        }
      `}</style>
    </section>
  );
};

export default FeaturedProduct;
