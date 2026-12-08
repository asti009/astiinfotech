import { Metadata } from "next";
import HeroSub from "@/app/components/SharedComponent/HeroSub";
import { Icon } from "@iconify/react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Financial Reports | Asti Infotech",
  description: "Access Asti Infotech's annual reports and financial disclosures.",
};

const FinancialReportsPage = () => {
  const breadcrumbLinks = [
    { href: "/", text: "Home" },
    { href: "/financial-reports", text: "Financial Reports" },
  ];

  const reports = [
    {
      year: "2025-26",
      title: "Annual Report FY 2025-26",
      description: "Comprehensive annual report including financial statements, director's report, and auditor's report.",
      status: "Coming Soon",
    },
    {
      year: "2024-25",
      title: "Annual Report FY 2024-25",
      description: "Complete financial statements and performance highlights for the fiscal year 2024-25.",
      status: "Available",
    },
    {
      year: "2023-24",
      title: "Annual Report FY 2023-24",
      description: "Financial overview, business performance, and statutory disclosures for FY 2023-24.",
      status: "Available",
    },
    {
      year: "2022-23",
      title: "Annual Report FY 2022-23",
      description: "Annual financial report including balance sheet, profit & loss, and cash flow statements.",
      status: "Available",
    },
  ];

  return (
    <>
      <HeroSub
        title="Financial Reports"
        description="Access our annual reports and financial disclosures for transparency and compliance."
        breadcrumbLinks={breadcrumbLinks}
      />
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto lg:max-w-3xl md:max-w-screen-md px-4">
          {/* Introduction */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Investor Information</h2>
            <p className="text-gray-600 mb-6">
              As a private limited company, Asti Infotech is committed to maintaining transparency with our stakeholders. 
              Below you can access our annual reports and financial documents as required by the Companies Act, 2013.
            </p>
          </div>

          {/* Reports List */}
          <div className="space-y-6 mb-12">
            {reports.map((report, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl p-6 border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon icon="mdi:file-document-outline" className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-lg font-semibold text-gray-900">{report.title}</h3>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          report.status === "Available" 
                            ? "bg-green-100 text-green-700" 
                            : "bg-yellow-100 text-yellow-700"
                        }`}>
                          {report.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">{report.description}</p>
                    </div>
                  </div>
                  {report.status === "Available" && (
                    <button className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm font-medium">
                      <Icon icon="mdi:download" className="w-5 h-5" />
                      Download
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Company Information */}
          <div className="bg-gray-900 rounded-xl p-8 text-white">
            <h3 className="text-xl font-bold mb-4">Company Details</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-gray-400 text-sm mb-1">Company Name</p>
                <p className="font-medium">Asti Infotech Private Limited</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm mb-1">CIN</p>
                <p className="font-medium">U72200KA2015PTC079876</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm mb-1">Registered Office</p>
                <p className="font-medium">Bangalore, Karnataka, India</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm mb-1">Incorporation Date</p>
                <p className="font-medium">2015</p>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-4">
              For investor relations inquiries, please contact:
            </p>
            <Link 
              href="/contact"
              className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
            >
              <span>Contact Us</span>
              <Icon icon="mdi:arrow-right" className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default FinancialReportsPage;
