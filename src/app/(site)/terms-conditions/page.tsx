import { Metadata } from "next";
import HeroSub from "@/app/components/SharedComponent/HeroSub";
import JsonLd from "@/app/components/SEO/JsonLd";
import { generateBreadcrumbSchema, generateWebPageSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/config";

export const metadata: Metadata = {
  title: "Terms & Conditions - Service Agreement & Usage Policy",
  description: "Read the terms and conditions for using Asti Infotech's website and services. Understand our service agreement, usage policies, and legal guidelines.",
  keywords: [
    "terms and conditions",
    "service agreement",
    "usage policy",
    "legal terms",
    "user agreement",
  ],
  openGraph: {
    title: "Terms & Conditions | Asti Infotech",
    description: "Read the terms and conditions for using Asti Infotech's website and services.",
    url: `${siteConfig.url}/terms-conditions`,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Terms & Conditions | Asti Infotech",
    description: "Read the terms and conditions for using Asti Infotech's website and services.",
  },
  alternates: {
    canonical: `${siteConfig.url}/terms-conditions`,
  },
};

const TermsConditionsPage = () => {
  const breadcrumbLinks = [
    { href: "/", text: "Home" },
    { href: "/terms-conditions", text: "Terms & Conditions" },
  ];

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Terms & Conditions", url: "/terms-conditions" },
  ];

  const pageSchemas = [
    generateWebPageSchema({
      name: "Terms & Conditions",
      description: "Read the terms and conditions for using Asti Infotech's website and services.",
      url: "/terms-conditions",
      breadcrumb: breadcrumbs,
    }),
    generateBreadcrumbSchema(breadcrumbs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      <HeroSub
        title="Terms & Conditions"
        description="Please read these terms carefully before using our website and services."
        breadcrumbLinks={breadcrumbLinks}
      />
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto lg:max-w-3xl md:max-w-screen-md px-4">
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 mb-8">
              <strong>Last Updated:</strong> December 1, 2026
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. Acceptance of Terms</h2>
            <p className="text-gray-600 mb-6">
              By accessing and using the Asti Infotech website and services, you accept and agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our services.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. Services</h2>
            <p className="text-gray-600 mb-6">
              Asti Infotech provides software development, technology consulting, and related services. The specific terms of any engagement will be outlined in a separate agreement or statement of work.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. Intellectual Property</h2>
            <p className="text-gray-600 mb-6">
              All content on this website, including text, graphics, logos, images, and software, is the property of Asti Infotech or its licensors and is protected by intellectual property laws. You may not reproduce, distribute, or create derivative works without our prior written consent.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">4. User Responsibilities</h2>
            <p className="text-gray-600 mb-4">When using our services, you agree to:</p>
            <ul className="list-disc pl-6 text-gray-600 mb-6 space-y-2">
              <li>Provide accurate and complete information</li>
              <li>Use our services only for lawful purposes</li>
              <li>Not interfere with or disrupt our services</li>
              <li>Not attempt to gain unauthorized access to our systems</li>
              <li>Comply with all applicable laws and regulations</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">5. Confidentiality</h2>
            <p className="text-gray-600 mb-6">
              Both parties agree to maintain the confidentiality of any proprietary or sensitive information shared during the course of our business relationship. This obligation continues even after the termination of services.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">6. Limitation of Liability</h2>
            <p className="text-gray-600 mb-6">
              To the maximum extent permitted by law, Asti Infotech shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or relating to your use of our services.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">7. Indemnification</h2>
            <p className="text-gray-600 mb-6">
              You agree to indemnify and hold harmless Asti Infotech, its officers, directors, employees, and agents from any claims, damages, or expenses arising from your use of our services or violation of these terms.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">8. Termination</h2>
            <p className="text-gray-600 mb-6">
              We reserve the right to terminate or suspend your access to our services at any time, without prior notice, for conduct that we believe violates these terms or is harmful to other users, us, or third parties.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">9. Governing Law</h2>
            <p className="text-gray-600 mb-6">
              These Terms and Conditions shall be governed by and construed in accordance with the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts in Bangalore, Karnataka.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">10. Contact Information</h2>
            <p className="text-gray-600 mb-6">
              For any questions regarding these Terms and Conditions, please contact us at:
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

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">11. Changes to Terms</h2>
            <p className="text-gray-600 mb-6">
              We reserve the right to modify these Terms and Conditions at any time. Changes will be effective immediately upon posting on this page. Your continued use of our services constitutes acceptance of the modified terms.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default TermsConditionsPage;
