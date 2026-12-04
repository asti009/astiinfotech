// WordPress REST API Types

// WordPress Post from REST API
export interface WPPost {
  id: number;
  date: string;
  date_gmt: string;
  modified: string;
  modified_gmt: string;
  slug: string;
  status: string;
  type: string;
  link: string;
  title: {
    rendered: string;
  };
  content: {
    rendered: string;
    protected: boolean;
  };
  excerpt: {
    rendered: string;
    protected: boolean;
  };
  author: number;
  featured_media: number;
  categories: number[];
  tags: number[];
  acf?: Record<string, any>; // Advanced Custom Fields data
  _embedded?: {
    author?: WPAuthor[];
    "wp:featuredmedia"?: WPMedia[];
    "wp:term"?: WPTerm[][];
  };
}

// WordPress Career (Custom Post Type)
export interface WPCareer {
  id: number;
  date: string;
  date_gmt: string;
  modified: string;
  slug: string;
  status: string;
  type: string;
  link: string;
  title: {
    rendered: string;
  };
  content: {
    rendered: string;
    protected: boolean;
  };
  excerpt: {
    rendered: string;
    protected: boolean;
  };
  featured_media: number;
  acf?: {
    job_location?: string;
    job_type?: string;
    experience?: string;
    department?: string;
    apply_email?: string;
    salary_range?: string;
    requirements?: string;
    responsibilities?: string;
  };
  _embedded?: {
    "wp:featuredmedia"?: WPMedia[];
  };
}

// WordPress Author
export interface WPAuthor {
  id: number;
  name: string;
  url: string;
  description: string;
  link: string;
  slug: string;
  avatar_urls: {
    24: string;
    48: string;
    96: string;
  };
}

// WordPress Media (Featured Image)
export interface WPMedia {
  id: number;
  date: string;
  slug: string;
  type: string;
  link: string;
  title: {
    rendered: string;
  };
  alt_text: string;
  media_details: {
    width: number;
    height: number;
    file: string;
    sizes: {
      thumbnail?: WPImageSize;
      medium?: WPImageSize;
      medium_large?: WPImageSize;
      large?: WPImageSize;
      full?: WPImageSize;
    };
  };
  source_url: string;
}

export interface WPImageSize {
  file: string;
  width: number;
  height: number;
  mime_type: string;
  source_url: string;
}

// WordPress Category/Tag
export interface WPTerm {
  id: number;
  link: string;
  name: string;
  slug: string;
  taxonomy: string;
}

// Transformed types for use in the application
export interface Blog {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  date: string;
  category: string;
  readTime: string;
  author: string;
  authorImage: string;
  tags: string[];
}

export interface Career {
  id: number;
  title: string;
  slug: string;
  description: string;
  content: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  applyEmail: string;
  salaryRange?: string;
  requirements?: string;
  responsibilities?: string;
  datePosted: string;
}
