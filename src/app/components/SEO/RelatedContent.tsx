"use client";

import React from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { RelatedLink, PageLinks } from "@/lib/seo/internal-links";

interface RelatedContentProps {
  links: PageLinks;
  title?: string;
  showCTA?: boolean;
  variant?: "cards" | "list" | "compact";
}

const categoryIcons: Record<string, string> = {
  solution: "solar:widget-5-bold",
  industry: "solar:buildings-2-bold",
  resource: "solar:document-text-bold",
  blog: "solar:notebook-bold",
};

const categoryColors: Record<string, string> = {
  solution: "bg-primary/10 text-primary",
  industry: "bg-blue-100 text-blue-700",
  resource: "bg-green-100 text-green-700",
  blog: "bg-purple-100 text-purple-700",
};

export const RelatedContent: React.FC<RelatedContentProps> = ({
  links,
  title = "Related Content",
  showCTA = true,
  variant = "cards",
}) => {
  const allLinks = [...links.primary, ...links.secondary];

  if (variant === "compact") {
    return (
      <aside className="bg-gray-50 rounded-xl p-6" aria-labelledby="related-content-title">
        <h3 id="related-content-title" className="text-lg font-semibold text-gray-900 mb-4">
          {title}
        </h3>
        <nav aria-label="Related pages">
          <ul className="space-y-2">
            {links.primary.map((link, index) => (
              <li key={index}>
                <Link
                  href={link.href}
                  className="flex items-center gap-2 text-sm text-gray-600 hover:text-primary transition-colors py-1"
                >
                  <Icon
                    icon={categoryIcons[link.category || "resource"]}
                    className="w-4 h-4 text-gray-400"
                    aria-hidden="true"
                  />
                  <span>{link.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {showCTA && links.cta && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <Link
              href={links.cta.href}
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
            >
              {links.cta.title}
              <Icon icon="solar:arrow-right-linear" className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </aside>
    );
  }

  if (variant === "list") {
    return (
      <section className="py-12 border-t border-gray-100" aria-labelledby="related-content-title">
        <div className="container mx-auto px-4">
          <h2 id="related-content-title" className="text-2xl font-bold text-gray-900 mb-6">
            {title}
          </h2>
          <nav aria-label="Related pages">
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {allLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors group"
                  >
                    <span
                      className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center ${
                        categoryColors[link.category || "resource"]
                      }`}
                      aria-hidden="true"
                    >
                      <Icon
                        icon={categoryIcons[link.category || "resource"]}
                        className="w-5 h-5"
                      />
                    </span>
                    <div>
                      <span className="block text-sm font-medium text-gray-900 group-hover:text-primary transition-colors">
                        {link.title}
                      </span>
                      {link.description && (
                        <span className="block text-xs text-gray-500 mt-1">
                          {link.description}
                        </span>
                      )}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
    );
  }

  // Default: cards variant
  return (
    <section className="py-16 lg:py-20 bg-gray-50" aria-labelledby="related-content-title">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 id="related-content-title" className="text-2xl sm:text-3xl font-bold text-gray-900">
            {title}
          </h2>
          <p className="text-gray-600 mt-2">Explore more solutions and resources</p>
        </div>

        <nav aria-label="Related content">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {links.primary.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100"
              >
                <div className="flex items-start gap-4">
                  <span
                    className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${
                      categoryColors[link.category || "resource"]
                    } group-hover:scale-110 transition-transform`}
                    aria-hidden="true"
                  >
                    <Icon
                      icon={categoryIcons[link.category || "resource"]}
                      className="w-6 h-6"
                    />
                  </span>
                  <div className="flex-1">
                    <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                      {link.category}
                    </span>
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary transition-colors mt-1">
                      {link.title}
                    </h3>
                    {link.description && (
                      <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                        {link.description}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-4 text-primary font-medium text-sm">
                  <span>Learn more</span>
                  <Icon
                    icon="solar:arrow-right-linear"
                    className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </nav>

        {showCTA && links.cta && (
          <div className="text-center mt-10">
            <Link
              href={links.cta.href}
              className="group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-lg select-none transition-all duration-300 ease-in-out border border-black bg-black text-white hover:bg-white hover:text-black font-medium h-12 pl-6 pr-3 text-sm"
            >
              {links.cta.title}
              <span className="bg-white group-hover:bg-black rounded-md p-1.5 flex items-center justify-center transition-colors duration-300">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#df0a0a"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </span>
            </Link>
            {links.cta.description && (
              <p className="text-sm text-gray-500 mt-2">{links.cta.description}</p>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

// Quick Links component for sidebar or footer of pages
export const QuickLinks: React.FC<{
  links: RelatedLink[];
  title?: string;
}> = ({ links, title = "Quick Links" }) => {
  return (
    <nav className="bg-white rounded-xl border border-gray-100 p-5" aria-labelledby="quick-links-title">
      <h4 id="quick-links-title" className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
        {title}
      </h4>
      <ul className="space-y-3">
        {links.map((link, index) => (
          <li key={index}>
            <Link
              href={link.href}
              className="flex items-center gap-2 text-sm text-gray-600 hover:text-primary transition-colors"
            >
              <Icon icon="solar:arrow-right-up-linear" className="w-4 h-4" aria-hidden="true" />
              {link.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default RelatedContent;
