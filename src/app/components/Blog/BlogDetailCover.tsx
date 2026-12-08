"use client";

import React from "react";
import Image from "next/image";

interface BlogDetailCoverProps {
  coverImage: string;
  title: string;
}

const BlogDetailCover = ({ coverImage, title }: BlogDetailCoverProps) => {
  return (
    <section className="bg-white pb-12">
      <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
        <div className="relative h-[300px] md:h-[450px] lg:h-[550px] rounded-2xl overflow-hidden shadow-2xl">
          <Image
            src={coverImage}
            alt={title}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1200px"
          />
          {/* Gradient overlay for better aesthetics */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
        </div>
      </div>
    </section>
  );
};

export default BlogDetailCover;
