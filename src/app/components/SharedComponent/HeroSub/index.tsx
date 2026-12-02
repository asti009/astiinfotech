import React, { FC } from "react";
import Link from "next/link";
import { BreadcrumbLink } from "@/app/types/breadcrumb";

interface HeroSubProps {
  title: string;
  description: string;
  breadcrumbLinks?: BreadcrumbLink[];
}

const HeroSub: FC<HeroSubProps> = ({ title, description, breadcrumbLinks }) => {
  return (
    <section className="bg-white pt-32 pb-16 lg:pt-40 lg:pb-20">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        {breadcrumbLinks && breadcrumbLinks.length > 0 && (
          <nav className="mb-8">
            <ol className="flex items-center gap-2 text-sm">
              {breadcrumbLinks.map((link, index) => (
                <React.Fragment key={index}>
                  {index > 0 && (
                    <li className="text-gray-400">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </li>
                  )}
                  <li>
                    {index === breadcrumbLinks.length - 1 ? (
                      <span className="text-gray-900 font-medium">{link.text}</span>
                    ) : (
                      <Link 
                        href={link.href} 
                        className="text-gray-500 hover:text-gray-900 transition-colors"
                      >
                        {link.text}
                      </Link>
                    )}
                  </li>
                </React.Fragment>
              ))}
            </ol>
          </nav>
        )}

        {/* Hero Content */}
        <div className="max-w-3xl">
          <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-normal text-gray-900 leading-tight mb-6">
            {title}
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSub;
