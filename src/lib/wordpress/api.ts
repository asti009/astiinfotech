import {
  WPPost,
  WPCareer,
  Blog,
  Career,
} from "./types";

// WordPress API base URL - uses environment variable or falls back to default
const WP_API_URL =
  process.env.NEXT_PUBLIC_WORDPRESS_API_URL ||
  "https://blog.astiinfotech.com/wp-json/wp/v2";

// Revalidation time in seconds (5 minutes for fresh content)
const REVALIDATE_TIME = 300;

/**
 * Paginated response type
 */
export interface PaginatedBlogResponse {
  posts: Blog[];
  totalPosts: number;
  totalPages: number;
  currentPage: number;
}

/**
 * Strip HTML tags from string
 */
function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, "").trim();
}

/**
 * Calculate estimated read time based on content
 */
function calculateReadTime(content: string): string {
  const wordsPerMinute = 200;
  const words = stripHtml(content).split(/\s+/).length;
  const minutes = Math.ceil(words / wordsPerMinute);
  return `${minutes} min read`;
}

/**
 * Transform WordPress post to Blog type
 */
function transformPost(post: WPPost): Blog {
  const author = post._embedded?.author?.[0];
  const featuredMedia = post._embedded?.["wp:featuredmedia"]?.[0];
  const categories = post._embedded?.["wp:term"]?.[0] || [];
  const tags = post._embedded?.["wp:term"]?.[1] || [];

  return {
    id: post.id,
    title: post.title.rendered,
    slug: post.slug,
    excerpt: stripHtml(post.excerpt.rendered),
    content: post.content.rendered,
    coverImage: featuredMedia?.source_url || "/images/blog/blog_1.webp",
    date: post.date,
    category: categories[0]?.name || "Technology",
    readTime: calculateReadTime(post.content.rendered),
    author: author?.name || "Asti Infotech",
    authorImage: author?.avatar_urls?.[96] || "/images/profile.png",
    tags: tags.map((tag) => tag.name),
  };
}

/**
 * Transform WordPress career post to Career type
 */
function transformCareer(post: WPCareer): Career {
  const acf = post.acf || {};

  return {
    id: post.id,
    title: post.title.rendered,
    slug: post.slug,
    description: stripHtml(post.excerpt.rendered),
    content: post.content.rendered,
    department: acf.department || "General",
    location: acf.job_location || "Bangalore",
    type: acf.job_type || "Full-time",
    experience: acf.experience || "Not specified",
    applyEmail: acf.apply_email || "careers@astiinfotech.com",
    salaryRange: acf.salary_range,
    requirements: acf.requirements,
    responsibilities: acf.responsibilities,
    datePosted: post.date,
  };
}

// ============ Blog API Functions ============

/**
 * Fetch blog posts with pagination from WordPress
 */
export async function getBlogPostsPaginated(
  page: number = 1,
  perPage: number = 12
): Promise<PaginatedBlogResponse> {
  try {
    const response = await fetch(
      `${WP_API_URL}/posts?_embed&page=${page}&per_page=${perPage}&status=publish`,
      {
        next: { revalidate: REVALIDATE_TIME },
      }
    );

    if (!response.ok) {
      console.error("Failed to fetch posts:", response.status);
      return { posts: [], totalPosts: 0, totalPages: 0, currentPage: page };
    }

    const totalPosts = parseInt(response.headers.get("X-WP-Total") || "0", 10);
    const totalPages = parseInt(response.headers.get("X-WP-TotalPages") || "0", 10);

    const posts: WPPost[] = await response.json();
    return {
      posts: posts.map(transformPost),
      totalPosts,
      totalPages,
      currentPage: page,
    };
  } catch (error) {
    console.error("Error fetching blog posts:", error);
    return { posts: [], totalPosts: 0, totalPages: 0, currentPage: page };
  }
}

/**
 * Fetch all blog posts from WordPress (legacy - returns all posts up to limit)
 */
export async function getAllBlogPosts(
  page: number = 1,
  perPage: number = 100
): Promise<Blog[]> {
  try {
    const response = await fetch(
      `${WP_API_URL}/posts?_embed&page=${page}&per_page=${perPage}&status=publish`,
      {
        next: { revalidate: REVALIDATE_TIME },
      }
    );

    if (!response.ok) {
      console.error("Failed to fetch posts:", response.status);
      return [];
    }

    const posts: WPPost[] = await response.json();
    return posts.map(transformPost);
  } catch (error) {
    console.error("Error fetching blog posts:", error);
    return [];
  }
}

/**
 * Fetch a single blog post by slug
 */
export async function getBlogPostBySlug(slug: string): Promise<Blog | null> {
  try {
    const response = await fetch(
      `${WP_API_URL}/posts?_embed&slug=${slug}&status=publish`,
      {
        next: { revalidate: REVALIDATE_TIME },
      }
    );

    if (!response.ok) {
      console.error("Failed to fetch post:", response.status);
      return null;
    }

    const posts: WPPost[] = await response.json();

    if (posts.length === 0) {
      return null;
    }

    return transformPost(posts[0]);
  } catch (error) {
    console.error("Error fetching blog post:", error);
    return null;
  }
}

/**
 * Get all blog post slugs (for static generation)
 * Fetches all pages to handle more than 100 posts
 * Uses smaller batch size to avoid timeout
 */
export async function getAllBlogSlugs(): Promise<string[]> {
  try {
    const allSlugs: string[] = [];
    let page = 1;
    let hasMore = true;

    while (hasMore) {
      const response = await fetch(
        `${WP_API_URL}/posts?per_page=50&page=${page}&status=publish&_fields=slug`,
        {
          next: { revalidate: REVALIDATE_TIME },
        }
      );

      if (!response.ok) {
        break;
      }

      const totalPages = parseInt(response.headers.get("X-WP-TotalPages") || "1", 10);
      const posts: { slug: string }[] = await response.json();
      
      allSlugs.push(...posts.map((post) => post.slug));
      
      hasMore = page < totalPages;
      page++;
    }

    return allSlugs;
  } catch (error) {
    console.error("Error fetching blog slugs:", error);
    return [];
  }
}

/**
 * Fetch blog posts by category
 */
export async function getBlogPostsByCategory(
  categorySlug: string
): Promise<Blog[]> {
  try {
    // First get the category ID
    const catResponse = await fetch(
      `${WP_API_URL}/categories?slug=${categorySlug}`,
      {
        next: { revalidate: REVALIDATE_TIME },
      }
    );

    if (!catResponse.ok) {
      return [];
    }

    const categories = await catResponse.json();
    if (categories.length === 0) {
      return [];
    }

    const categoryId = categories[0].id;

    // Then fetch posts in that category
    const response = await fetch(
      `${WP_API_URL}/posts?_embed&categories=${categoryId}&status=publish`,
      {
        next: { revalidate: REVALIDATE_TIME },
      }
    );

    if (!response.ok) {
      return [];
    }

    const posts: WPPost[] = await response.json();
    return posts.map(transformPost);
  } catch (error) {
    console.error("Error fetching posts by category:", error);
    return [];
  }
}

/**
 * Fetch all categories
 */
export async function getAllCategories(): Promise<
  { id: number; name: string; slug: string; count: number }[]
> {
  try {
    const response = await fetch(
      `${WP_API_URL}/categories?per_page=100&hide_empty=true`,
      {
        next: { revalidate: REVALIDATE_TIME },
      }
    );

    if (!response.ok) {
      return [];
    }

    const categories = await response.json();
    return categories.map((cat: any) => ({
      id: cat.id,
      name: cat.name,
      slug: cat.slug,
      count: cat.count,
    }));
  } catch (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
}

// ============ Careers API Functions ============

/**
 * Fetch all career posts from WordPress
 */
export async function getAllCareers(): Promise<Career[]> {
  try {
    const response = await fetch(
      `${WP_API_URL}/careers?_embed&per_page=100&status=publish`,
      {
        next: { revalidate: REVALIDATE_TIME },
      }
    );

    if (!response.ok) {
      // If careers endpoint doesn't exist, try posts with career category
      console.log("Careers endpoint not found, trying posts with category...");
      return getCareerFromPosts();
    }

    const careers: WPCareer[] = await response.json();
    return careers.map(transformCareer);
  } catch (error) {
    console.error("Error fetching careers:", error);
    // Fallback to posts with career category
    return getCareerFromPosts();
  }
}

/**
 * Fallback: Get careers from posts with "careers" or "jobs" category
 */
async function getCareerFromPosts(): Promise<Career[]> {
  try {
    // Try to get careers category
    const catResponse = await fetch(
      `${WP_API_URL}/categories?slug=careers,jobs`,
      {
        next: { revalidate: REVALIDATE_TIME },
      }
    );

    if (!catResponse.ok) {
      return [];
    }

    const categories = await catResponse.json();
    if (categories.length === 0) {
      return [];
    }

    const categoryIds = categories.map((c: any) => c.id).join(",");

    const response = await fetch(
      `${WP_API_URL}/posts?_embed&categories=${categoryIds}&status=publish`,
      {
        next: { revalidate: REVALIDATE_TIME },
      }
    );

    if (!response.ok) {
      return [];
    }

    const posts: WPPost[] = await response.json();

    // Transform posts to careers format
    return posts.map((post) => ({
      id: post.id,
      title: post.title.rendered,
      slug: post.slug,
      description: stripHtml(post.excerpt.rendered),
      content: post.content.rendered,
      department: post.acf?.department || "General",
      location: post.acf?.job_location || "Bangalore",
      type: post.acf?.job_type || "Full-time",
      experience: post.acf?.experience || "Not specified",
      applyEmail: post.acf?.apply_email || "careers@astiinfotech.com",
      salaryRange: post.acf?.salary_range,
      requirements: post.acf?.requirements,
      responsibilities: post.acf?.responsibilities,
      datePosted: post.date,
    }));
  } catch (error) {
    console.error("Error fetching career posts:", error);
    return [];
  }
}

/**
 * Fetch a single career by slug
 */
export async function getCareerBySlug(slug: string): Promise<Career | null> {
  try {
    const response = await fetch(
      `${WP_API_URL}/careers?_embed&slug=${slug}&status=publish`,
      {
        next: { revalidate: REVALIDATE_TIME },
      }
    );

    if (!response.ok) {
      // Fallback to posts
      return getCareerFromPostBySlug(slug);
    }

    const careers: WPCareer[] = await response.json();

    if (careers.length === 0) {
      return getCareerFromPostBySlug(slug);
    }

    return transformCareer(careers[0]);
  } catch (error) {
    console.error("Error fetching career:", error);
    return getCareerFromPostBySlug(slug);
  }
}

/**
 * Fallback: Get single career from posts
 */
async function getCareerFromPostBySlug(slug: string): Promise<Career | null> {
  try {
    const response = await fetch(
      `${WP_API_URL}/posts?_embed&slug=${slug}&status=publish`,
      {
        next: { revalidate: REVALIDATE_TIME },
      }
    );

    if (!response.ok) {
      return null;
    }

    const posts: WPPost[] = await response.json();

    if (posts.length === 0) {
      return null;
    }

    const post = posts[0];
    return {
      id: post.id,
      title: post.title.rendered,
      slug: post.slug,
      description: stripHtml(post.excerpt.rendered),
      content: post.content.rendered,
      department: post.acf?.department || "General",
      location: post.acf?.job_location || "Bangalore",
      type: post.acf?.job_type || "Full-time",
      experience: post.acf?.experience || "Not specified",
      applyEmail: post.acf?.apply_email || "careers@astiinfotech.com",
      salaryRange: post.acf?.salary_range,
      requirements: post.acf?.requirements,
      responsibilities: post.acf?.responsibilities,
      datePosted: post.date,
    };
  } catch (error) {
    console.error("Error fetching career post:", error);
    return null;
  }
}

/**
 * Get all career slugs (for static generation)
 */
export async function getAllCareerSlugs(): Promise<string[]> {
  try {
    const response = await fetch(
      `${WP_API_URL}/careers?per_page=100&status=publish&_fields=slug`,
      {
        next: { revalidate: REVALIDATE_TIME },
      }
    );

    if (!response.ok) {
      // Fallback to posts
      const careers = await getCareerFromPosts();
      return careers.map((c) => c.slug);
    }

    const careers: { slug: string }[] = await response.json();
    return careers.map((career) => career.slug);
  } catch (error) {
    console.error("Error fetching career slugs:", error);
    return [];
  }
}

/**
 * Get unique departments from careers
 */
export async function getAllDepartments(): Promise<string[]> {
  const careers = await getAllCareers();
  const departments = new Set<string>();
  departments.add("All");
  careers.forEach((career) => {
    if (career.department) {
      departments.add(career.department);
    }
  });
  return Array.from(departments);
}
