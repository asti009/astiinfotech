import { Metadata } from "next";
import { getAllPosts, getPostBySlug } from "@/utils/markdown";
import markdownToHtml from "@/utils/markdownToHtml";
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

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug, [
    "title",
    "excerpt",
    "coverImage",
    "date",
    "author",
  ]);

  if (!post || !post.title) {
    return {
      title: "Blog Post Not Found",
      description: "The requested blog post could not be found.",
    };
  }

  const pageUrl = `${siteConfig.url}/blogs/${slug}`;
  const pageImage = post.coverImage?.startsWith("http")
    ? post.coverImage
    : `${siteConfig.url}${post.coverImage}`;

  return {
    title: post.title,
    description: post.excerpt || `Read ${post.title} on Asti Infotech blog.`,
    authors: [{ name: post.author || "Asti Infotech" }],
    openGraph: {
      title: post.title,
      description: post.excerpt || `Read ${post.title} on Asti Infotech blog.`,
      url: pageUrl,
      type: "article",
      publishedTime: post.date,
      authors: [post.author || "Asti Infotech"],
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
  const posts = getAllPosts(["title", "date", "excerpt", "coverImage", "slug"]);
  const post = getPostBySlug(slug, [
    "title",
    "author",
    "authorImage",
    "content",
    "coverImage",
    "date",
    "excerpt",
  ]);

  const content = await markdownToHtml(post.content || "");

  // Get related posts (exclude current post)
  const relatedPosts = posts.filter((p) => p.slug !== slug).slice(0, 3);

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
        category="Technology"
        readTime="5 min read"
      />
      <BlogDetailCover coverImage={post.coverImage} title={post.title} />
      <BlogDetailContent content={content} />
      <RelatedPosts posts={relatedPosts} />
    </>
  );
}
