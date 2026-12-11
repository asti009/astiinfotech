import { Metadata } from "next";
import { siteConfig } from "./config";

/**
 * SEO Metadata Generator for consistent metadata across all pages
 */

export interface PageMetadataOptions {
  title: string;
  description: string;
  keywords?: string[];
  url: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article" | "product";
  noIndex?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  section?: string;
  tags?: string[];
}

/**
 * Generate comprehensive page metadata for Next.js App Router
 */
export function createPageMetadata({
  title,
  description,
  keywords = [],
  url,
  image,
  imageAlt,
  type = "website",
  noIndex = false,
  publishedTime,
  modifiedTime,
  author,
  section,
  tags,
}: PageMetadataOptions): Metadata {
  const pageUrl = `${siteConfig.url}${url}`;
  const pageImage = image || siteConfig.ogImage;
  const pageImageAlt = imageAlt || title;

  // Merge page keywords with site keywords (page keywords first)
  const allKeywords = [...keywords, ...siteConfig.keywords.slice(0, 10)];
  const uniqueKeywords = [...new Set(allKeywords)];

  const metadata: Metadata = {
    title,
    description,
    keywords: uniqueKeywords,
    authors: siteConfig.authors,
    creator: siteConfig.creator,
    publisher: siteConfig.name,
    openGraph: {
      title,
      description,
      url: pageUrl,
      siteName: siteConfig.name,
      locale: "en_US",
      type: type === "article" ? "article" : "website",
      images: [
        {
          url: pageImage,
          width: 1200,
          height: 630,
          alt: pageImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [pageImage],
      creator: siteConfig.social.twitter,
      site: siteConfig.social.twitter,
    },
    alternates: {
      canonical: pageUrl,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
  };

  // Add article-specific metadata
  if (type === "article" && metadata.openGraph) {
    const articleMetadata = metadata.openGraph as Record<string, unknown>;
    if (publishedTime) {
      articleMetadata.publishedTime = publishedTime;
    }
    if (modifiedTime) {
      articleMetadata.modifiedTime = modifiedTime;
    }
    if (author) {
      articleMetadata.authors = [author];
    }
    if (section) {
      articleMetadata.section = section;
    }
    if (tags && tags.length > 0) {
      articleMetadata.tags = tags;
    }
  }

  return metadata;
}

/**
 * Pre-configured metadata generators for common page types
 */

// Solution/Product page metadata
export function createSolutionMetadata({
  name,
  tagline,
  description,
  url,
  keywords = [],
  image,
}: {
  name: string;
  tagline: string;
  description: string;
  url: string;
  keywords?: string[];
  image?: string;
}): Metadata {
  return createPageMetadata({
    title: `${name} - ${tagline}`,
    description,
    keywords: [name.toLowerCase(), tagline.toLowerCase(), ...keywords],
    url,
    image,
    type: "product",
  });
}

// Industry page metadata
export function createIndustryMetadata({
  industry,
  solution,
  description,
  url,
  keywords = [],
}: {
  industry: string;
  solution: string;
  description: string;
  url: string;
  keywords?: string[];
}): Metadata {
  return createPageMetadata({
    title: `${solution} for ${industry}`,
    description,
    keywords: [
      `${industry.toLowerCase()} software`,
      `${industry.toLowerCase()} solutions`,
      ...keywords,
    ],
    url,
  });
}

// Blog/Article page metadata
export function createArticleMetadata({
  title,
  description,
  url,
  image,
  publishedTime,
  modifiedTime,
  author,
  category,
  tags,
}: {
  title: string;
  description: string;
  url: string;
  image: string;
  publishedTime: string;
  modifiedTime?: string;
  author?: string;
  category?: string;
  tags?: string[];
}): Metadata {
  return createPageMetadata({
    title,
    description,
    url,
    image,
    type: "article",
    publishedTime,
    modifiedTime,
    author,
    section: category,
    tags,
    keywords: tags,
  });
}

// Legal page metadata (privacy, terms)
export function createLegalMetadata({
  title,
  description,
  url,
}: {
  title: string;
  description: string;
  url: string;
}): Metadata {
  return createPageMetadata({
    title,
    description,
    url,
    keywords: [],
    noIndex: false, // Legal pages should be indexed
  });
}
