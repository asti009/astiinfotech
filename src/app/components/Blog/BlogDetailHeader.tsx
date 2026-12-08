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
  updatedDate?: string;
}

const BlogDetailHeader = ({
  title,
  date,
  author,
  authorImage,
  category = "Technology",
  readTime = "5 min read",
  updatedDate,
}: BlogDetailHeaderProps) => {
  return (
    <section className="bg-grey pt-32 pb-12">
      <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
        {/* Category Tag */}
        <div className="mb-6">
          <Link 
            href={`/blogs?category=${encodeURIComponent(category)}`}
            className="inline-flex items-center bg-primary/10 text-primary text-sm font-semibold px-4 py-2 rounded-full hover:bg-primary/20 transition-colors uppercase tracking-wide"
          >
            {category}
          </Link>
        </div>

        {/* Title */}
        <h1 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-black leading-tight mb-8">
          {title}
        </h1>

        {/* Author & Meta Info */}
        <div className="flex flex-wrap items-center gap-3 text-sm text-black/60">
          {/* Author Avatar */}
          <div className="w-10 h-10 rounded-full bg-grey overflow-hidden flex items-center justify-center border border-black/10">
            <Image
              src={authorImage}
              alt={author}
              width={40}
              height={40}
              className="rounded-full object-cover"
            />
          </div>
          
          {/* Author Name */}
          <span className="font-medium text-black">{author}</span>
          
          <span className="text-black/30">·</span>
          
          {/* Read Time */}
          <span>{readTime}</span>
          
          <span className="text-black/30">·</span>
          
          {/* Published Date */}
          <span>Published {format(new Date(date), "MMM dd, yyyy")}</span>
          
          {/* Updated Date */}
          {updatedDate && (
            <>
              <span className="text-black/30">·</span>
              <span>Updated {format(new Date(updatedDate), "MMM dd, yyyy")}</span>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default BlogDetailHeader;
