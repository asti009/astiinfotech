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
      layout: "simple",
      groups: [],
      simpleItems: [
        {
          title: "IMPRINT",
          description: "Field Force Monitoring & Tracking",
          href: "/solutions/imprint",
        },
        {
          title: "AFM",
          description: "Employee Transport Management",
          href: "/solutions/afm",
        },
        // {
        //   title: "VTMS",
        //   description: "Vehicle Tracking & Fleet Management",
        //   href: "/solutions/vtms",
        // },
        {
          title: "TRAKOM",
          description: "School Bus Security & Tracking",
          href: "/solutions/trakom",
        },
        {
          title: "DialTM",
          description: "Video Conferencing Solution",
          href: "/solutions/dialtm",
        },
        {
          title: "Video KYC",
          description: "Digital Identity Verification",
          href: "/solutions/video-kyc",
        },
        // {
        //   title: "mShop",
        //   description: "Live Video Shopping Platform",
        //   href: "/solutions/mshop",
        // },
        
        // {
        //   title: "Workspace",
        //   description: "Office & Workspace Management",
        //   href: "/solutions/workspace",
        // },
        // {
        //   title: "AI Assist",
        //   description: "AI-Powered Customer Support",
        //   href: "/solutions/ai-assist",
        // },
        // {
        //   title: "All Solutions",
        //   description: "Explore our complete product suite",
        //   href: "/solutions",
        // },
      ],
    },
  },
  {
    label: "Industries",
    href: "/industries",
    megaMenu: {
      layout: "simple",
      groups: [],
      simpleItems: [
        {
          title: "Healthcare",
          description: "Digital solutions for healthcare providers",
          href: "/industries/healthcare",
        },
        {
          title: "Education",
          description: "EdTech solutions for modern learning",
          href: "/industries/education",
        },
        {
          title: "Banking & Finance",
          description: "Secure fintech applications",
          href: "/industries/banking-finance",
        },
        {
          title: "E-Commerce",
          description: "Scalable retail platforms",
          href: "/industries/ecommerce",
        },
        {
          title: "Logistics & Transport",
          description: "Supply chain optimization",
          href: "/industries/logistics",
        },
        {
          title: "Manufacturing",
          description: "Industry 4.0 solutions",
          href: "/industries/manufacturing",
        },
      ],
    },
  },
  {
    label: "Resources",
    href: "/resources",
    megaMenu: {
      layout: "simple",
      groups: [],
      simpleItems: [
        {
          title: "Blog",
          description: "Insights, trends & best practices",
          href: "/blogs",
        },
        {
          title: "Case Studies",
          description: "Real-world success stories",
          href: "/resources/case-studies",
        },
        {
          title: "Careers",
          description: "Join our team and grow with us",
          href: "/careers",
        },
      ],
    },
  },
  {
    label: "About",
    href: "/about",
    megaMenu: {
      layout: "simple",
      groups: [],
      simpleItems: [
        {
          title: "About Us",
          description: "Decoded: Innovate. Collaborate. Build.",
          href: "/about",
        },
        {
          title: "Culture",
          description: "Behind the scenes at Asti Infotech",
          href: "/about/culture",
        },
        {
          title: "Team",
          description: "The talent building bold solutions",
          href: "/about/team",
        },
        {
          title: "Join Us",
          description: "Open positions and roles at Asti Infotech",
          href: "/careers",
        },
      ],
    },
  },
];
