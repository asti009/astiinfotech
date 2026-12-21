import { HeaderItem } from "../../../../types/menu";

export const headerData: HeaderItem[] = [
  {
    label: "Asti AI",
    href: "/solutions/asti-ai",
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
          title: "ASTI AI",
          description: "Intelligent enterprise automation platform",
          href: "/solutions/asti-ai",
          isNew: true,
        },
         {
          title: "AFM - Employee Transportation",
          description: "Manage employee transport efficiently",
          href: "/solutions/afm",
        },
        {
          title: "IMPRINT",
          description: "Field force performance monitoring",
          href: "/solutions/imprint",
        },
        {
          title: "TRAKOM - School Bus Tracking",
          description: "Real-time tracking for school buses",
          href: "/solutions/trakom",
        },
       
        // {
        //   title: "mShop – Video Shopping",
        //   description: "Live video shopping experiences",
        //   href: "/solutions/mshop",
        // },
        {
          title: "RFID Attendance Management",
          description: "Automated attendance using RFID",
          href: "/solutions/trakom#rfid-attendance",
         
        },
        {
          title: "Automated Meal Management",
          description: "Meal management for workplaces",
          href: "/solutions/afm#meal-management",
          isNew: true,
        },
        {
          title: "AI Assist",
          description: "24×7 intelligent customer support",
          href: "https://imprintai.astiinfotech.com/chat",
          external: true,
        },
        // {
        //   title: "Driver Drowsiness Detection",
        //   description: "Ensure safety with drowsiness detection",
        //   href: "/solutions/drowsiness-detection",
        // },
        {
          title: "Face Recognition Attendance",
          description: "Advanced facial recognition",
          href: "/solutions/imprint#modules",
        },
        // {
        //   title: "Desk & Parking Management",
        //   description: "Efficient desk and parking allocation",
        //   href: "/solutions/workspace",
        // },
        {
          title: "DialTM – Video Conferencing",
          description: "Reliable video conferencing",
          href: "/solutions/dialtm",
        },
        // {
        //   title: "Video KYC",
        //   description: "Secure video-based KYC verification",
        //   href: "/solutions/video-kyc",
        // },
        // {
        //   title: "School ERP",
        //   description: "ERP for schools",
        //   href: "/solutions/school-erp",
        // },
        {
          title: "Desk & Parking Management",
          description: "Efficient desk and parking allocation",
          href: "/solutions/workspace",
           isNew: true,
        },
        {
          title: "Visitor Management System",
          description: "Digital visitor check-in & badge printing",
          href: "/solutions/vms",
          isNew: true,
        },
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
          title: "Pharma",
          description: "Field force management for pharma sales",
          href: "/industries/healthcare",
        },
        {
          title: "Education",
          description: "EdTech solutions for modern learning",
          href: "/industries/education",
        },
        {
          title: "Banks & NBFCs",
          description: "Field force management for lending operations",
          href: "/industries/banking-finance",
        },
        // {
        //   title: "E-Commerce",
        //   description: "Scalable retail platforms",
        //   href: "/industries/ecommerce",
        // },
        {
          title: "Logistics",
          description: "Fleet tracking & delivery management",
          href: "/industries/logistics",
        },
        {
          title: "Corporate Transport",
          description: "Employee transportation management",
          href: "/industries/corporate-transport",
        },
        // {
        //   title: "Manufacturing",
        //   description: "Industry 4.0 solutions",
        //   href: "/industries/manufacturing",
        // },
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
