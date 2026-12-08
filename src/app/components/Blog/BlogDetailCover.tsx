"use client";

import React from "react";
import Image from "next/image";

interface BlogDetailCoverProps {
  coverImage: string;
  title: string;
}

const BlogDetailCover = ({ coverImage, title }: BlogDetailCoverProps) => {
  const hasValidImage = coverImage && !coverImage.includes('undefined');
  
  return (
    <section className="bg-grey pb-12">
      <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
        <div className="relative rounded-xl overflow-hidden border-2 border-dashed border-black/20 bg-white min-h-[300px] md:min-h-[400px]">
          {hasValidImage ? (
            <Image
              src={coverImage}
              alt={title}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1000px"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="text-primary text-sm font-medium">
                Hero image: {title}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default BlogDetailCover;
