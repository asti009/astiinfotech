"use client";

import { useState } from "react";
import { Icon } from "@iconify/react";

export interface UseCase {
  title: string;
  challenge: string;
  solution: string;
  product: string;
  results: string[];
  icon: string;
}

interface IndustryUseCasesProps {
  title: string;
  subtitle: string;
  useCases: UseCase[];
}

const IndustryUseCases = ({ title, subtitle, useCases }: IndustryUseCasesProps) => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="bg-gray-50 py-20 lg:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/5 border border-primary/10 rounded-md px-4 py-2 mb-6">
            <span className="text-sm font-medium text-primary">Success Stories</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {title}
          </h2>
          <p className="text-lg text-gray-600">{subtitle}</p>
        </div>

        {/* Use Cases Navigation */}
        <div className="flex flex-wrap gap-3 mb-12">
          {useCases.map((useCase, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`px-5 py-2.5 rounded-md text-sm font-medium transition-all duration-300 ${
                activeIndex === index
                  ? "bg-gray-900 text-white"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-gray-900"
              }`}
            >
              {useCase.title}
            </button>
          ))}
        </div>

        {/* Active Use Case Content */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left: Challenge & Solution */}
          <div className="space-y-6">
            {/* Challenge */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 lg:p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center">
                  <Icon icon="mdi:alert-circle-outline" className="w-5 h-5 text-red-500" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">The Challenge</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">{useCases[activeIndex].challenge}</p>
            </div>

            {/* Solution */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 lg:p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
                  <Icon icon="mdi:check-circle-outline" className="w-5 h-5 text-green-500" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Our Solution</h3>
              </div>
              <p className="text-gray-600 leading-relaxed mb-4">{useCases[activeIndex].solution}</p>
              <div className="inline-flex items-center gap-2 bg-primary/5 border border-primary/10 px-4 py-2 rounded-md">
                <span className="w-2 h-2 rounded-full bg-primary"></span>
                <span className="text-sm font-medium text-primary">
                  Powered by {useCases[activeIndex].product}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Results */}
          <div className="bg-gray-900 rounded-2xl p-6 lg:p-8">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                <Icon icon={useCases[activeIndex].icon} className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">{useCases[activeIndex].title}</h3>
                <p className="text-gray-400 text-sm">Measurable Results</p>
              </div>
            </div>

            <div className="space-y-5">
              {useCases[activeIndex].results.map((result, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-primary font-semibold text-sm">{idx + 1}</span>
                  </div>
                  <p className="text-gray-300 leading-relaxed">{result}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustryUseCases;
