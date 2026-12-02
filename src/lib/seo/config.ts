// Site-wide SEO Configuration
export const siteConfig = {
  name: "Asti Infotech",
  description: "Asti Infotech is an AI-powered digital product engineering and consulting company. We design, build, and scale innovative solutions for businesses across Healthcare, BFSI, Logistics, E-Commerce, Education, and Manufacturing industries.",
  url: "https://astiinfotech.com",
  ogImage: "https://astiinfotech.com/images/og-image.jpg",
  links: {
    twitter: "https://twitter.com/astiinfotech",
    linkedin: "https://www.linkedin.com/company/astiinfotech",
    facebook: "https://www.facebook.com/astiinfotech",
  },
  creator: "Asti Infotech",
  keywords: [
    "AI solutions",
    "digital product engineering",
    "software development",
    "fleet management",
    "vehicle tracking",
    "school security",
    "video KYC",
    "field force monitoring",
    "employee transport",
    "enterprise software",
    "mobile app development",
    "web development",
    "healthcare IT",
    "fintech solutions",
    "logistics software",
    "e-commerce solutions",
    "edtech solutions",
    "manufacturing software",
  ],
  authors: [
    {
      name: "Asti Infotech",
      url: "https://astiinfotech.com",
    },
  ],
  contact: {
    email: "info@astiinfotech.com",
    phone: "+91-8043058884",
    address: {
      street: "123 Tech Park",
      city: "Bangalore",
      state: "Karnataka",
      postalCode: "560001",
      country: "India",
    },
  },
  social: {
    twitter: "@astiinfotech",
  },
};

// Default metadata for pages
export const defaultMetadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | AI-Powered Digital Product Engineering`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: siteConfig.authors,
  creator: siteConfig.creator,
  publisher: siteConfig.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
    creator: siteConfig.social.twitter,
    site: siteConfig.social.twitter,
  },
  robots: {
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
  verification: {
    google: "your-google-verification-code",
    // yandex: "your-yandex-verification-code",
    // bing: "your-bing-verification-code",
  },
  alternates: {
    canonical: siteConfig.url,
  },
};

// Helper to generate page metadata
export function generatePageMetadata({
  title,
  description,
  keywords = [],
  image,
  url,
  noIndex = false,
}: {
  title: string;
  description: string;
  keywords?: string[];
  image?: string;
  url?: string;
  noIndex?: boolean;
}) {
  const pageUrl = url ? `${siteConfig.url}${url}` : siteConfig.url;
  const pageImage = image || siteConfig.ogImage;

  return {
    title,
    description,
    keywords: [...siteConfig.keywords, ...keywords],
    openGraph: {
      title,
      description,
      url: pageUrl,
      siteName: siteConfig.name,
      images: [
        {
          url: pageImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [pageImage],
      creator: siteConfig.social.twitter,
    },
    alternates: {
      canonical: pageUrl,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}
