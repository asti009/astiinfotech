"use client";

import React from "react";
import Link from "next/link";

const BlogHero = () => {
  return (
    <section className="bg-white pt-32 pb-16 lg:pt-40 lg:pb-20">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <ol className="flex items-center gap-2 text-sm">
            <li>
              <Link 
                href="/" 
                className="text-gray-500 hover:text-gray-900 transition-colors"
              >
                Home
              </Link>
            </li>
            <li className="text-gray-400">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </li>
            <li>
              <span className="text-gray-900 font-medium">Blog</span>
            </li>
          </ol>
        </nav>

        {/* Hero Content */}
        <div className="max-w-3xl">
          <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-normal text-gray-900 leading-tight mb-6">
            Engineering, Design & Technology Insights
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
            Discover insights from our team on software development, design trends, 
            and technology innovations that shape the future.
          </p>
        </div>
      </div>
    </section>
  );
};

export default BlogHero;
