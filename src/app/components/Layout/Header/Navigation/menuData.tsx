import { HeaderItem } from "../../../../types/menu";

export const headerData: HeaderItem[] = [
  {
    label: "Solutions",
    href: "/solutions",
    submenu: [
      { label: "IMPRINT - Field Force Monitoring", href: "/solutions/imprint" },
      { label: "AFM - Employee Transport", href: "/solutions/afm" },
      { label: "TRAKOM - School Security", href: "/solutions/trakom" },
      { label: "Video KYC", href: "/solutions/video-kyc" },
      { label: "DialTM - Video Conferencing", href: "/solutions/dialtm" },
      { label: "mShop - Live Video Shopping", href: "/solutions/mshop" },
      { label: "VTMS - Fleet Management", href: "/solutions/vtms" },
      { label: "Workspace Management", href: "/solutions/workspace" },
      { label: "AI Assist - Customer Support", href: "/solutions/ai-assist" },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    submenu: [
      { label: "Healthcare", href: "/industries/healthcare" },
      { label: "Education", href: "/industries/education" },
      { label: "Banking & Finance", href: "/industries/banking-finance" },
      { label: "E-Commerce", href: "/industries/ecommerce" },
      { label: "Logistics & Transport", href: "/industries/logistics" },
      { label: "Manufacturing", href: "/industries/manufacturing" },
    ],
  },
  {
    label: "Resources",
    href: "/resources",
    submenu: [
      { label: "Blog", href: "/blogs" },
      { label: "Case Studies", href: "/resources/case-studies" },
      { label: "Documentation", href: "/documentation" },
      { label: "FAQs", href: "/resources/faqs" },
    ],
  },
  { label: "Contact", href: "/contact" },
];
