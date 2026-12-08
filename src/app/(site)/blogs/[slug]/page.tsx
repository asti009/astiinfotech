import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBlogPostBySlug, getAllBlogPosts } from "@/lib/wordpress";
import {
  BlogDetailHeader,
  BlogDetailCover,
  BlogDetailContent,
  RelatedPosts,
} from "@/app/components/Blog";
import JsonLd from "@/app/components/SEO/JsonLd";
import { generateArticleSchema, generateBreadcrumbSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/config";

type Props = {
  params: Promise<{ slug: string }>;
};

// Use dynamic rendering with revalidation instead of static generation
// This avoids building 246+ pages at build time
export const dynamicParams = true;
export const revalidate = 300; // Revalidate every 5 minutes

// Only generate a few popular/recent posts at build time
export async function generateStaticParams() {
  // Generate only the first 10 posts at build time
  // Other pages will be generated on-demand with ISR
  const recentPosts = await getAllBlogPosts(1, 10);
  return recentPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: "Blog Post Not Found",
      description: "The requested blog post could not be found.",
    };
  }

  const pageUrl = `${siteConfig.url}/blogs/${slug}`;
  const pageImage = post.coverImage?.startsWith("http")
    ? post.coverImage
    : `${siteConfig.url}${post.coverImage}`;

  // Combine post-specific keywords with site keywords
  const postKeywords = post.tags || [];
  const allKeywords = Array.isArray(postKeywords) 
    ? [...postKeywords, ...siteConfig.keywords.slice(0, 5)]
    : siteConfig.keywords.slice(0, 10);

  return {
    title: post.title,
    description: post.excerpt || `Read ${post.title} on Asti Infotech blog.`,
    keywords: allKeywords,
    authors: [{ name: post.author || "Asti Infotech" }],
    openGraph: {
      title: post.title,
      description: post.excerpt || `Read ${post.title} on Asti Infotech blog.`,
      url: pageUrl,
      type: "article",
      publishedTime: post.date,
      authors: [post.author || "Asti Infotech"],
      section: post.category || "Technology",
      tags: Array.isArray(postKeywords) ? postKeywords : [],
      images: [
        {
          url: pageImage,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt || `Read ${post.title} on Asti Infotech blog.`,
      images: [pageImage],
    },
    alternates: {
      canonical: pageUrl,
    },
  };
}

export default async function Post({ params }: Props) {
  const { slug } = await params;
  
  // Fetch the specific post
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  // Fetch only a few recent posts for related section (not all posts)
  const recentPosts = await getAllBlogPosts(1, 6);
  const relatedPosts = recentPosts.filter((p) => p.slug !== slug).slice(0, 3);

  const pageImage = post.coverImage?.startsWith("http")
    ? post.coverImage
    : post.coverImage || "/images/blog/blog_1.webp";

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Blog", url: "/blogs" },
    { name: post.title || "Article", url: `/blogs/${slug}` },
  ];

  const pageSchemas = [
    generateArticleSchema({
      title: post.title || "Blog Post",
      description: post.excerpt || "",
      url: `/blogs/${slug}`,
      image: pageImage,
      datePublished: post.date,
      author: post.author || "Asti Infotech",
    }),
    generateBreadcrumbSchema(breadcrumbs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      <BlogDetailHeader
        title={post.title}
        date={post.date}
        author={post.author || "Asti Infotech"}
        authorImage={post.authorImage || "/images/profile.png"}
        category={post.category || "Technology"}
        readTime={post.readTime || "5 min read"}
      />
      <BlogDetailCover coverImage={post.coverImage} title={post.title} />
      {/* WordPress returns HTML content directly, no need to convert */}
      <BlogDetailContent 
        content={post.content || ""} 
        category={post.category || "Technology"}
        excerpt={post.excerpt || ""}
        tags={post.tags || []}
      />
      <RelatedPosts posts={relatedPosts} />
    </>
  );
}
