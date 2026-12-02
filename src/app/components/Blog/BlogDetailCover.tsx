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
      <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
        <div className="relative h-[300px] md:h-[400px] lg:h-[500px] rounded-2xl overflow-hidden">
          <Image
            src={coverImage}
            alt={title}
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
};

export default BlogDetailCover;
