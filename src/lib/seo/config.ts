// Site-wide SEO Configuration
export const siteConfig = {
  name: "Asti Infotech",
  description: "Asti Infotech is an AI-powered digital product engineering and consulting company. We design, build, and scale innovative solutions for businesses across Healthcare, BFSI, Logistics, E-Commerce, Education, and Manufacturing industries.",
  url: "https://www.astiinfotech.com",
  ogImage: "https://www.astiinfotech.com/images/og-image.jpg",
  links: {
    twitter: "https://twitter.com/astiinfotech",
    linkedin: "https://www.linkedin.com/company/asti-infotech-pvt-ltd",
    facebook: "https://www.facebook.com/astiinfotech1/",
    youtube: "https://youtube.com/@astiinfotech",
    instagram: "https://instagram.com/astiinfotech",
  },
  creator: "Asti Infotech",
  keywords: [
    "AI solutions",
    "digital product engineering",
    "software development",
    "fleet management",
    "vehicle tracking",
    "school bus tracking",
    "field force management",
    "employee transport management",
    "enterprise software",
    "mobile app development",
    "web development",
    "healthcare IT",
    "fintech solutions",
    "logistics software",
    "BFSI technology solutions",
    "edtech solutions",
    "pharma field force",
    "workspace management",
  ],
  authors: [
    {
      name: "Asti Infotech",
      url: "https://www.astiinfotech.com",
    },
  ],
  contact: {
    email: "info@astiinfotech.com",
    phone: "+91-8043058884",
    address: {
      street: "Ground Floor, Sri Varu Plaza, Hustle Hub 1905, 1779, 19th Main Rd, 1st Sector, HSR Layout",
      city: "Bengaluru",
      state: "Karnataka",
      postalCode: "560102",
      country: "India",
    },
  },
  social: {
    twitter: "@astiinfotech",
  },
  // Geo coordinates for LocalBusiness schema
  geo: {
    latitude: 12.9121,
    longitude: 77.6446,
  },
  // Founding information
  foundingDate: "2015",
  foundingLocation: "Bengaluru, India",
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
  // Add your verification codes here after setting up Search Console
  verification: {
    // google: "your-google-site-verification-code",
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
