// SEO Library barrel export
// Config
export { siteConfig, defaultMetadata, generatePageMetadata } from "./config";

// Schema generators
export {
  generateOrganizationSchema,
  generateWebSiteSchema,
  generateLocalBusinessSchema,
  generateBreadcrumbSchema,
  generateServiceSchema,
  generateProductSchema,
  generateArticleSchema,
  generateWebPageSchema,
  generateJobPostingSchema,
  generateContactPageSchema,
  generateFAQSchema,
  generateAboutPageSchema,
} from "./schema";

// Metadata utilities
export {
  createPageMetadata,
  createSolutionMetadata,
  createIndustryMetadata,
  createArticleMetadata,
  createLegalMetadata,
} from "./metadata";

export type { PageMetadataOptions } from "./metadata";

// Internal linking utilities
export {
  solutionLinks,
  industryLinks,
  getRelatedLinks,
  crossLinkKeywords,
  generateBreadcrumbs,
} from "./internal-links";

export type { RelatedLink, PageLinks, BreadcrumbItem } from "./internal-links";
