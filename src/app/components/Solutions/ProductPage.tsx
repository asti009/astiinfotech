"use client";

import Link from "next/link";
import { Icon } from "@iconify/react";

interface Feature {
  title: string;
  description: string;
  icon: string;
}

interface Stat {
  value: string;
  label: string;
}

interface ProductPageProps {
  name: string;
  tagline: string;
  description: string;
  heroImage?: string;
  features: Feature[];
  stats?: Stat[];
  useCases?: string[];
  integrations?: string[];
  externalUrl?: string;
  beforeCta?: React.ReactNode;
}

const ProductPage: React.FC<ProductPageProps> = ({
  name,
  tagline,
  description,
  heroImage,
  features,
  stats,
  useCases,
  integrations,
  externalUrl,
  beforeCta,
}) => {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-[#f5f5f5] pt-28 pb-16 lg:pt-32 lg:pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="mb-12 lg:mb-16">
            <ol className="flex items-center gap-2 text-sm">
              <li>
                <Link href="/" className="text-gray-500 hover:text-gray-900 transition-colors">
                  Home
                </Link>
              </li>
              <li className="text-gray-400">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </li>
              <li>
                <Link href="/solutions" className="text-gray-500 hover:text-gray-900 transition-colors">
                  Solutions
                </Link>
              </li>
              <li className="text-gray-400">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </li>
              <li>
                <span className="text-gray-900 font-medium">{name}</span>
              </li>
            </ol>
          </nav>

          {/* Hero Content */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
               
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                {name}
              </h1>
              <p className="text-xl lg:text-2xl text-gray-600 mb-4">
                {tagline}
              </p>
              <p className="text-gray-500 mb-8 leading-relaxed">
                {description}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-sm select-none transition-all duration-300 ease-in-out border border-black bg-black text-white hover:bg-white hover:text-black font-medium h-12 pl-5 pr-2 text-sm"
                >
                  <span>Request Demo</span>
                  <span className="flex items-center justify-center w-8 h-8 rounded-sm bg-primary transition-colors">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </Link>
                {externalUrl ? (
                  <a
                    href={externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-primary bg-primary/10 text-primary hover:bg-primary hover:text-white font-medium h-12 px-6 text-sm transition-colors"
                  >
                    Visit Website
                    <Icon icon="tabler:external-link" className="w-4 h-4" />
                  </a>
                ) : (
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-gray-300 bg-white text-gray-900 hover:border-gray-900 font-medium h-12 px-6 text-sm transition-colors"
                  >
                    Contact Sales
                  </Link>
                )}
              </div>
            </div>

            {/* Hero Image/Visual */}
            <div className="relative flex items-center justify-center">
              {heroImage ? (
                <div className="relative max-w-sm w-full">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl transform rotate-3"></div>
                  <div className="relative bg-white rounded-xl shadow-2xl overflow-hidden">
                    <img src={heroImage} alt={name} className="w-full h-auto object-contain" />
                  </div>
                </div>
              ) : (
                <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center max-w-sm w-full">
                  <div className="w-20 h-20 rounded-2xl bg-white shadow-lg flex items-center justify-center">
                    <span className="text-3xl font-bold text-primary">{name.charAt(0)}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      {stats && stats.length > 0 && (
        <section className="bg-white py-12 border-b border-gray-100">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl lg:text-4xl font-bold text-gray-900 mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Features Section */}
      <section className="bg-white py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Key Features
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Everything you need to transform your operations and drive growth.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-6 lg:p-8 rounded-2xl border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-gray-100 group-hover:bg-primary/10 flex items-center justify-center mb-5 transition-colors">
                  <Icon icon={feature.icon} className="text-2xl text-gray-600 group-hover:text-primary transition-colors" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      {useCases && useCases.length > 0 && (
        <section className="bg-[#f5f5f5] py-16 lg:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                  Use Cases
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                  See how {name} can transform different aspects of your business operations.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
                >
                  Discuss your use case
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
              <div className="space-y-4">
                {useCases.map((useCase, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 bg-white rounded-xl p-5 border border-gray-100"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-700 font-medium">{useCase}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Integrations Section */}
      {integrations && integrations.length > 0 && (
        <section className="bg-white py-16 lg:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Integrations
              </h2>
              <p className="text-lg text-gray-600">
                Seamlessly connect with your existing tools and systems.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              {integrations.map((integration, index) => (
                <div
                  key={index}
                  className="px-6 py-3 bg-gray-50 rounded-full text-gray-700 font-medium text-sm"
                >
                  {integration}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Custom Section Before CTA */}
      {beforeCta}

      {/* CTA Section */}
      <section className="bg-gray-900 py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              Ready to get started with {name}?
            </h2>
            <p className="text-lg text-gray-300 mb-8">
              Transform your operations today. Schedule a demo with our team to see {name} in action.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-sm select-none transition-all duration-300 ease-in-out border border-white bg-white text-gray-900 hover:bg-transparent hover:text-white font-medium h-12 pl-5 pr-2 text-sm"
              >
                <span>Schedule a Demo</span>
                <span className="flex items-center justify-center w-8 h-8 rounded-sm bg-primary transition-colors">
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </Link>
              <Link
                href="/solutions"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-gray-600 text-white hover:border-white font-medium h-12 px-6 text-sm transition-colors"
              >
                View All Solutions
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ProductPage;
