"use client";

import React from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";

const BlogHero = () => {
  return (
    <section className="relative bg-gradient-to-b from-black via-black to-gray-900 pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-primary/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4 relative z-10">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <ol className="flex items-center gap-2 text-sm">
            <li>
              <Link 
                href="/" 
                className="text-white/60 hover:text-white transition-colors"
              >
                Home
              </Link>
            </li>
            <li className="text-white/40">
              <Icon icon="mdi:chevron-right" className="w-4 h-4" />
            </li>
            <li>
              <span className="text-white font-medium">Blog</span>
            </li>
          </ol>
        </nav>

        {/* Hero Content */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 rounded-full px-4 py-2 mb-6">
            <Icon icon="mdi:newspaper-variant-outline" className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Latest Insights</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Engineering, Design & 
            <span className="text-primary"> Technology</span> Insights
          </h1>
          
          <p className="text-lg sm:text-xl text-white/70 leading-relaxed mb-8 max-w-2xl">
            Discover insights from our team on software development, design trends, 
            and technology innovations that shape the future.
          </p>

          {/* Stats Row */}
          <div className="flex flex-wrap gap-8 pt-6 border-t border-white/10">
            <div>
              <div className="text-3xl font-bold text-white mb-1">50+</div>
              <div className="text-sm text-white/50">Published Articles</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-1">10+</div>
              <div className="text-sm text-white/50">Expert Authors</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-1">5</div>
              <div className="text-sm text-white/50">Categories</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogHero;
