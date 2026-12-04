import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getCareerBySlug, getAllCareerSlugs } from "@/lib/wordpress";
import JsonLd from "@/app/components/SEO/JsonLd";
import { generateJobPostingSchema, generateBreadcrumbSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/config";
import Locations from "@/app/components/Home/Locations";

type Props = {
  params: Promise<{ slug: string }>;
};

// Generate static paths for all career posts at build time
export async function generateStaticParams() {
  const slugs = await getAllCareerSlugs();
  return slugs.map((slug) => ({
    slug: slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const career = await getCareerBySlug(slug);

  if (!career) {
    return {
      title: "Job Not Found",
      description: "The requested job posting could not be found.",
    };
  }

  const pageUrl = `${siteConfig.url}/careers/${slug}`;

  return {
    title: `${career.title} - Careers at Asti Infotech`,
    description: career.description || `Apply for ${career.title} position at Asti Infotech.`,
    openGraph: {
      title: `${career.title} - Careers at Asti Infotech`,
      description: career.description || `Apply for ${career.title} position at Asti Infotech.`,
      url: pageUrl,
      type: "website",
      images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: `${career.title} at Asti Infotech` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${career.title} - Careers at Asti Infotech`,
      description: career.description || `Apply for ${career.title} position at Asti Infotech.`,
    },
    alternates: {
      canonical: pageUrl,
    },
  };
}

export default async function CareerDetailPage({ params }: Props) {
  const { slug } = await params;
  const career = await getCareerBySlug(slug);

  if (!career) {
    notFound();
  }

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Careers", url: "/careers" },
    { name: career.title, url: `/careers/${slug}` },
  ];

  const pageSchemas = [
    generateJobPostingSchema({
      title: career.title,
      description: career.description,
      datePosted: career.datePosted,
      employmentType: career.type === "Full-time" ? "FULL_TIME" : 
                      career.type === "Part-time" ? "PART_TIME" :
                      career.type === "Contract" ? "CONTRACTOR" : "FULL_TIME",
      location: career.location,
    }),
    generateBreadcrumbSchema(breadcrumbs),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 pt-32 pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="mb-8">
            <ol className="flex items-center gap-2 text-sm text-gray-400">
              <li>
                <Link href="/" className="hover:text-white transition-colors">Home</Link>
              </li>
              <li>/</li>
              <li>
                <Link href="/careers" className="hover:text-white transition-colors">Careers</Link>
              </li>
              <li>/</li>
              <li className="text-white">{career.title}</li>
            </ol>
          </nav>

          <div className="max-w-4xl">
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              {career.title}
            </h1>
            
            {/* Job Meta */}
            <div className="flex flex-wrap gap-4 mb-8">
              <span className="inline-flex items-center gap-2 bg-white/10 text-white px-4 py-2 rounded-full text-sm">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                {career.department}
              </span>
              <span className="inline-flex items-center gap-2 bg-white/10 text-white px-4 py-2 rounded-full text-sm">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {career.location}
              </span>
              <span className="inline-flex items-center gap-2 bg-white/10 text-white px-4 py-2 rounded-full text-sm">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {career.type}
              </span>
              {career.experience && (
                <span className="inline-flex items-center gap-2 bg-white/10 text-white px-4 py-2 rounded-full text-sm">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                  {career.experience}
                </span>
              )}
            </div>

            {/* Apply Button */}
            <a
              href={`mailto:${career.applyEmail}?subject=Application for ${career.title}`}
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white font-semibold px-8 py-4 rounded-full transition-all"
            >
              Apply Now
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Job Content */}
      <section className="bg-white py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Job Description */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">About This Role</h2>
                <div 
                  className="prose prose-lg max-w-none text-gray-600"
                  dangerouslySetInnerHTML={{ __html: career.content }}
                />
              </div>

              {/* Requirements */}
              {career.requirements && (
                <div className="mb-12">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Requirements</h2>
                  <div 
                    className="prose prose-lg max-w-none text-gray-600"
                    dangerouslySetInnerHTML={{ __html: career.requirements }}
                  />
                </div>
              )}

              {/* Responsibilities */}
              {career.responsibilities && (
                <div className="mb-12">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Responsibilities</h2>
                  <div 
                    className="prose prose-lg max-w-none text-gray-600"
                    dangerouslySetInnerHTML={{ __html: career.responsibilities }}
                  />
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-gray-50 rounded-2xl p-8 sticky top-24">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Job Overview</h3>
                
                <div className="space-y-6">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Department</p>
                    <p className="font-medium text-gray-900">{career.department}</p>
                  </div>
                  
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Location</p>
                    <p className="font-medium text-gray-900">{career.location}</p>
                  </div>
                  
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Employment Type</p>
                    <p className="font-medium text-gray-900">{career.type}</p>
                  </div>
                  
                  {career.experience && (
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Experience</p>
                      <p className="font-medium text-gray-900">{career.experience}</p>
                    </div>
                  )}

                  {career.salaryRange && (
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Salary Range</p>
                      <p className="font-medium text-gray-900">{career.salaryRange}</p>
                    </div>
                  )}
                </div>

                <hr className="my-8 border-gray-200" />

                <a
                  href={`mailto:${career.applyEmail}?subject=Application for ${career.title}`}
                  className="block w-full text-center bg-primary hover:bg-primary/90 text-white font-semibold px-6 py-4 rounded-full transition-all"
                >
                  Apply for this position
                </a>

                <p className="text-sm text-gray-500 text-center mt-4">
                  Or send your resume to{" "}
                  <a href={`mailto:${career.applyEmail}`} className="text-primary hover:underline">
                    {career.applyEmail}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Back to Careers */}
      <section className="bg-gray-50 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Link
            href="/careers"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-primary font-medium transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
            </svg>
            View All Open Positions
          </Link>
        </div>
      </section>

      <Locations />
    </>
  );
}
