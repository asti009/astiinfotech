"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import { Icon } from "@iconify/react";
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
        <article className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-black/5">
          <div className="grid md:grid-cols-2 gap-0">
            {/* Image Container with Aspect Ratio */}
            <div className="relative aspect-[4/3] md:aspect-auto md:h-full overflow-hidden">
              <Image
                src={imageSrc}
                alt={title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            
            {/* Content */}
            <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-4">
                <span className="inline-flex items-center gap-1.5 bg-primary text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                  <Icon icon="mdi:fire" className="w-3.5 h-3.5" />
                  Featured
                </span>
                <span className="text-black/50 text-sm flex items-center gap-1">
                  <Icon icon="mdi:calendar-outline" className="w-4 h-4" />
                  {format(new Date(date), "MMM dd, yyyy")}
                </span>
              </div>
              
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-black group-hover:text-primary transition-colors mb-4 leading-tight">
                {title}
              </h2>
              
              <p className="text-black/60 line-clamp-3 mb-6 leading-relaxed">
                {excerpt}
              </p>
              
              <div className="flex items-center text-primary font-semibold group-hover:gap-3 gap-2 transition-all">
                Read Article
                <Icon icon="mdi:arrow-right" className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </article>
      </Link>
    );
  }

  return (
    <Link href={`/blogs/${slug}`} className="group block h-full">
      <article className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 h-full flex flex-col border border-black/5">
        {/* Image Container with Fixed Aspect Ratio */}
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={imageSrc}
            alt={title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-700"
          />
          {/* Category Badge */}
          <div className="absolute top-4 left-4">
            <span className="bg-white/95 backdrop-blur-sm text-black text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm">
              {category}
            </span>
          </div>
          {/* Gradient Overlay on Hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
        
        {/* Content */}
        <div className="p-5 sm:p-6 flex flex-col flex-1">
          <span className="text-black/50 text-sm mb-3 flex items-center gap-1.5">
            <Icon icon="mdi:calendar-outline" className="w-4 h-4" />
            {format(new Date(date), "MMM dd, yyyy")}
          </span>
          
          <h3 className="text-lg sm:text-xl font-bold text-black group-hover:text-primary transition-colors mb-3 line-clamp-2 leading-snug">
            {title}
          </h3>
          
          <p className="text-black/60 text-sm line-clamp-2 mb-5 flex-1 leading-relaxed">
            {excerpt}
          </p>
          
          <div className="flex items-center text-primary font-semibold text-sm mt-auto pt-4 border-t border-black/5">
            <span className="group-hover:mr-2 transition-all">Read More</span>
            <Icon icon="mdi:arrow-right" className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </article>
    </Link>
  );
};

export default BlogCard;
