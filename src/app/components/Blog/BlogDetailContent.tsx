"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

interface BlogDetailContentProps {
  content: string;
  tags?: string[];
  author?: string;
  authorImage?: string;
  date?: string;
  category?: string;
  excerpt?: string;
}

interface TOCItem {
  id: string;
  text: string;
  level: number;
}

const BlogDetailContent = ({ 
  content, 
  tags = [], 
  category = "Technology",
  excerpt = "",
}: BlogDetailContentProps) => {
  const [tocItems, setTocItems] = useState<TOCItem[]>([]);
  const [activeId, setActiveId] = useState<string>("");

  // Clean up WordPress content
  const cleanContent = content
    .replace(/&nbsp;/g, " ")
    .replace(/\n\n/g, "</p><p>")
    .replace(/<p><\/p>/g, "");

  // Extract headings for Table of Contents
  useEffect(() => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(cleanContent, 'text/html');
    const headings = doc.querySelectorAll('h2, h3');
    
    const items: TOCItem[] = [];
    headings.forEach((heading, index) => {
      const id = `section-${index}`;
      const text = heading.textContent || '';
      const level = parseInt(heading.tagName.charAt(1));
      items.push({ id, text, level });
    });
    
    setTocItems(items);
  }, [cleanContent]);

  // Add IDs to headings in content
  useEffect(() => {
    const contentEl = document.querySelector('.blog-content');
    if (contentEl) {
      const headings = contentEl.querySelectorAll('h2, h3');
      headings.forEach((heading, index) => {
        heading.id = `section-${index}`;
      });
    }
  }, [cleanContent]);

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const headings = document.querySelectorAll('.blog-content h2, .blog-content h3');
      let currentActive = '';
      
      headings.forEach((heading) => {
        const rect = heading.getBoundingClientRect();
        if (rect.top <= 150) {
          currentActive = heading.id;
        }
      });
      
      setActiveId(currentActive);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Product links based on category
  const getProductLinks = () => {
    const categoryLower = category.toLowerCase();
    
    if (categoryLower.includes('field') || categoryLower.includes('tracking') || categoryLower.includes('employee')) {
      return {
        product: 'Imprint',
        productLink: '/solutions/imprint',
        productDescription: 'Field Force Management Software',
      };
    } else if (categoryLower.includes('transport') || categoryLower.includes('fleet') || categoryLower.includes('vehicle')) {
      return {
        product: 'TraKom',
        productLink: '/solutions/trakom',
        productDescription: 'Vehicle Tracking & Fleet Management',
      };
    } else if (categoryLower.includes('attendance') || categoryLower.includes('workforce')) {
      return {
        product: 'AFM',
        productLink: '/solutions/afm',
        productDescription: 'Attendance & Workforce Management',
      };
    }
    
    return {
      product: 'Asti Infotech',
      productLink: '/solutions',
      productDescription: 'Enterprise Software Solutions',
    };
  };

  const productInfo = getProductLinks();

  return (
    <section className="bg-white py-12 lg:py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 max-w-7xl mx-auto">
          
          {/* Left Sidebar - Table of Contents */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-32">
              <p className="text-xs font-semibold text-black/50 uppercase tracking-wider mb-4">
                ON THIS PAGE
              </p>
              <nav className="space-y-1">
                {tocItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`block text-left w-full text-sm py-1.5 transition-colors ${
                      item.level === 3 ? 'pl-4' : ''
                    } ${
                      activeId === item.id
                        ? 'text-primary font-medium border-l-2 border-primary pl-3'
                        : 'text-black/60 hover:text-black border-l-2 border-transparent pl-3'
                    }`}
                  >
                    {item.text}
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <article className="lg:col-span-6">
            {/* Highlighted Quote/Excerpt Box */}
            {excerpt && (
              <div className="bg-grey border-l-4 border-primary p-6 mb-10 rounded-r-lg">
                <p className="text-black text-base leading-relaxed font-medium">
                  {excerpt}
                </p>
              </div>
            )}

            {/* Content Area */}
            <div 
              className={`
                blog-content prose prose-lg max-w-none
                prose-headings:text-black prose-headings:font-bold prose-headings:leading-tight
                prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-5
                prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-4
                prose-h4:text-lg prose-h4:mt-6 prose-h4:mb-3
                prose-p:text-black/70 prose-p:leading-relaxed prose-p:mb-6 prose-p:text-base
                prose-a:text-primary prose-a:font-medium prose-a:no-underline hover:prose-a:underline
                prose-strong:text-black prose-strong:font-semibold
                prose-em:italic prose-em:text-black/70
                prose-code:bg-grey prose-code:px-2 prose-code:py-1 prose-code:rounded prose-code:text-sm prose-code:text-primary
                prose-pre:bg-black prose-pre:rounded-lg prose-pre:overflow-x-auto
                prose-img:rounded-lg prose-img:my-8 prose-img:w-full
                prose-ul:my-6 prose-ul:pl-0
                prose-ol:my-6 prose-ol:pl-0
                prose-li:text-black/70 prose-li:mb-3 prose-li:leading-relaxed
                prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:bg-grey prose-blockquote:pl-6 prose-blockquote:pr-6 prose-blockquote:py-4 prose-blockquote:my-8 prose-blockquote:rounded-r-lg prose-blockquote:text-black prose-blockquote:font-medium prose-blockquote:not-italic
                prose-hr:my-10 prose-hr:border-black/10
              `}
              dangerouslySetInnerHTML={{ __html: cleanContent }}
            />

            {/* Custom styles */}
            <style jsx global>{`
              .blog-content ul {
                list-style: none;
                padding-left: 0;
              }
              
              .blog-content ul li {
                position: relative;
                padding-left: 1.5rem;
                margin-bottom: 0.75rem;
              }
              
              .blog-content ul li::before {
                content: "";
                position: absolute;
                left: 0;
                top: 0.5rem;
                width: 6px;
                height: 6px;
                background: #950404;
                border-radius: 50%;
              }
              
              .blog-content ol {
                list-style: none;
                counter-reset: item;
                padding-left: 0;
              }
              
              .blog-content ol li {
                position: relative;
                padding-left: 2.5rem;
                counter-increment: item;
                margin-bottom: 1rem;
              }
              
              .blog-content ol li::before {
                content: counter(item) ".";
                position: absolute;
                left: 0;
                color: #950404;
                font-weight: 600;
              }
              
              .blog-content a {
                color: #950404;
                text-decoration: none;
              }
              
              .blog-content a:hover {
                text-decoration: underline;
              }
              
              .blog-content h2 {
                scroll-margin-top: 100px;
              }
              
              .blog-content h3 {
                scroll-margin-top: 100px;
              }
              
              .blog-content .wp-block-image {
                margin: 2rem 0;
              }
              
              .blog-content .wp-block-image img {
                border-radius: 0.5rem;
              }
              
              .blog-content .wp-block-quote {
                border-left: 4px solid #950404;
                background: #f9f9fb;
                padding: 1.5rem;
                margin: 2rem 0;
                border-radius: 0 0.5rem 0.5rem 0;
              }
              
              .blog-content .wp-block-quote p {
                margin: 0;
                font-weight: 500;
                color: #000;
              }
              
              .blog-content strong,
              .blog-content b {
                font-weight: 600;
                color: #000;
              }
              
              .blog-content .wp-block-table {
                overflow-x: auto;
                margin: 2rem 0;
              }
              
              .blog-content .wp-block-table table {
                width: 100%;
                border-collapse: collapse;
              }
              
              .blog-content .wp-block-table th,
              .blog-content .wp-block-table td {
                padding: 0.75rem 1rem;
                text-align: left;
                border-bottom: 1px solid rgba(0,0,0,0.1);
              }
              
              .blog-content .wp-block-table th {
                background: #f9f9fb;
                font-weight: 600;
                color: #000;
              }
            `}</style>

            {/* Tags Section */}
            {tags.length > 0 && (
              <div className="mt-12 pt-8 border-t border-black/10">
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <Link
                      key={tag}
                      href={`/blogs?tag=${encodeURIComponent(tag)}`}
                      className="bg-grey text-black/60 text-sm px-3 py-1.5 rounded-full hover:bg-primary/10 hover:text-primary transition-colors"
                    >
                      #{tag}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </article>

          {/* Right Sidebar */}
          <aside className="lg:col-span-3">
            <div className="sticky top-32 space-y-6">
              {/* CTA Card */}
              <div className="bg-black rounded-xl p-6 text-white">
                <h3 className="font-bold text-lg mb-2">
                  Transform Your Business
                </h3>
                <p className="text-sm text-white/70 mb-4">
                  See how our solutions can streamline your operations in a 30-minute walkthrough.
                </p>
                <Link 
                  href="/contact"
                  className="inline-flex items-center justify-center w-full bg-white text-black font-semibold px-5 py-2.5 rounded-lg hover:bg-grey transition-colors text-sm"
                >
                  Book a Demo
                </Link>
              </div>

              {/* Explore Product Links */}
              <div>
                <p className="text-xs font-semibold text-black/50 uppercase tracking-wider mb-4">
                  EXPLORE {productInfo.product.toUpperCase()}
                </p>
                <nav className="space-y-3">
                  <Link 
                    href={productInfo.productLink}
                    className="flex items-center text-primary text-sm font-medium hover:underline"
                  >
                    {productInfo.productDescription} →
                  </Link>
                  <Link 
                    href="/solutions"
                    className="flex items-center text-primary text-sm font-medium hover:underline"
                  >
                    All Features →
                  </Link>
                  <Link 
                    href="/resources/case-studies"
                    className="flex items-center text-primary text-sm font-medium hover:underline"
                  >
                    Case Studies →
                  </Link>
                </nav>
              </div>

              {/* Share Section */}
              <div className="pt-6 border-t border-black/10">
                <p className="text-xs font-semibold text-black/50 uppercase tracking-wider mb-4">
                  SHARE
                </p>
                <div className="flex gap-3">
                  <button 
                    onClick={() => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, '_blank')}
                    className="w-9 h-9 flex items-center justify-center bg-grey text-black/60 rounded-lg hover:bg-primary hover:text-white transition-colors"
                    aria-label="Share on Facebook"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </button>
                  <button 
                    onClick={() => window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}`, '_blank')}
                    className="w-9 h-9 flex items-center justify-center bg-grey text-black/60 rounded-lg hover:bg-primary hover:text-white transition-colors"
                    aria-label="Share on X"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  </button>
                  <button 
                    onClick={() => window.open(`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(window.location.href)}`, '_blank')}
                    className="w-9 h-9 flex items-center justify-center bg-grey text-black/60 rounded-lg hover:bg-primary hover:text-white transition-colors"
                    aria-label="Share on LinkedIn"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </button>
                  <button 
                    onClick={() => {
                      navigator.clipboard.writeText(window.location.href);
                    }}
                    className="w-9 h-9 flex items-center justify-center bg-grey text-black/60 rounded-lg hover:bg-primary hover:text-white transition-colors"
                    aria-label="Copy link"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default BlogDetailContent;
