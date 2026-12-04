import { Metadata } from "next";
import { BlogHero, BlogGrid } from "@/app/components/Blog";
import { getAllBlogPosts } from "@/lib/wordpress";
import JsonLd from "@/app/components/SEO/JsonLd";
import { generateBreadcrumbSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/config";
import Locations from "@/app/components/Home/Locations";

export const metadata: Metadata = {
  title: "Blog - Technology Insights, Tutorials & Industry News",
  description: "Explore Asti Infotech's blog for the latest insights on AI, software development, digital transformation, fleet management, fintech, healthcare IT, and technology trends shaping the future.",
  keywords: [
    "technology blog",
    "software development insights",
    "AI trends",
    "digital transformation articles",
    "fleet management tips",
    "fintech news",
    "healthcare IT blog",
    "tech tutorials",
    "enterprise software insights",
    "mobile app development blog",
  ],
  openGraph: {
    title: "Blog | Asti Infotech - Technology Insights & Industry News",
    description: "Latest insights on AI, software development, digital transformation, and technology trends from Asti Infotech.",
    url: `${siteConfig.url}/blogs`,
    type: "website",
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: "Asti Infotech Blog" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | Asti Infotech - Technology Insights",
    description: "Latest insights on AI, software development, and technology trends.",
  },
  alternates: {
    canonical: `${siteConfig.url}/blogs`,
  },
};

// Blog listing schema
function generateBlogListingSchema(posts: any[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Asti Infotech Blog",
    description: "Technology insights, tutorials, and industry news from Asti Infotech",
    url: `${siteConfig.url}/blogs`,
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}/images/logo/asti-logo.svg`,
      },
    },
    blogPost: posts.slice(0, 10).map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      url: `${siteConfig.url}/blogs/${post.slug}`,
      datePublished: post.date,
      image: post.coverImage?.startsWith("http") 
        ? post.coverImage 
        : `${siteConfig.url}${post.coverImage}`,
    })),
  };
}

const Blog = async () => {
  // Fetch posts from WordPress CMS
  const posts = await getAllBlogPosts();

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Blog", url: "/blogs" },
  ];

  const pageSchemas = [
    generateBlogListingSchema(posts),
    generateBreadcrumbSchema(breadcrumbs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      <BlogHero />
      <BlogGrid posts={posts} />
      <Locations />
    </>
  );
};

export default Blog;
