"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { format } from "date-fns";
import { Blog } from "@/lib/wordpress/types";

const Insights = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_WORDPRESS_API_URL || "https://blog.astiinfotech.com/wp-json/wp/v2"}/posts?_embed&per_page=3&status=publish`
        );
        if (response.ok) {
          const posts = await response.json();
          const transformedPosts = posts.map((post: any) => {
            const author = post._embedded?.author?.[0];
            return {
              id: post.id,
              title: post.title.rendered,
              slug: post.slug,
              excerpt: post.excerpt.rendered.replace(/<[^>]*>/g, "").trim(),
              coverImage: post._embedded?.["wp:featuredmedia"]?.[0]?.source_url || "/images/blog/blog_1.webp",
              date: post.date,
              category: post._embedded?.["wp:term"]?.[0]?.[0]?.name || "Technology",
              readTime: `${Math.ceil(post.content.rendered.replace(/<[^>]*>/g, "").split(/\s+/).length / 200)} min read`,
              author: author?.name || "Asti Infotech",
              authorImage: author?.avatar_urls?.[96] || "/images/profile.png",
            };
          });
          setBlogs(transformedPosts);
        }
      } catch (error) {
        console.error("Error fetching blogs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  // Fallback data while loading
  const displayBlogs = blogs.length > 0 ? blogs : [
    {
      id: 1,
      category: "AI & Machine Learning",
      title: "How Generative AI is Transforming Product Development",
      excerpt: "Explore how leading companies are leveraging generative AI to accelerate innovation cycles and create smarter products.",
      coverImage: "/images/blog/blog_1.webp",
      date: new Date().toISOString(),
      readTime: "5 min read",
      slug: "generative-ai-product-development",
      author: "Asti Infotech",
      authorImage: "/images/profile.png",
    },
    {
      id: 2,
      category: "Engineering",
      title: "The Future of Cloud-Native Architecture",
      excerpt: "A deep dive into emerging patterns and best practices for building resilient, scalable cloud-native applications.",
      coverImage: "/images/blog/blog_2.webp",
      date: new Date().toISOString(),
      readTime: "7 min read",
      slug: "cloud-native-architecture",
      author: "Asti Infotech",
      authorImage: "/images/profile.png",
    },
    {
      id: 3,
      category: "Digital Transformation",
      title: "Building a Culture of Continuous Innovation",
      excerpt: "Learn how successful organizations foster innovation at scale while maintaining operational excellence.",
      coverImage: "/images/blog/blog_3.webp",
      date: new Date().toISOString(),
      readTime: "6 min read",
      slug: "continuous-innovation-culture",
      author: "Asti Infotech",
      authorImage: "/images/profile.png",
    },
  ];

  return (
    <section className="bg-white py-16 lg:py-24">
      <div ref={ref} className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-10 lg:mb-16"
        >
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 sm:gap-6">
            <h2 className="font-semibold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-black max-w-2xl leading-tight">
              Thoughts and perspectives from our team
            </h2>
            <Link
              href="/blogs"
              className="group inline-flex items-center justify-center gap-2 sm:gap-3 whitespace-nowrap rounded-sm select-none transition-all duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 border border-black bg-black text-white hover:bg-white hover:text-black font-medium h-10 pl-4 pr-1.5 text-sm w-fit"
            >
              View All Articles
              <span className="bg-white group-hover:bg-black rounded-sm p-1.5 flex items-center justify-center transition-colors duration-300">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#df0a0a"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </span>
            </Link>
          </div>
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-200 rounded-lg h-40 sm:h-52 mb-4 sm:mb-5"></div>
                <div className="h-4 bg-gray-200 rounded w-1/3 mb-2 sm:mb-3"></div>
                <div className="h-5 sm:h-6 bg-gray-200 rounded mb-2 sm:mb-3"></div>
                <div className="h-4 bg-gray-200 rounded w-2/3"></div>
              </div>
            ))}
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          >
            {displayBlogs.map((blog, index) => (
              <motion.article
                key={blog.id || index}
                variants={itemVariants}
                className="group"
              >
                <Link href={`/blogs/${blog.slug}`} className="block">
                  <div className="relative overflow-hidden rounded-lg mb-4 sm:mb-5">
                    <Image
                      src={blog.coverImage}
                      alt={blog.title}
                      width={400}
                      height={250}
                      className="w-full h-40 sm:h-52 object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                      <span className="text-xs font-medium text-primary uppercase tracking-wider">
                        {blog.category}
                      </span>
                      <span className="text-black/30">•</span>
                      <span className="text-xs text-black/50">{blog.readTime}</span>
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold text-black mb-2 sm:mb-3 group-hover:text-primary transition-colors line-clamp-2">
                      {blog.title}
                    </h3>
                    <p className="text-black/60 text-sm leading-relaxed line-clamp-2 mb-3 sm:mb-4">
                      {blog.excerpt}
                    </p>
                    
                    {/* Author & Date Row */}
                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                      <div className="flex items-center gap-2">
                        <Image
                          src={blog.authorImage || "/images/profile.png"}
                          alt={blog.author || "Author"}
                          width={24}
                          height={24}
                          className="rounded-full object-cover"
                        />
                        <span className="text-xs font-medium text-black/70">
                          {blog.author || "Asti Infotech"}
                        </span>
                      </div>
                      <span className="text-xs text-black/40">
                        {format(new Date(blog.date), "MMM dd, yyyy")}
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Insights;
