import { HeaderItem } from "../../../../types/menu";

export const headerData: HeaderItem[] = [
  {
    label: "Asti AI",
    href: "/asti-ai",
    highlight: true,
  },
  {
    label: "Solutions",
    href: "/solutions",
    megaMenu: {
      groups: [
        {
          title: "Tracking & Monitoring",
          items: [
            { 
              label: "IMPRINT", 
              href: "/solutions/imprint",
              description: "Field Force Monitoring & Tracking",
              icon: "solar:map-point-wave-bold"
            },
            { 
              label: "VTMS", 
              href: "/solutions/vtms",
              description: "Vehicle Tracking & Fleet Management",
              icon: "solar:delivery-bold"
            },
            { 
              label: "TRAKOM", 
              href: "/solutions/trakom",
              description: "School Bus Security & Tracking",
              icon: "solar:bus-bold"
            },
          ],
        },
        {
          title: "Communication",
          items: [
            { 
              label: "DialTM", 
              href: "/solutions/dialtm",
              description: "Video Conferencing Solution",
              icon: "solar:videocamera-record-bold"
            },
            { 
              label: "Video KYC", 
              href: "/solutions/video-kyc",
              description: "Digital Identity Verification",
              icon: "solar:shield-user-bold"
            },
            { 
              label: "mShop", 
              href: "/solutions/mshop",
              description: "Live Video Shopping Platform",
              icon: "solar:bag-5-bold"
            },
          ],
        },
        {
          title: "Enterprise",
          items: [
            { 
              label: "AFM", 
              href: "/solutions/afm",
              description: "Employee Transport Management",
              icon: "solar:users-group-rounded-bold"
            },
            { 
              label: "Workspace", 
              href: "/solutions/workspace",
              description: "Office & Workspace Management",
              icon: "solar:buildings-bold"
            },
            { 
              label: "AI Assist", 
              href: "/solutions/ai-assist",
              description: "AI-Powered Customer Support",
              icon: "solar:cpu-bolt-bold"
            },
          ],
        },
      ],
      featured: {
        title: "Explore All Solutions",
        description: "Discover our complete suite of enterprise solutions designed to transform your business operations.",
        href: "/solutions",
      },
    },
  },
  {
    label: "Industries",
    href: "/industries",
    megaMenu: {
      groups: [
        {
          title: "Industries We Serve",
          items: [
            { 
              label: "Healthcare", 
              href: "/industries/healthcare",
              description: "Digital solutions for healthcare providers",
              icon: "solar:health-bold"
            },
            { 
              label: "Education", 
              href: "/industries/education",
              description: "EdTech solutions for modern learning",
              icon: "solar:graduation-cap-bold"
            },
            { 
              label: "Banking & Finance", 
              href: "/industries/banking-finance",
              description: "Secure fintech applications",
              icon: "solar:wallet-money-bold"
            },
            { 
              label: "E-Commerce", 
              href: "/industries/ecommerce",
              description: "Scalable retail platforms",
              icon: "solar:cart-large-2-bold"
            },
            { 
              label: "Logistics & Transport", 
              href: "/industries/logistics",
              description: "Supply chain optimization",
              icon: "solar:box-bold"
            },
            { 
              label: "Manufacturing", 
              href: "/industries/manufacturing",
              description: "Industry 4.0 solutions",
              icon: "solar:factory-bold"
            },
          ],
        },
      ],
      featured: {
        title: "Industry Expertise",
        description: "We bring deep domain knowledge and proven solutions tailored for your industry's unique challenges.",
        href: "/industries",
      },
    },
  },
  {
    label: "Resources",
    href: "/resources",
    megaMenu: {
      groups: [
        {
          title: "Learn",
          items: [
            { 
              label: "Blog", 
              href: "/blogs",
              description: "Insights, trends & best practices",
              icon: "solar:document-text-bold"
            },
            { 
              label: "Case Studies", 
              href: "/resources/case-studies",
              description: "Real-world success stories",
              icon: "solar:case-round-bold"
            },
          ],
        },
        {
          title: "Support",
          items: [
            { 
              label: "Documentation", 
              href: "/documentation",
              description: "Technical guides & API docs",
              icon: "solar:book-bookmark-bold"
            },
            { 
              label: "FAQs", 
              href: "/resources/faqs",
              description: "Common questions answered",
              icon: "solar:question-circle-bold"
            },
          ],
        },
      ],
      featured: {
        title: "Get Started",
        description: "Access guides, documentation, and resources to help you make the most of our solutions.",
        href: "/resources",
      },
    },
  },
  { label: "Contact", href: "/contact" },
];
