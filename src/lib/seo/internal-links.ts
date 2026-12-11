/**
 * Internal Linking Configuration for SEO Optimization
 * Maps pages to related content for better link equity distribution
 */

export interface RelatedLink {
  title: string;
  href: string;
  description?: string;
  category?: 'solution' | 'industry' | 'resource' | 'blog';
}

export interface PageLinks {
  primary: RelatedLink[];    // Most important related pages
  secondary: RelatedLink[];  // Supporting content
  cta?: RelatedLink;         // Primary call-to-action
}

// Solution pages and their related content
export const solutionLinks: Record<string, PageLinks> = {
  afm: {
    primary: [
      { title: "Corporate Transport Solutions", href: "/industries/corporate-transport", description: "Enterprise employee transport management", category: "industry" },
      { title: "IMPRINT - Field Force Tracking", href: "/solutions/imprint", description: "Track and manage field teams effectively", category: "solution" },
      { title: "Workspace Management", href: "/solutions/workspace", description: "Smart office and desk booking", category: "solution" },
    ],
    secondary: [
      { title: "Healthcare & Pharma", href: "/industries/healthcare", category: "industry" },
      { title: "Banking & Finance", href: "/industries/banking-finance", category: "industry" },
      { title: "Case Studies", href: "/resources/case-studies", category: "resource" },
    ],
    cta: { title: "Schedule a Demo", href: "/contact", description: "See AFM in action" },
  },
  imprint: {
    primary: [
      { title: "Healthcare & Pharma", href: "/industries/healthcare", description: "Field force management for pharma MRs", category: "industry" },
      { title: "AFM - Fleet Management", href: "/solutions/afm", description: "Complete employee transport solution", category: "solution" },
      { title: "VTMS - Vehicle Tracking", href: "/solutions/vtms", description: "GPS-based vehicle tracking", category: "solution" },
    ],
    secondary: [
      { title: "Logistics Solutions", href: "/industries/logistics", category: "industry" },
      { title: "Manufacturing", href: "/industries/manufacturing", category: "industry" },
      { title: "FAQs", href: "/resources/faqs", category: "resource" },
    ],
    cta: { title: "Request Demo", href: "/contact", description: "Experience IMPRINT capabilities" },
  },
  vtms: {
    primary: [
      { title: "Logistics & Distribution", href: "/industries/logistics", description: "Fleet tracking for logistics companies", category: "industry" },
      { title: "AFM - Employee Transport", href: "/solutions/afm", description: "Complete transport management", category: "solution" },
      { title: "TRAKOM - School Bus Tracking", href: "/solutions/trakom", description: "GPS tracking for school buses", category: "solution" },
    ],
    secondary: [
      { title: "Corporate Transport", href: "/industries/corporate-transport", category: "industry" },
      { title: "E-Commerce Delivery", href: "/industries/ecommerce", category: "industry" },
      { title: "Case Studies", href: "/resources/case-studies", category: "resource" },
    ],
    cta: { title: "Get Started", href: "/contact", description: "Track your fleet today" },
  },
  trakom: {
    primary: [
      { title: "Education Solutions", href: "/industries/education", description: "School transport management", category: "industry" },
      { title: "AFM - Fleet Management", href: "/solutions/afm", description: "Enterprise transport solution", category: "solution" },
      { title: "VTMS - Vehicle Tracking", href: "/solutions/vtms", description: "Advanced GPS tracking", category: "solution" },
    ],
    secondary: [
      { title: "Corporate Transport", href: "/industries/corporate-transport", category: "industry" },
      { title: "Testimonials", href: "/testimonials", category: "resource" },
      { title: "FAQs", href: "/resources/faqs", category: "resource" },
    ],
    cta: { title: "Schedule Demo", href: "/contact", description: "See TRAKOM in action" },
  },
  workspace: {
    primary: [
      { title: "AFM - Employee Transport", href: "/solutions/afm", description: "Complete commute solution", category: "solution" },
      { title: "Corporate Solutions", href: "/industries/corporate-transport", description: "Enterprise workplace management", category: "industry" },
      { title: "DialTM - Video Conferencing", href: "/solutions/dialtm", description: "Secure meetings for hybrid work", category: "solution" },
    ],
    secondary: [
      { title: "Banking & Finance", href: "/industries/banking-finance", category: "industry" },
      { title: "Manufacturing", href: "/industries/manufacturing", category: "industry" },
      { title: "Case Studies", href: "/resources/case-studies", category: "resource" },
    ],
    cta: { title: "Contact Us", href: "/contact", description: "Modernize your workspace" },
  },
  dialtm: {
    primary: [
      { title: "Workspace Management", href: "/solutions/workspace", description: "Hybrid workplace solution", category: "solution" },
      { title: "Video KYC", href: "/solutions/video-kyc", description: "Secure video verification", category: "solution" },
      { title: "Banking & Finance", href: "/industries/banking-finance", description: "Secure meetings for BFSI", category: "industry" },
    ],
    secondary: [
      { title: "Healthcare & Pharma", href: "/industries/healthcare", category: "industry" },
      { title: "Corporate Transport", href: "/industries/corporate-transport", category: "industry" },
      { title: "FAQs", href: "/resources/faqs", category: "resource" },
    ],
    cta: { title: "Try DialTM", href: "/contact", description: "Start secure meetings" },
  },
  "video-kyc": {
    primary: [
      { title: "Banking & Finance", href: "/industries/banking-finance", description: "Digital onboarding for banks", category: "industry" },
      { title: "DialTM - Video Conferencing", href: "/solutions/dialtm", description: "Secure video platform", category: "solution" },
      { title: "E-Commerce", href: "/industries/ecommerce", description: "Customer verification", category: "industry" },
    ],
    secondary: [
      { title: "Healthcare & Pharma", href: "/industries/healthcare", category: "industry" },
      { title: "Case Studies", href: "/resources/case-studies", category: "resource" },
      { title: "Testimonials", href: "/testimonials", category: "resource" },
    ],
    cta: { title: "Request Demo", href: "/contact", description: "See Video KYC in action" },
  },
  vms: {
    primary: [
      { title: "Corporate Solutions", href: "/industries/corporate-transport", description: "Enterprise visitor management", category: "industry" },
      { title: "Workspace Management", href: "/solutions/workspace", description: "Complete workplace solution", category: "solution" },
      { title: "Banking & Finance", href: "/industries/banking-finance", description: "Secure visitor tracking", category: "industry" },
    ],
    secondary: [
      { title: "Manufacturing", href: "/industries/manufacturing", category: "industry" },
      { title: "Education", href: "/industries/education", category: "industry" },
      { title: "FAQs", href: "/resources/faqs", category: "resource" },
    ],
    cta: { title: "Get Started", href: "/contact", description: "Modernize visitor management" },
  },
};

// Industry pages and their related content
export const industryLinks: Record<string, PageLinks> = {
  healthcare: {
    primary: [
      { title: "IMPRINT - Field Force Tracking", href: "/solutions/imprint", description: "MR tracking and territory management", category: "solution" },
      { title: "AFM - Fleet Management", href: "/solutions/afm", description: "Medical rep transport solution", category: "solution" },
      { title: "Video KYC", href: "/solutions/video-kyc", description: "Patient verification", category: "solution" },
    ],
    secondary: [
      { title: "Banking & Finance", href: "/industries/banking-finance", category: "industry" },
      { title: "Logistics", href: "/industries/logistics", category: "industry" },
      { title: "Case Studies", href: "/resources/case-studies", category: "resource" },
    ],
    cta: { title: "Contact Us", href: "/contact", description: "Transform healthcare operations" },
  },
  "banking-finance": {
    primary: [
      { title: "Video KYC", href: "/solutions/video-kyc", description: "Digital customer onboarding", category: "solution" },
      { title: "IMPRINT - Field Force", href: "/solutions/imprint", description: "Sales team tracking", category: "solution" },
      { title: "DialTM - Secure Meetings", href: "/solutions/dialtm", description: "Encrypted video conferencing", category: "solution" },
    ],
    secondary: [
      { title: "Healthcare & Pharma", href: "/industries/healthcare", category: "industry" },
      { title: "E-Commerce", href: "/industries/ecommerce", category: "industry" },
      { title: "Testimonials", href: "/testimonials", category: "resource" },
    ],
    cta: { title: "Schedule Demo", href: "/contact", description: "See our BFSI solutions" },
  },
  logistics: {
    primary: [
      { title: "VTMS - Vehicle Tracking", href: "/solutions/vtms", description: "Real-time fleet tracking", category: "solution" },
      { title: "AFM - Fleet Management", href: "/solutions/afm", description: "Complete transport solution", category: "solution" },
      { title: "IMPRINT - Field Force", href: "/solutions/imprint", description: "Delivery team tracking", category: "solution" },
    ],
    secondary: [
      { title: "E-Commerce", href: "/industries/ecommerce", category: "industry" },
      { title: "Manufacturing", href: "/industries/manufacturing", category: "industry" },
      { title: "Case Studies", href: "/resources/case-studies", category: "resource" },
    ],
    cta: { title: "Get Started", href: "/contact", description: "Optimize your logistics" },
  },
  education: {
    primary: [
      { title: "TRAKOM - School Bus Tracking", href: "/solutions/trakom", description: "Student transport safety", category: "solution" },
      { title: "VMS - Visitor Management", href: "/solutions/vms", description: "Campus security", category: "solution" },
      { title: "Workspace Management", href: "/solutions/workspace", description: "Classroom and resource booking", category: "solution" },
    ],
    secondary: [
      { title: "Corporate Transport", href: "/industries/corporate-transport", category: "industry" },
      { title: "Testimonials", href: "/testimonials", category: "resource" },
      { title: "FAQs", href: "/resources/faqs", category: "resource" },
    ],
    cta: { title: "Contact Us", href: "/contact", description: "Secure your campus" },
  },
  "corporate-transport": {
    primary: [
      { title: "AFM - Fleet Management", href: "/solutions/afm", description: "Enterprise employee transport", category: "solution" },
      { title: "Workspace Management", href: "/solutions/workspace", description: "Hybrid workplace solution", category: "solution" },
      { title: "IMPRINT - Field Force", href: "/solutions/imprint", description: "Sales team management", category: "solution" },
    ],
    secondary: [
      { title: "Banking & Finance", href: "/industries/banking-finance", category: "industry" },
      { title: "Healthcare & Pharma", href: "/industries/healthcare", category: "industry" },
      { title: "Case Studies", href: "/resources/case-studies", category: "resource" },
    ],
    cta: { title: "Schedule Demo", href: "/contact", description: "Transform employee commute" },
  },
  ecommerce: {
    primary: [
      { title: "VTMS - Vehicle Tracking", href: "/solutions/vtms", description: "Delivery fleet tracking", category: "solution" },
      { title: "IMPRINT - Field Force", href: "/solutions/imprint", description: "Delivery agent tracking", category: "solution" },
      { title: "Video KYC", href: "/solutions/video-kyc", description: "Customer verification", category: "solution" },
    ],
    secondary: [
      { title: "Logistics", href: "/industries/logistics", category: "industry" },
      { title: "Banking & Finance", href: "/industries/banking-finance", category: "industry" },
      { title: "Testimonials", href: "/testimonials", category: "resource" },
    ],
    cta: { title: "Get Started", href: "/contact", description: "Scale your delivery operations" },
  },
  manufacturing: {
    primary: [
      { title: "IMPRINT - Field Force", href: "/solutions/imprint", description: "Sales team tracking", category: "solution" },
      { title: "AFM - Fleet Management", href: "/solutions/afm", description: "Employee transport", category: "solution" },
      { title: "VMS - Visitor Management", href: "/solutions/vms", description: "Factory visitor tracking", category: "solution" },
    ],
    secondary: [
      { title: "Logistics", href: "/industries/logistics", category: "industry" },
      { title: "Corporate Transport", href: "/industries/corporate-transport", category: "industry" },
      { title: "Case Studies", href: "/resources/case-studies", category: "resource" },
    ],
    cta: { title: "Contact Us", href: "/contact", description: "Modernize manufacturing operations" },
  },
};

// Get related links for a page
export function getRelatedLinks(pageType: 'solution' | 'industry', slug: string): PageLinks | null {
  if (pageType === 'solution') {
    return solutionLinks[slug] || null;
  }
  if (pageType === 'industry') {
    return industryLinks[slug] || null;
  }
  return null;
}

// Cross-linking suggestions for content
export const crossLinkKeywords: Record<string, string> = {
  // Solution keywords
  "employee transport": "/solutions/afm",
  "fleet management": "/solutions/afm",
  "field force": "/solutions/imprint",
  "field team": "/solutions/imprint",
  "vehicle tracking": "/solutions/vtms",
  "gps tracking": "/solutions/vtms",
  "school bus": "/solutions/trakom",
  "student transport": "/solutions/trakom",
  "workspace": "/solutions/workspace",
  "desk booking": "/solutions/workspace",
  "video conferencing": "/solutions/dialtm",
  "video kyc": "/solutions/video-kyc",
  "ekyc": "/solutions/video-kyc",
  "visitor management": "/solutions/vms",
  
  // Industry keywords
  "pharma": "/industries/healthcare",
  "healthcare": "/industries/healthcare",
  "banking": "/industries/banking-finance",
  "nbfc": "/industries/banking-finance",
  "logistics": "/industries/logistics",
  "education": "/industries/education",
  "ecommerce": "/industries/ecommerce",
  "manufacturing": "/industries/manufacturing",
  "corporate": "/industries/corporate-transport",
};

// Breadcrumb helper
export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function generateBreadcrumbs(path: string): BreadcrumbItem[] {
  const breadcrumbs: BreadcrumbItem[] = [{ name: "Home", url: "/" }];
  
  const segments = path.split('/').filter(Boolean);
  let currentPath = '';
  
  const segmentNames: Record<string, string> = {
    solutions: "Solutions",
    industries: "Industries",
    resources: "Resources",
    about: "About",
    blogs: "Blog",
    careers: "Careers",
    contact: "Contact",
    testimonials: "Testimonials",
    // Solutions
    afm: "AFM",
    imprint: "IMPRINT",
    vtms: "VTMS",
    trakom: "TRAKOM",
    workspace: "Workspace",
    dialtm: "DialTM",
    "video-kyc": "Video KYC",
    vms: "VMS",
    mshop: "mShop",
    "ai-assist": "AI Assist",
    // Industries
    healthcare: "Healthcare & Pharma",
    "banking-finance": "Banking & Finance",
    logistics: "Logistics",
    education: "Education",
    "corporate-transport": "Corporate Transport",
    ecommerce: "E-Commerce",
    manufacturing: "Manufacturing",
    // Resources
    "case-studies": "Case Studies",
    faqs: "FAQs",
    // About
    culture: "Our Culture",
    team: "Our Team",
  };
  
  segments.forEach((segment, index) => {
    currentPath += `/${segment}`;
    const name = segmentNames[segment] || segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' ');
    
    // Don't add intermediate segments like "about" if they don't have their own page
    if (index === segments.length - 1 || ['solutions', 'industries', 'resources', 'about'].includes(segment)) {
      breadcrumbs.push({ name, url: currentPath });
    }
  });
  
  return breadcrumbs;
}
