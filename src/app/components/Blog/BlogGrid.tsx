"use client";

import React, { useState, useMemo } from "react";
import { Blog } from "@/app/types/blog";
import BlogCard from "./BlogCard";

interface BlogGridProps {
  posts: Blog[];
}

const BlogGrid = ({ posts }: BlogGridProps) => {
  const [activeCategory, setActiveCategory] = useState("All");

  // Extract unique categories from posts
  const categories = useMemo(() => {
    const uniqueCategories = new Set<string>();
    uniqueCategories.add("All");
    posts.forEach((post) => {
      if (post.category) {
        uniqueCategories.add(post.category);
      }
    });
    return Array.from(uniqueCategories);
  }, [posts]);

  // Filter posts by category
  const filteredPosts = useMemo(() => {
    if (activeCategory === "All") {
      return posts;
    }
    return posts.filter((post) => post.category === activeCategory);
  }, [posts, activeCategory]);

  const featuredPost = filteredPosts[0];
  const regularPosts = filteredPosts.slice(1);

  return (
    <section className="bg-gray-50 py-16">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? "bg-primary text-white"
                  : "bg-white text-gray-600 hover:bg-gray-100"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Featured Post */}
        {featuredPost && (
          <div className="mb-12">
            <BlogCard blog={featuredPost} featured />
          </div>
        )}

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {regularPosts.map((blog, index) => (
            <BlogCard key={index} blog={blog} />
          ))}
        </div>

        {/* Load More */}
        {posts.length >= 9 && (
          <div className="text-center mt-12">
            <button className="inline-flex items-center gap-2 bg-white border border-gray-200 text-gray-800 font-semibold px-8 py-3 rounded-full hover:bg-gray-50 transition-colors">
              Load More Articles
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default BlogGrid;
