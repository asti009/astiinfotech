import { siteConfig } from "@/lib/seo/config";

interface CanonicalUrlProps {
  path?: string;
}

/**
 * Renders a canonical link tag
 * Use in page head when you need to override the default canonical
 */
export default function CanonicalUrl({ path = "" }: CanonicalUrlProps) {
  const canonicalUrl = path ? `${siteConfig.url}${path}` : siteConfig.url;

  return <link rel="canonical" href={canonicalUrl} />;
}
