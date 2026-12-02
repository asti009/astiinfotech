"use client";

import { useState } from "react";

const values = [
  {
    number: "01",
    title: "Ownership",
    description:
      "We never say \"that's not my job.\" We act on behalf of the entire company. We think long term and don't sacrifice long-term value for short-term results.",
  },
  {
    number: "02",
    title: "Ever Learning and Curious",
    description:
      "We are never done learning and always seek to improve ourselves. New possibilities excite us and we act to explore them.",
  },
  {
    number: "03",
    title: "Invent and Simplify",
    description:
      "We innovate, invent, and simplify. We never say \"not invented here.\" And as we brave new things, we accept that we may be misunderstood for long periods of time.",
  },
  {
    number: "04",
    title: "Think Big",
    description:
      "We imagine big ideas and build them with gusto. We communicate bold moves without hesitation while serving our customers.",
  },
  {
    number: "05",
    title: "Insist on the Highest Standards",
    description:
      "We have high standards — many people might think these standards are unreasonably high, but we stick to them. We continually raise the bar and drive our teams to deliver high quality products, services, and processes.",
  },
  {
    number: "06",
    title: "Bias for Action",
    description:
      "Speed matters in business. Many decisions and actions are reversible and do not need extensive study. We value calculated risk taking.",
  },
  {
    number: "07",
    title: "Earn Trust",
    description:
      "We listen attentively, speak candidly, and treat others respectfully. We are vocally self-critical, even when doing so is awkward or embarrassing.",
  },
  {
    number: "08",
    title: "Dive Deep & Data-driven",
    description:
      "We operate at all levels, stay connected to the details, audit frequently, and are skeptical when metrics and anecdotes differ. No task is beneath us.",
  },
  {
    number: "09",
    title: "Have Backbone",
    description:
      "We respectfully challenge decisions when we disagree, even when doing so is uncomfortable or exhausting. We do not compromise for the sake of social cohesion. But once a decision is determined, we commit wholly.",
  },
  {
    number: "10",
    title: "Deliver Results",
    description:
      "We are focused on the key growth numbers of the business and deliver them with the right quality and in a timely fashion. Despite setbacks, we rise to the occasion and never settle.",
  },
  {
    number: "11",
    title: "We've Got Each Other's Backs",
    description:
      "We always look out for each other. We are like a phalanx. We move ahead together with gusto and are always ready to help and support each other.",
  },
];

const AboutValues = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16">
          {/* Left Side - Number Tabs */}
          <div className="lg:col-span-4">
            {/* Mobile: Horizontal scroll */}
            <div className="lg:hidden flex gap-2 overflow-x-auto pb-4 -mx-4 px-4 scrollbar-hide">
              {values.map((value, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-200 ${
                    activeIndex === index
                      ? "bg-gray-900 text-white"
                      : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                  }`}
                >
                  {value.number}
                </button>
              ))}
            </div>

            {/* Desktop: Vertical list */}
            <div className="hidden lg:flex flex-wrap gap-3">
              {values.map((value, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-14 h-14 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-200 ${
                    activeIndex === index
                      ? "bg-gray-900 text-white"
                      : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                  }`}
                >
                  {value.number}
                </button>
              ))}
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="lg:col-span-8">
            <div className="min-h-[200px]">
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                {values[activeIndex].title}
              </h3>
              <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
                {values[activeIndex].description}
              </p>
            </div>

            {/* Full Values List (shown below on mobile, side by side on desktop) */}
            <div className="mt-12 pt-12 border-t border-gray-200">
              <ol className="space-y-6">
                {values.map((value, index) => (
                  <li
                    key={index}
                    className={`flex gap-4 cursor-pointer group ${
                      activeIndex === index ? "opacity-100" : "opacity-60 hover:opacity-100"
                    }`}
                    onClick={() => setActiveIndex(index)}
                  >
                    <span className="flex-shrink-0 text-sm font-medium text-gray-400 w-6">
                      {index + 1}.
                    </span>
                    <span className="text-gray-700 group-hover:text-gray-900 transition-colors">
                      <strong className="font-semibold">{value.title}</strong>
                      <span className="text-gray-500"> — {value.description}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutValues;
