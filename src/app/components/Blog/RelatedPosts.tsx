"use client";

import React from "react";
import { Blog } from "@/app/types/blog";
import BlogCard from "./BlogCard";

interface RelatedPostsProps {
  posts: Blog[];
}

const RelatedPosts = ({ posts }: RelatedPostsProps) => {
  if (posts.length === 0) return null;

  return (
    <section className="bg-gray-50 py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              Continue Reading
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
              Related Articles
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.slice(0, 3).map((blog, index) => (
              <BlogCard key={index} blog={blog} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RelatedPosts;
