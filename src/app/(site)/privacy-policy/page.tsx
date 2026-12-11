import { Metadata } from "next";
import HeroSub from "@/app/components/SharedComponent/HeroSub";
import JsonLd from "@/app/components/SEO/JsonLd";
import { generateBreadcrumbSchema, generateWebPageSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/config";

export const metadata: Metadata = {
  title: "Privacy Policy - Data Protection & Information Security",
  description: "Learn how Asti Infotech collects, uses, and protects your personal information. Our commitment to data privacy and security for all users and customers.",
  keywords: [
    "privacy policy",
    "data protection",
    "information security",
    "GDPR compliance",
    "data privacy",
  ],
  openGraph: {
    title: "Privacy Policy | Asti Infotech",
    description: "Learn how Asti Infotech collects, uses, and protects your personal information.",
    url: `${siteConfig.url}/privacy-policy`,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Privacy Policy | Asti Infotech",
    description: "Learn how Asti Infotech collects, uses, and protects your personal information.",
  },
  alternates: {
    canonical: `${siteConfig.url}/privacy-policy`,
  },
};

const PrivacyPolicyPage = () => {
  const breadcrumbLinks = [
    { href: "/", text: "Home" },
    { href: "/privacy-policy", text: "Privacy Policy" },
  ];

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Privacy Policy", url: "/privacy-policy" },
  ];

  const pageSchemas = [
    generateWebPageSchema({
      name: "Privacy Policy",
      description: "Learn how Asti Infotech collects, uses, and protects your personal information.",
      url: "/privacy-policy",
      breadcrumb: breadcrumbs,
    }),
    generateBreadcrumbSchema(breadcrumbs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      <HeroSub
        title="Privacy Policy"
        description="Your privacy is important to us. This policy explains how we collect, use, and protect your information."
        breadcrumbLinks={breadcrumbLinks}
      />
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto lg:max-w-3xl md:max-w-screen-md px-4">
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 mb-8">
              <strong>Last Updated:</strong> December 1, 2026
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. Introduction</h2>
            <p className="text-gray-600 mb-6">
              Asti Infotech Private Limited (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. Information We Collect</h2>
            <p className="text-gray-600 mb-4">We may collect the following types of information:</p>
            <ul className="list-disc pl-6 text-gray-600 mb-6 space-y-2">
              <li><strong>Personal Information:</strong> Name, email address, phone number, company name, and job title when you fill out forms or contact us.</li>
              <li><strong>Usage Data:</strong> Information about how you use our website, including IP address, browser type, pages visited, and time spent on pages.</li>
              <li><strong>Cookies:</strong> Small data files stored on your device to enhance your browsing experience.</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. How We Use Your Information</h2>
            <p className="text-gray-600 mb-4">We use the information we collect to:</p>
            <ul className="list-disc pl-6 text-gray-600 mb-6 space-y-2">
              <li>Provide, operate, and maintain our services</li>
              <li>Respond to your inquiries and provide customer support</li>
              <li>Send you marketing communications (with your consent)</li>
              <li>Improve our website and services</li>
              <li>Comply with legal obligations</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">4. Data Security</h2>
            <p className="text-gray-600 mb-6">
              We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. Our security practices include encryption, secure servers, and regular security assessments.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">5. Data Retention</h2>
            <p className="text-gray-600 mb-6">
              We retain your personal information only for as long as necessary to fulfill the purposes for which it was collected, or as required by applicable laws and regulations.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">6. Your Rights</h2>
            <p className="text-gray-600 mb-4">You have the right to:</p>
            <ul className="list-disc pl-6 text-gray-600 mb-6 space-y-2">
              <li>Access the personal information we hold about you</li>
              <li>Request correction of inaccurate information</li>
              <li>Request deletion of your personal information</li>
              <li>Opt-out of marketing communications</li>
              <li>Withdraw consent where processing is based on consent</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">7. Third-Party Services</h2>
            <p className="text-gray-600 mb-6">
              We may use third-party services for analytics, marketing, and other purposes. These services may collect information about your use of our website. We encourage you to review the privacy policies of these third parties.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">8. Contact Us</h2>
            <p className="text-gray-600 mb-6">
              If you have any questions about this Privacy Policy or our data practices, please contact us at:
            </p>
            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <p className="text-gray-700 font-medium">Asti Infotech Private Limited</p>
              <p className="text-gray-600">Email: info@astiinfotech.com</p>
              <p className="text-gray-600">Address: Ground Floor, Sri Varu Plaza,
Hustle Hub 1905, 1779,
19th Main Rd, 1st Sector,
HSR Layout, Bengaluru,
Karnataka 560102</p>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">9. Changes to This Policy</h2>
            <p className="text-gray-600 mb-6">
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the &quot;Last Updated&quot; date.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default PrivacyPolicyPage;
