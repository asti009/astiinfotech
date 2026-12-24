"use client";

import React from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";

const BlogHero = () => {
  return (
    <section className="bg-white pt-28 pb-8 lg:pt-36 lg:pb-12">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-6">
          <ol className="flex items-center gap-2 text-sm">
            <li>
              <Link 
                href="/" 
                className="text-gray-500 hover:text-primary transition-colors"
              >
                Home
              </Link>
            </li>
            <li className="text-gray-400">
              <Icon icon="mdi:chevron-right" className="w-4 h-4" />
            </li>
            <li>
              <span className="text-gray-900 font-medium">Blog</span>
            </li>
          </ol>
        </nav>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
          Blog
        </h1>
      </div>
    </section>
  );
};

export default BlogHero;
