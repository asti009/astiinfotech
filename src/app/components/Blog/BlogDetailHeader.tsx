"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";

interface BlogDetailHeaderProps {
  title: string;
  date: string;
  author: string;
  authorImage: string;
  category?: string;
  readTime?: string;
}

const BlogDetailHeader = ({
  title,
  date,
  author,
  authorImage,
  category = "Technology",
  readTime = "5 min read",
}: BlogDetailHeaderProps) => {
  return (
    <section className="bg-white pt-32 pb-8">
      <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
          <Link href="/" className="hover:text-primary transition-colors">
            Home
          </Link>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <Link href="/blogs" className="hover:text-primary transition-colors">
            Blog
          </Link>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <span className="text-gray-900">{category}</span>
        </nav>

        {/* Category Tag */}
        <div className="mb-6">
          <span className="inline-flex items-center bg-primary/10 text-primary text-sm font-semibold px-4 py-2 rounded-full">
            {category}
          </span>
        </div>

        {/* Title */}
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-8">
          {title}
        </h1>

        {/* Author & Meta Info */}
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-4">
            <Image
              src={authorImage}
              alt={author}
              width={48}
              height={48}
              className="rounded-full object-cover"
            />
            <div>
              <p className="font-semibold text-gray-900">{author}</p>
              <p className="text-sm text-gray-500">Author</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {format(new Date(date), "MMMM dd, yyyy")}
            </div>
            <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {readTime}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogDetailHeader;
