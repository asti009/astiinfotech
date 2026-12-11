import "./globals.css";
import { Metadata, Viewport } from "next";
import Header from "@/app/components/Layout/Header";
import Footer from "@/app/components/Layout/Footer";
import ScrollToTop from "@/app/components/ScrollToTop";
import SessionProviderComp from "@/app/provider/nextauth/SessionProvider";
import { AuthDialogProvider } from "../context/AuthDialogContext";
import NextTopLoader from "nextjs-toploader";
import LenisProvider from "@/app/provider/LenisProvider";
import { Figtree } from "next/font/google";
import JsonLd from "@/app/components/SEO/JsonLd";
import { generateOrganizationSchema, generateWebSiteSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/config";

// Optimize font loading - only load weights actually used
const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-figtree",
  display: "swap",
  preload: true,
  fallback: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
});

// Global metadata configuration
export const metadata: Metadata = {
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
    title: `${siteConfig.name} | AI-Powered Digital Product Engineering`,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} - AI-Powered Digital Product Engineering`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | AI-Powered Digital Product Engineering`,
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
  // Add verification codes after setting up Search Console/Bing Webmaster
  // verification: {
  //   google: "your-google-verification-code",
  //   bing: "your-bing-verification-code",
  // },
  alternates: {
    canonical: siteConfig.url,
  },
  category: "technology",
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/icon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

// Viewport configuration for Core Web Vitals
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#950404" },
  ],
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Global schemas that appear on every page
  const globalSchemas = [
    generateOrganizationSchema(),
    generateWebSiteSchema(),
  ];

  return (
    <html lang="en" className={figtree.variable}>
      <head>
        {/* Preconnect to important domains for faster resource loading */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* DNS Prefetch for third-party domains */}
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://blog.astiinfotech.com" />
        
        {/* Preload critical assets for LCP improvement */}
        <link 
          rel="preload" 
          href="/images/logo/asti-logo.svg" 
          as="image" 
          type="image/svg+xml"
        />
        
        {/* Global JSON-LD Schema */}
        <JsonLd data={globalSchemas} />
      </head>
      <body className={`${figtree.className} antialiased`}>
        {/* Skip to main content link for accessibility */}
        <a 
          href="#main-content" 
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-white focus:rounded-md"
        >
          Skip to main content
        </a>
        
        <NextTopLoader 
          color="#950404" 
          showSpinner={false}
          height={3}
          shadow="0 0 10px #950404,0 0 5px #950404"
        />
        <LenisProvider>
          <AuthDialogProvider>
            <SessionProviderComp>
              <Header />
              <main id="main-content" role="main" tabIndex={-1}>
                {children}
              </main>
              <Footer />
              <ScrollToTop />
            </SessionProviderComp>
          </AuthDialogProvider>
        </LenisProvider>
      </body>
    </html>
  );
}
