"use client";

import { useEffect, useRef, useState } from "react";

const values = [
  {
    id: "01",
    title: "Ownership",
    description: "We never say \"that's not my job.\" We act on behalf of the entire company. We think long term and don't sacrifice long-term value for short-term results.",
  },
  {
    id: "02",
    title: "Ever Learning and Curious",
    description: "We are never done learning and always seek to improve ourselves. New possibilities excite us and we act to explore them.",
  },
  {
    id: "03",
    title: "Invent and Simplify",
    description: "We innovate, invent, and simplify. We never say \"not invented here.\" And as we brave new things, we accept that we may be misunderstood for long periods of time.",
  },
  {
    id: "04",
    title: "Think Big",
    description: "We imagine big ideas and build them with gusto. We communicate bold moves without hesitation while serving our customers.",
  },
  {
    id: "05",
    title: "Insist on the Highest Standards",
    description: "We have high standards — many people might think these standards are unreasonably high, but we stick to them. We continually raise the bar and drive our teams to deliver high quality products, services, and processes.",
  },
  {
    id: "06",
    title: "Bias for Action",
    description: "Speed matters in business. Many decisions and actions are reversible and do not need extensive study. We value calculated risk taking.",
  },
  {
    id: "07",
    title: "Earn Trust",
    description: "We listen attentively, speak candidly, and treat others respectfully. We are vocally self-critical, even when doing so is awkward or embarrassing.",
  },
  {
    id: "08",
    title: "Dive Deep & Data-driven",
    description: "We operate at all levels, stay connected to the details, audit frequently, and are skeptical when metrics and anecdotes differ. No task is beneath us.",
  },
  {
    id: "09",
    title: "Have Backbone",
    description: "We respectfully challenge decisions when we disagree, even when doing so is uncomfortable or exhausting. We do not compromise for the sake of social cohesion. But once a decision is determined, we commit wholly.",
  },
  {
    id: "10",
    title: "Deliver Results",
    description: "We are focused on the key growth numbers of the business and deliver them with the right quality and in a timely fashion. Despite setbacks, we rise to the occasion and never settle.",
  },
  {
    id: "11",
    title: "We've Got Each Other's Backs",
    description: "We always look out for each other. We are like a phalanx. We move ahead together with gusto and are always ready to help and support each other.",
  },
];

const AboutValues = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const sectionTop = sectionRef.current.offsetTop;
      const scrollPosition = window.scrollY - sectionTop + window.innerHeight / 3;

      contentRefs.current.forEach((ref, index) => {
        if (ref) {
          const elementTop = ref.offsetTop;
          const elementBottom = elementTop + ref.offsetHeight;

          if (scrollPosition >= elementTop && scrollPosition < elementBottom) {
            setActiveIndex(index);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section ref={sectionRef} className="bg-white py-20 lg:py-32">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Two Column Sticky Layout */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-20">
          {/* Left Column - Sticky Numbers */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              {/* Section Label */}
              <span className="text-sm font-medium text-gray-400 tracking-widest uppercase block mb-8">
                OUR VALUES
              </span>

              {/* Number Circles */}
              <div className="flex flex-wrap gap-3">
                {values.map((value, index) => (
                  <button
                    key={value.id}
                    onClick={() => {
                      setActiveIndex(index);
                      contentRefs.current[index]?.scrollIntoView({
                        behavior: "smooth",
                        block: "center",
                      });
                    }}
                    className={`w-14 h-14 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${
                      activeIndex === index
                        ? "bg-gray-900 text-white shadow-lg scale-110"
                        : "bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-gray-700"
                    }`}
                  >
                    {value.id}
                  </button>
                ))}
              </div>

              {/* Active Value Title - Desktop Only */}
              <div className="hidden lg:block mt-10 pt-10 border-t border-gray-200">
                <p className="text-sm text-gray-400 mb-2">Currently viewing</p>
                <h3 className="text-xl font-bold text-gray-900 transition-all duration-300">
                  {values[activeIndex].title}
                </h3>
              </div>
            </div>
          </div>

          {/* Right Column - Scrolling Content */}
          <div className="lg:col-span-8">
            <div className="space-y-0">
              {values.map((value, index) => (
                <div
                  key={value.id}
                  ref={(el) => { contentRefs.current[index] = el; }}
                  className={`py-12 lg:py-16 border-b border-gray-100 last:border-b-0 transition-opacity duration-500 ${
                    activeIndex === index ? "opacity-100" : "opacity-40"
                  }`}
                >
                  {/* Mobile Number */}
                  <div className="lg:hidden mb-4">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gray-900 text-white text-sm font-semibold">
                      {value.id}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl sm:text-3xl lg:text-[32px] font-bold text-gray-900 mb-4 leading-tight">
                    {value.title}
                  </h3>

                  {/* Description */}
                  <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutValues;
