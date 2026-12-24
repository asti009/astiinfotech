"use client";

import React, { useState, useMemo, useEffect, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import { Icon } from "@iconify/react";
import { Blog } from "@/app/types/blog";

interface BlogGridProps {
  posts: Blog[];
  totalPages?: number;
  currentPage?: number;
  totalPosts?: number;
}

const BlogGrid = ({ posts, totalPages = 1, currentPage = 1, totalPosts = 0 }: BlogGridProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentSlide, setCurrentSlide] = useState(0);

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

  // Featured posts for carousel (first 4)
  const featuredPosts = filteredPosts.slice(0, 4);
  // Popular articles for sidebar (next 5)
  const popularPosts = filteredPosts.slice(0, 5);
  // All other posts for grid
  const gridPosts = filteredPosts.slice(4);

  // Auto-advance carousel
  useEffect(() => {
    if (featuredPosts.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredPosts.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [featuredPosts.length]);

  const goToSlide = useCallback((index: number) => {
    setCurrentSlide(index);
  }, []);

  // Handle page change
  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", page.toString());
    router.push(`/blogs?${params.toString()}`);
  };

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxVisiblePages = 5;
    
    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);
      if (currentPage > 3) pages.push("...");
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      for (let i = start; i <= end; i++) {
        if (!pages.includes(i)) pages.push(i);
      }
      if (currentPage < totalPages - 2) pages.push("...");
      if (!pages.includes(totalPages)) pages.push(totalPages);
    }
    return pages;
  };

  const currentFeatured = featuredPosts[currentSlide];

  return (
    <section className="bg-white pb-16">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-10 border-b border-gray-200 pb-6">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setActiveCategory(category);
                setCurrentSlide(0);
              }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === category
                  ? "bg-primary text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Featured + Popular Layout */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {/* Featured Section - Left (2/3 width) */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <span className="bg-red-500 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded">
                Featured
              </span>
            </div>

            {currentFeatured && (
              <div className="relative">
                {/* Featured Card - Image above, text below */}
                <Link href={`/blogs/${currentFeatured.slug}`} className="group block">
                  <article>
                    {/* Image */}
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <Image
                        src={currentFeatured.coverImage || "/images/blog/blog_1.webp"}
                        alt={currentFeatured.title || "Featured post"}
                        fill
                        sizes="(max-width: 1024px) 100vw, 66vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>

                    {/* Carousel Dots - Below Image */}
                    {featuredPosts.length > 1 && (
                      <div className="flex justify-center gap-2 mt-4">
                        {featuredPosts.map((post, index) => (
                          <button
                            key={post.id || index}
                            onClick={(e) => {
                              e.preventDefault();
                              goToSlide(index);
                            }}
                            className={`w-2 h-2 rounded-full transition-all duration-300 ${
                              index === currentSlide
                                ? "bg-gray-900 w-6"
                                : "bg-gray-300 hover:bg-gray-400"
                            }`}
                            aria-label={`Go to slide ${index + 1}`}
                          />
                        ))}
                      </div>
                    )}

                    {/* Content Below Image */}
                    <div className="pt-5">
                      <div className="flex items-center gap-2 mb-3 text-sm">
                        <span className="text-gray-500 uppercase tracking-wide">
                          {format(new Date(currentFeatured.date), "MMM dd, yyyy")}
                        </span>
                        <span className="text-gray-300">|</span>
                        <span className="text-primary font-medium uppercase tracking-wide">
                          {currentFeatured.category || "Technology"}
                        </span>
                      </div>
                      
                      <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 leading-tight mb-4 group-hover:text-primary transition-colors">
                        {currentFeatured.title}
                      </h2>
                      
                      {/* Author info */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden">
                            <Image
                              src="/images/avatars/female-avatar.svg"
                              alt="Author"
                              width={40}
                              height={40}
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-gray-900">Asti Infotech</p>
                            <p className="text-xs text-gray-500 uppercase">Content Team</p>
                          </div>
                        </div>
                        <Icon icon="mdi:arrow-top-right" className="w-5 h-5 text-gray-400 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                      </div>
                    </div>
                  </article>
                </Link>

              </div>
            )}
          </div>

          {/* Popular Articles - Right (1/3 width) */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <span className="text-gray-900 text-sm font-bold uppercase tracking-wider">
                Popular Articles
              </span>
            </div>

            <div className="space-y-0 divide-y divide-gray-100">
              {popularPosts.map((post, index) => (
                <Link
                  key={post.id || index}
                  href={`/blogs/${post.slug}`}
                  className="group block py-4 first:pt-0"
                >
                  <article>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-medium text-primary uppercase tracking-wide">
                        {post.category || "Technology"}
                      </span>
                      <span className="text-gray-400">•</span>
                      <span className="text-xs text-gray-500 uppercase tracking-wide">
                        {format(new Date(post.date), "MMM dd, yyyy")}
                      </span>
                    </div>
                    <h3 className="text-sm sm:text-base font-semibold text-gray-900 group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                      {post.title}
                    </h3>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Posts Count */}
        {totalPosts > 0 && (
          <p className="text-gray-500 text-sm mb-8">
            Showing {posts.length} of {totalPosts} articles
          </p>
        )}

        {/* All Posts Grid */}
        {gridPosts.length > 0 && (
          <>
            <h2 className="text-xl font-bold text-gray-900 mb-8">All Articles</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {gridPosts.map((post, index) => (
                <Link
                  key={post.id || index}
                  href={`/blogs/${post.slug}`}
                  className="group block"
                >
                  <article className="bg-white overflow-hidden border border-gray-100 hover:shadow-lg transition-all duration-300">
                    {/* Image */}
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={post.coverImage || "/images/blog/blog_1.webp"}
                        alt={post.title || "Blog post"}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="bg-white/95 backdrop-blur-sm text-gray-900 text-xs font-semibold px-2.5 py-1 rounded-full">
                          {post.category || "Technology"}
                        </span>
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className="p-5">
                      <span className="text-xs text-gray-500 uppercase tracking-wide">
                        {format(new Date(post.date), "MMM dd, yyyy")}
                      </span>
                      <h3 className="text-base font-semibold text-gray-900 mt-2 group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                        {post.title}
                      </h3>
                      <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                        {post.excerpt}
                      </p>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 mt-12">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className={`flex items-center gap-1 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                currentPage === 1
                  ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              <Icon icon="mdi:chevron-left" className="w-4 h-4" />
              Prev
            </button>

            <div className="flex items-center gap-1">
              {getPageNumbers().map((page, index) => (
                <React.Fragment key={index}>
                  {page === "..." ? (
                    <span className="px-3 py-2 text-gray-400">...</span>
                  ) : (
                    <button
                      onClick={() => handlePageChange(page as number)}
                      className={`min-w-[40px] h-10 rounded-full text-sm font-medium transition-all ${
                        currentPage === page
                          ? "bg-primary text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {page}
                    </button>
                  )}
                </React.Fragment>
              ))}
            </div>

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={`flex items-center gap-1 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                currentPage === totalPages
                  ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Next
              <Icon icon="mdi:chevron-right" className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default BlogGrid;
