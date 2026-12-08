import { NextResponse } from 'next/server'

const ServicesData = [
    {
        icon: "solar:smartphone-linear",
        title: "Mobile App Development",
        slug: "mobile-app-development",
        image: "/images/ServiceDetail/MobileAppDevelopment.png",
        description:
            "Build powerful, user-friendly mobile applications for iOS and Android that engage users and drive business growth.",
        detail:
            "Transform your ideas into high-performance mobile applications with our expert development services. We specialize in creating native iOS and Android apps, as well as cross-platform solutions using React Native and Flutter. Our mobile apps are designed with intuitive UIs, smooth animations, and robust backend integrations to ensure seamless user experiences. From initial concept and wireframing to development, testing, and deployment, we guide you through every step of the mobile app journey. Our apps are optimized for performance, security, and scalability, ensuring they meet the demands of modern users.",
        features: [
            {
                title: "Native iOS & Android Development",
                description:
                    "Build platform-specific apps leveraging the full capabilities of iOS and Android ecosystems.",
            },
            {
                title: "Cross-Platform Development",
                description:
                    "Create apps for multiple platforms simultaneously using React Native or Flutter for cost-effective solutions.",
            },
            {
                title: "UI/UX Design",
                description:
                    "Craft intuitive, visually appealing interfaces that enhance user engagement and satisfaction.",
            },
            {
                title: "API Integration",
                description:
                    "Seamlessly connect your mobile app with third-party services, payment gateways, and backend systems.",
            },
            {
                title: "App Store Optimization",
                description:
                    "Optimize your app for better visibility and downloads on Apple App Store and Google Play Store.",
            },
        ],
    },
    {
        icon: "solar:monitor-linear",
        title: "Web App Development",
        slug: "web-app-development",
        image: "/images/ServiceDetail/WebAppDevelopment.png",
        description:
            "Create responsive, scalable web applications that deliver exceptional experiences across all devices and browsers.",
        detail:
            "Develop cutting-edge web applications that power your business operations and customer interactions. Our web development expertise spans from simple websites to complex enterprise applications, using modern technologies like React, Next.js, Angular, and Vue.js. We build progressive web apps (PWAs) that offer native-like experiences, single-page applications (SPAs) for lightning-fast interactions, and full-stack solutions with robust backend architectures. Our web apps are optimized for performance, SEO, and accessibility, ensuring they reach and engage your target audience effectively.",
        features: [
            {
                title: "Frontend Development",
                description:
                    "Build responsive, interactive interfaces using React, Next.js, Angular, or Vue.js frameworks.",
            },
            {
                title: "Backend Development",
                description:
                    "Create robust server-side solutions with Node.js, Python, .NET, or Java for reliable data processing.",
            },
            {
                title: "Progressive Web Apps",
                description:
                    "Develop PWAs that work offline, send push notifications, and provide app-like experiences on web.",
            },
            {
                title: "Database Design",
                description:
                    "Design and implement efficient database architectures using SQL or NoSQL solutions.",
            },
            {
                title: "Cloud Deployment",
                description:
                    "Deploy and scale your web applications on AWS, Azure, or Google Cloud platforms.",
            },
        ],
    },
    {
        icon: "solar:cpu-bolt-linear",
        title: "AI Development",
        slug: "ai-development",
        image: "/images/ServiceDetail/AIDevelopment.png",
        description:
            "Harness the power of artificial intelligence to automate processes, gain insights, and create intelligent solutions.",
        detail:
            "Unlock the transformative potential of AI with our comprehensive development services. We build custom AI solutions including machine learning models, natural language processing systems, computer vision applications, and predictive analytics platforms. Our AI expertise helps businesses automate repetitive tasks, extract valuable insights from data, and create personalized user experiences. From chatbots and virtual assistants to recommendation engines and fraud detection systems, we develop AI solutions that drive efficiency and innovation across industries.",
        features: [
            {
                title: "Machine Learning Models",
                description:
                    "Develop custom ML models for prediction, classification, and pattern recognition tailored to your data.",
            },
            {
                title: "Natural Language Processing",
                description:
                    "Build NLP solutions for sentiment analysis, text extraction, language translation, and chatbots.",
            },
            {
                title: "Computer Vision",
                description:
                    "Create image recognition, object detection, and video analytics solutions for various applications.",
            },
            {
                title: "Predictive Analytics",
                description:
                    "Leverage historical data to forecast trends, behaviors, and outcomes for informed decision-making.",
            },
            {
                title: "AI Integration",
                description:
                    "Integrate AI capabilities into existing systems using APIs from OpenAI, Google AI, or custom models.",
            },
        ],
    },
    {
        icon: "solar:code-square-linear",
        title: "Software Development",
        slug: "software-development",
        image: "/images/ServiceDetail/SoftwareDevelopment.png",
        description:
            "Design and build custom software solutions that streamline operations, improve productivity, and solve complex problems.",
        detail:
            "Create tailored software solutions that address your unique business challenges. Our full-cycle software development services cover everything from requirement analysis and system design to development, testing, and maintenance. We specialize in enterprise software, SaaS platforms, desktop applications, and system integrations. Using agile methodologies and best practices, we deliver high-quality, maintainable code that scales with your business. Our software solutions are built with security, performance, and user experience at the forefront.",
        features: [
            {
                title: "Custom Software Solutions",
                description:
                    "Build bespoke applications tailored to your specific business processes and requirements.",
            },
            {
                title: "Enterprise Applications",
                description:
                    "Develop large-scale enterprise systems for resource planning, workflow automation, and data management.",
            },
            {
                title: "Legacy System Modernization",
                description:
                    "Upgrade and migrate outdated systems to modern architectures while preserving critical functionality.",
            },
            {
                title: "Quality Assurance & Testing",
                description:
                    "Ensure software reliability through comprehensive testing including unit, integration, and performance tests.",
            },
            {
                title: "DevOps & CI/CD",
                description:
                    "Implement automated pipelines for continuous integration, delivery, and deployment of software updates.",
            },
        ],
    },
    {
        icon: "solar:users-group-rounded-linear",
        title: "Offshore Development",
        slug: "offshore-development",
        image: "/images/ServiceDetail/OffshoreDevelopment.png",
        description:
            "Scale your team with dedicated offshore developers who integrate seamlessly and deliver quality results cost-effectively.",
        detail:
            "Extend your development capabilities with our offshore development services. We provide dedicated teams of skilled developers who work as an extension of your in-house team, following your processes and standards. Our offshore model offers significant cost savings without compromising quality, with access to a large pool of talented engineers across various technologies. We handle recruitment, HR, and infrastructure, allowing you to focus on your core business while we deliver exceptional development work. Our teams are experienced in agile methodologies and maintain transparent communication across time zones.",
        features: [
            {
                title: "Dedicated Development Teams",
                description:
                    "Get a fully committed team of developers, designers, and QA engineers dedicated to your project.",
            },
            {
                title: "Staff Augmentation",
                description:
                    "Quickly scale your team with skilled professionals who fill specific skill gaps as needed.",
            },
            {
                title: "Project-Based Development",
                description:
                    "Outsource complete projects with defined scope, timeline, and deliverables to our experienced teams.",
            },
            {
                title: "Technology Expertise",
                description:
                    "Access developers skilled in various technologies including React, Node.js, Python, .NET, and more.",
            },
            {
                title: "Transparent Communication",
                description:
                    "Stay connected with daily standups, regular updates, and collaboration tools for seamless coordination.",
            },
        ],
    },
    {
        icon: "solar:notebook-bookmark-linear",
        title: "EdTech Apps",
        slug: "edtech-apps",
        image: "/images/ServiceDetail/EdTechAppImage.png",
        description:
            "Powerful tools that enhance learning experiences with interactive content, virtual classrooms, and performance tracking.",
        detail:
            "Develop comprehensive EdTech applications designed to transform the learning experience for students and educators. These apps offer seamless integration of multimedia tools, course management systems, real-time communication features, and advanced assessment modules. The platform enables instructors to create personalized lesson plans and interactive quizzes, while students can track their progress and engage with educational materials in a dynamic, user-friendly interface. Features such as video and audio integration, real-time feedback, and gamified learning make these apps ideal for modern classrooms and online learning environments.",
        features: [
            {
                title: "Course Management System",
                description:
                    " Manage courses with multimedia support, helping both students and instructors organize and engage in learning materials.",
            },
            {
                title: "Student Profiles & Progress Tracking",
                description:
                    " Track and manage students' progress with personalized learning paths, enabling educators to provide targeted support.",
            },
            {
                title: "Interactive Quizzes & Exams",
                description:
                    " Create and grade interactive quizzes and exams, providing real-time feedback to students.",
            },
            {
                title: "Video & Audio Integration",
                description:
                    " Incorporate multimedia elements like videos and audio for enhanced learning experiences.",
            },
            {
                title: "Real-Time Chat",
                description:
                    " Enable instant communication between students and instructors for better engagement.",
            },
        ],
    },
    {
        icon: "solar:cart-3-linear",
        title: "eCommerce Apps",
        slug: "ecommerce-apps",
        image: "/images/ServiceDetail/eCommerceImage.png",
        description:
            "Seamlessly manage online stores, process payments, and optimize customer experiences to drive sales and conversions.",
        detail:
            "Create robust, scalable eCommerce applications that cater to the growing demands of online retail. These apps offer a wide range of features such as personalized product recommendations, real-time inventory management, and multi-currency payment gateways. With a focus on providing an intuitive user interface, secure checkout processes, and an integrated shipping solution, these apps are designed to enhance the customer experience. Admins can manage product listings, customer orders, and payment processing with ease, while shoppers benefit from a streamlined and efficient purchasing process that includes customer reviews, wishlists, and order tracking.",
        features: [
            {
                title: "Product Catalog",
                description:
                    "Create a dynamic product catalog with advanced search filters and sorting options to improve customer experience.",
            },
            {
                title: "Secure Checkout Process",
                description:
                    "Offer a secure checkout experience with multiple payment gateways for a seamless transaction process.",
            },
            {
                title: "Inventory Management",
                description:
                    "Track inventory in real-time, ensuring stock levels are always accurate and updated.",
            },
            {
                title: "Customer Reviews & Ratings",
                description:
                    "Allow customers to leave reviews and ratings, building trust and influencing purchasing decisions.",
            },
            {
                title: "Admin Dashboard",
                description:
                    "Manage sales, orders, and customer data easily through a centralized admin dashboard.",
            },
        ],
    },
    {
        icon: "solar:video-frame-replace-linear",
        title: "CRM Apps",
        slug: "crm-apps",
        image: "/images/ServiceDetail/CRMAppsImage.png",
        description:
            "Track leads, manage customer data, and boost engagement with smart tools that streamline sales and support workflows.",
        detail:
            "Build powerful CRM and SaaS solutions that provide businesses with tools to efficiently manage customer relationships, streamline sales processes, and enhance team productivity. These applications allow organizations to track customer interactions, automate lead nurturing workflows, and create targeted marketing campaigns. With features like contact management, sales funnel visualization, and custom reporting, businesses can gain deeper insights into their performance and customer behavior. Integration with popular third-party platforms, real-time collaboration tools, and analytics dashboards further empower teams to improve customer satisfaction and optimize sales strategies.",
        features: [
            {
                title: "Client Database & Segmentation",
                description:
                    "Organize clients and prospects into segments for targeted marketing and effective customer management.",
            },
            {
                title: "Sales Pipeline Management",
                description:
                    "Manage leads and opportunities at various stages of the sales pipeline to ensure smooth transitions.",
            },
            {
                title: "Email Marketing & Automation",
                description:
                    "Automate email campaigns and marketing workflows to nurture leads and drive conversions.",
            },
            {
                title: "Third-Party App Integration",
                description:
                    "Integrate with popular tools like Mailchimp and Salesforce to streamline CRM and SaaS processes.",
            },
            {
                title: "Customizable Reports & Dashboards",
                description:
                    "Generate and customize detailed reports and dashboards to monitor business performance.",
            },
        ],
    },
    {
        icon: "solar:stethoscope-linear",
        title: "Health Apps",
        slug: "health-apps",
        image: "/images/ServiceDetail/HealthAppImage.png",
        description:
            "Empower users to monitor health, book appointments, and access care with secure, user-friendly medical tools and features.",
        detail:
            "Create user-friendly and feature-rich health and fitness applications that motivate users to lead healthier lifestyles. These apps provide a holistic approach to fitness by offering workout logs, nutrition tracking, and personalized fitness goals. Users can track their progress through detailed analytics and receive workout recommendations tailored to their fitness levels and objectives. Integration with wearables such as fitness trackers and smartwatches allows for real-time health monitoring, while social features enable users to connect with a community for added motivation. From step tracking to meal planning, these apps provide everything users need to stay on track with their health journey.",
        features: [
            {
                title: "Workout Logging & Progress Tracking",
                description:
                    "Log exercises and monitor progress to help users reach their fitness goals.",
            },
            {
                title: "Nutrition Tracking & Meal Suggestions",
                description:
                    "Track meals and provide personalized meal suggestions based on the user's health goals.",
            },
            {
                title: "Integration with Wearable Devices",
                description:
                    "Sync with wearable devices like Fitbit and Apple Health to gather more fitness data.",
            },
            {
                title: "Social Features & Community Support",
                description:
                    "Engage with others by sharing progress, challenges, and encouraging social interactions.",
            },
            {
                title: "Health Analytics & Reporting",
                description:
                    "Analyze health data over time and provide reports to track long-term fitness progress.",
            },
        ],
    },
    {
        icon: "solar:chart-square-linear",
        title: "Web Analytics Apps",
        slug: "web-analytics-apps",
        image: "/images/ServiceDetail/WebAnalyticsAppsImage.png",
        description:
            "Gain real-time insights into website traffic, user behavior, and performance to optimize digital strategies and ROI.",
        detail:
            "Design highly secure and intuitive banking and finance applications that empower users to manage their personal finances with ease. These apps enable seamless account management, bill payments, fund transfers, and real-time transaction tracking. Users can monitor their financial health with integrated budgeting tools, investment portfolio tracking, and access to financial insights like credit scores, loan applications, and market data. With a focus on security, the apps incorporate features such as two-factor authentication, biometric login, and encryption to ensure the protection of sensitive user data. Additionally, real-time stock updates, cryptocurrency support, and financial goal setting features make these apps ideal for users seeking to manage their finances efficiently.",
        features: [
            {
                title: "Real-Time User Analytics Dashboard",
                description:
                    "Track visitors, their behavior, and website performance metrics in real-time.",
            },
            {
                title: "Customizable Metrics & Filters",
                description:
                    "Filter and customize the data view to gain more specific insights into website performance.",
            },
            {
                title: "Google Analytics & Third-Party Tool Integration",
                description:
                    "Integrate with tools like Google Analytics to enhance tracking and data collection.",
            },
            {
                title: "Traffic Source Tracking",
                description:
                    "Monitor the sources of your website traffic, such as search engines, social media, and paid campaigns.",
            },
            {
                title: "Heatmap Integration",
                description:
                    "Visualize user interactions on pages with heatmaps to better understand behavior and improve design.",
            },
        ],
    },
    {
        icon: "solar:hand-money-linear",
        title: "Banking Apps",
        slug: "banking-apps",
        image: "/images/ServiceDetail/BankingandFinanceImage.png",
        description:
            "Deliver secure, convenient financial services with features for transactions, account management, and fraud protection.",
        detail:
            "Design secure banking and finance apps to manage accounts, transactions, and investments. Key features include transaction tracking, bill payments, investment portfolios, and credit score management. The apps also ensure security with features like two-factor authentication and real-time market data, providing users with a reliable financial management tool.",
        features: [
            {
                title: "Account & Transaction Management",
                description:
                    "Manage financial accounts and track transactions efficiently from a secure interface.",
            },
            {
                title: "Investment Portfolio Tracking",
                description:
                    "Track investments and portfolio performance in real-time with up-to-date market data.",
            },
            {
                title: "Credit Score & Loan Management",
                description:
                    "Monitor credit scores and apply for loans directly through the app with ease.",
            },
            {
                title: "Real-Time Market Data & Stock Updates",
                description:
                    "Get real-time financial market data and stock updates to make informed investment decisions.",
            },
            {
                title: "Security Features",
                description:
                    "Protect user data with advanced security features, including two-factor authentication and encryption.",
            },
        ],
    },
];

export const GET = () => {
    return NextResponse.json({
        ServicesData,
    })
}