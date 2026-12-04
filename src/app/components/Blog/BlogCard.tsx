"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import { Blog } from "@/app/types/blog";

interface BlogCardProps {
  blog: Blog;
  featured?: boolean;
}

const BlogCard = ({ blog, featured = false }: BlogCardProps) => {
  const { title = "Untitled", coverImage, excerpt = "", date, slug = "", category = "Technology" } = blog;
  const imageSrc = coverImage ?? "/images/blog/blog_1.webp";

  if (featured) {
    return (
      <Link href={`/blogs/${slug}`} className="group block">
        <article className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
          <div className="grid md:grid-cols-2 gap-0">
            <div className="relative h-64 md:h-80 overflow-hidden">
              <Image
                src={imageSrc}
                alt={title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-8 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-primary/10 text-primary text-xs font-semibold px-3 py-1 rounded-full">
                  Featured
                </span>
                <span className="text-gray-500 text-sm">
                  {format(new Date(date), "MMM dd, yyyy")}
                </span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 group-hover:text-primary transition-colors mb-4">
                {title}
              </h2>
              <p className="text-gray-600 line-clamp-3 mb-6">
                {excerpt}
              </p>
              <div className="flex items-center text-primary font-semibold">
                Read Article
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </div>
          </div>
        </article>
      </Link>
    );
  }

  return (
    <Link href={`/blogs/${slug}`} className="group block h-full">
      <article className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 h-full flex flex-col">
        <div className="relative h-52 overflow-hidden">
          <Image
            src={imageSrc}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-4 left-4">
            <span className="bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-semibold px-3 py-1 rounded-full">
              {category}
            </span>
          </div>
        </div>
        <div className="p-6 flex flex-col flex-1">
          <span className="text-gray-500 text-sm mb-3">
            {format(new Date(date), "MMM dd, yyyy")}
          </span>
          <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary transition-colors mb-3 line-clamp-2">
            {title}
          </h3>
          <p className="text-gray-600 text-sm line-clamp-2 mb-4 flex-1">
            {excerpt}
          </p>
          <div className="flex items-center text-primary font-semibold text-sm mt-auto">
            Read More
            <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </div>
        </div>
      </article>
    </Link>
  );
};

export default BlogCard;
