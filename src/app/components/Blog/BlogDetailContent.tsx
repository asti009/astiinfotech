"use client";

import React from "react";

interface BlogDetailContentProps {
  content: string;
  tags?: string[];
}

const BlogDetailContent = ({ content, tags = [] }: BlogDetailContentProps) => {
  // Clean up WordPress content - decode HTML entities and fix common issues
  const cleanContent = content
    .replace(/&nbsp;/g, " ")
    .replace(/\n\n/g, "</p><p>")
    .replace(/<p><\/p>/g, "");

  return (
    <section className="bg-white py-12 lg:py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 max-w-7xl mx-auto">
          {/* Main Content */}
          <article className="lg:col-span-8">
            <div 
              className={`
                wp-content prose prose-lg max-w-none
                prose-headings:text-gray-900 prose-headings:font-bold prose-headings:leading-tight
                prose-h1:text-3xl prose-h1:mt-12 prose-h1:mb-6
                prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-5 prose-h2:border-l-4 prose-h2:border-primary prose-h2:pl-4
                prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-4 prose-h3:text-gray-800
                prose-h4:text-lg prose-h4:mt-6 prose-h4:mb-3 prose-h4:text-gray-800
                prose-h5:text-base prose-h5:mt-4 prose-h5:mb-2 prose-h5:font-semibold
                prose-h6:text-base prose-h6:mt-4 prose-h6:mb-2 prose-h6:font-semibold prose-h6:text-gray-700
                prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-6 prose-p:text-base
                prose-a:text-primary prose-a:font-medium prose-a:underline prose-a:underline-offset-4
                prose-strong:text-gray-900 prose-strong:font-bold
                prose-em:italic prose-em:text-gray-700
                prose-code:bg-gray-100 prose-code:px-2 prose-code:py-1 prose-code:rounded-md prose-code:text-sm prose-code:text-primary prose-code:font-mono
                prose-pre:bg-gray-900 prose-pre:rounded-xl prose-pre:overflow-x-auto prose-pre:p-4 prose-pre:shadow-lg
                prose-img:rounded-xl prose-img:shadow-lg prose-img:my-8 prose-img:w-full prose-img:object-cover
                prose-figure:my-8
                prose-figcaption:text-center prose-figcaption:text-sm prose-figcaption:text-gray-500 prose-figcaption:mt-3
                prose-ul:my-6 prose-ul:pl-0
                prose-ol:my-6 prose-ol:pl-0
                prose-li:text-gray-700 prose-li:mb-3 prose-li:leading-relaxed prose-li:pl-2
                prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:bg-primary/5 prose-blockquote:pl-6 prose-blockquote:pr-6 prose-blockquote:py-4 prose-blockquote:my-8 prose-blockquote:rounded-r-xl prose-blockquote:text-gray-700 prose-blockquote:font-medium
                prose-table:w-full prose-table:my-8 prose-table:border-collapse
                prose-th:bg-gray-100 prose-th:text-left prose-th:p-4 prose-th:font-semibold prose-th:text-gray-900 prose-th:border prose-th:border-gray-200
                prose-td:p-4 prose-td:border prose-td:border-gray-200 prose-td:text-gray-700
                prose-hr:my-10 prose-hr:border-gray-200
              `}
              dangerouslySetInnerHTML={{ __html: cleanContent }}
            />

            {/* Custom styles for WordPress content */}
            <style jsx global>{`
              .wp-content .wp-block-image {
                margin: 2rem 0;
              }
              
              .wp-content .wp-block-image img {
                border-radius: 0.75rem;
                box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
              }
              
              .wp-content .wp-block-image figcaption {
                text-align: center;
                font-size: 0.875rem;
                color: #6b7280;
                margin-top: 0.75rem;
              }
              
              .wp-content .wp-block-quote {
                border-left: 4px solid #6366f1;
                background: rgba(99, 102, 241, 0.05);
                padding: 1.5rem;
                margin: 2rem 0;
                border-radius: 0 0.75rem 0.75rem 0;
              }
              
              .wp-content .wp-block-quote p {
                margin: 0;
                font-size: 1.125rem;
                font-weight: 500;
                color: #374151;
              }
              
              .wp-content .wp-block-quote cite {
                display: block;
                margin-top: 1rem;
                font-size: 0.875rem;
                color: #6b7280;
                font-style: normal;
              }
              
              .wp-content mark {
                background: linear-gradient(180deg, transparent 60%, #fef08a 60%);
                padding: 0.1em 0.2em;
                border-radius: 0.25rem;
              }
              
              .wp-content .wp-block-columns {
                display: flex;
                flex-wrap: wrap;
                gap: 1.5rem;
                margin: 2rem 0;
              }
              
              .wp-content .wp-block-column {
                flex: 1;
                min-width: 200px;
              }
              
              .wp-content .wp-block-button__link {
                display: inline-flex;
                align-items: center;
                padding: 0.75rem 1.5rem;
                background: #6366f1;
                color: white;
                font-weight: 600;
                border-radius: 9999px;
                text-decoration: none;
                transition: all 0.2s;
              }
              
              .wp-content .wp-block-button__link:hover {
                background: #4f46e5;
                transform: translateY(-1px);
              }
              
              .wp-content ul {
                list-style: none;
                padding-left: 0;
              }
              
              .wp-content ul li {
                position: relative;
                padding-left: 1.75rem;
              }
              
              .wp-content ul li::before {
                content: "";
                position: absolute;
                left: 0;
                top: 0.625rem;
                width: 8px;
                height: 8px;
                background: #6366f1;
                border-radius: 50%;
              }
              
              .wp-content ol {
                list-style: none;
                counter-reset: item;
                padding-left: 0;
              }
              
              .wp-content ol li {
                position: relative;
                padding-left: 2.5rem;
                counter-increment: item;
              }
              
              .wp-content ol li::before {
                content: counter(item);
                position: absolute;
                left: 0;
                top: 0;
                width: 1.75rem;
                height: 1.75rem;
                background: #6366f1;
                color: white;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 0.875rem;
                font-weight: 600;
              }
              
              .wp-content .wp-block-gallery {
                display: grid;
                grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
                gap: 1rem;
                margin: 2rem 0;
              }
              
              .wp-content .wp-block-gallery img {
                width: 100%;
                height: 200px;
                object-fit: cover;
                border-radius: 0.5rem;
              }
              
              .wp-content .wp-block-separator {
                border: none;
                height: 1px;
                background: linear-gradient(90deg, transparent, #e5e7eb 20%, #e5e7eb 80%, transparent);
                margin: 3rem 0;
              }
              
              .wp-content .wp-block-pullquote {
                border-top: 4px solid #6366f1;
                border-bottom: 4px solid #6366f1;
                padding: 2rem;
                margin: 2.5rem 0;
                text-align: center;
              }
              
              .wp-content .wp-block-pullquote blockquote {
                border: none;
                background: transparent;
                padding: 0;
              }
              
              .wp-content .wp-block-pullquote p {
                font-size: 1.5rem;
                font-weight: 500;
                color: #111827;
                line-height: 1.4;
              }
              
              .wp-content .wp-block-code {
                background: #1f2937;
                padding: 1.5rem;
                border-radius: 0.75rem;
                overflow-x: auto;
                margin: 2rem 0;
              }
              
              .wp-content .wp-block-code code {
                background: transparent;
                color: #e5e7eb;
                font-size: 0.875rem;
                padding: 0;
              }
              
              .wp-content .wp-block-table {
                overflow-x: auto;
                margin: 2rem 0;
              }
              
              .wp-content .wp-block-table table {
                width: 100%;
                border-collapse: collapse;
              }
              
              .wp-content .wp-block-table th,
              .wp-content .wp-block-table td {
                padding: 1rem;
                border: 1px solid #e5e7eb;
                text-align: left;
              }
              
              .wp-content .wp-block-table th {
                background: #f9fafb;
                font-weight: 600;
              }
              
              .wp-content .wp-block-table tr:nth-child(even) {
                background: #f9fafb;
              }
              
              .wp-content .wp-block-embed {
                margin: 2rem 0;
              }
              
              .wp-content .wp-block-embed iframe {
                width: 100%;
                border-radius: 0.75rem;
                aspect-ratio: 16/9;
              }
              
              .wp-content .aligncenter {
                display: block;
                margin-left: auto;
                margin-right: auto;
              }
              
              .wp-content .alignleft {
                float: left;
                margin-right: 1.5rem;
                margin-bottom: 1rem;
              }
              
              .wp-content .alignright {
                float: right;
                margin-left: 1.5rem;
                margin-bottom: 1rem;
              }
              
              @media (max-width: 768px) {
                .wp-content .alignleft,
                .wp-content .alignright {
                  float: none;
                  margin: 1.5rem 0;
                }
              }
            `}</style>
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-32 space-y-8">
              {/* Share */}
              <div className="bg-gray-50 rounded-2xl p-6">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                  Share this article
                </h3>
                <div className="flex gap-3">
                  <button 
                    onClick={() => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, '_blank')}
                    className="w-10 h-10 flex items-center justify-center bg-[#1877F2] text-white rounded-full hover:opacity-90 transition-opacity"
                    aria-label="Share on Facebook"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </button>
                  <button 
                    onClick={() => window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}`, '_blank')}
                    className="w-10 h-10 flex items-center justify-center bg-black text-white rounded-full hover:opacity-90 transition-opacity"
                    aria-label="Share on X"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  </button>
                  <button 
                    onClick={() => window.open(`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(window.location.href)}`, '_blank')}
                    className="w-10 h-10 flex items-center justify-center bg-[#0A66C2] text-white rounded-full hover:opacity-90 transition-opacity"
                    aria-label="Share on LinkedIn"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </button>
                  <button 
                    onClick={() => {
                      navigator.clipboard.writeText(window.location.href);
                      alert('Link copied to clipboard!');
                    }}
                    className="w-10 h-10 flex items-center justify-center bg-gray-200 text-gray-700 rounded-full hover:bg-gray-300 transition-colors"
                    aria-label="Copy link"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Newsletter */}
              <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-6 border border-primary/10">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Stay Updated</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Get the latest insights and industry news delivered to your inbox weekly.
                </p>
                <form className="space-y-3">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm bg-white"
                  />
                  <button 
                    type="submit"
                    className="w-full bg-primary text-white font-semibold py-3 rounded-xl hover:bg-primary/90 transition-colors text-sm flex items-center justify-center gap-2"
                  >
                    Subscribe
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </button>
                </form>
              </div>

              {/* Tags */}
              {tags.length > 0 && (
                <div className="bg-gray-50 rounded-2xl p-6">
                  <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                    </svg>
                    Tags
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-white text-gray-600 text-sm px-3 py-1.5 rounded-full border border-gray-200 hover:border-primary hover:text-primary cursor-pointer transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* CTA */}
              <div className="bg-gray-900 rounded-2xl p-6 text-white">
                <h3 className="font-bold mb-2">Need a Custom Solution?</h3>
                <p className="text-sm text-gray-400 mb-4">
                  Let&apos;s discuss how we can help transform your business with technology.
                </p>
                <a 
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-5 py-2.5 rounded-full hover:bg-primary/90 transition-colors text-sm"
                >
                  Get in Touch
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default BlogDetailContent;
