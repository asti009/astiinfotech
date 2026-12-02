"use client";

const complianceItems = [
  {
    title: "US Health-Information Safeguards",
    code: "HIPAA",
    description:
      "For applicable covered entities and business associates, define PHI handling, permitted disclosures, access controls, and contractual responsibilities.",
  },
  {
    title: "Healthcare Data Exchange",
    code: "HL7/FHIR",
    description:
      "Use healthcare APIs and messaging standards to connect systems, alongside authentication, authorization, data validation, and monitoring.",
  },
  {
    title: "General Data Protection Regulation",
    code: "GDPR",
    description:
      "Helps healthcare products protect personal data through consent, access control, privacy, and secure data handling across the EU region.",
  },
  {
    title: "System and Organization Controls 2",
    code: "SOC 2",
    description:
      "Validates security, availability, confidentiality, and privacy controls for enterprise-grade healthcare technology platforms.",
  },
  {
    title: "Health Information Technology for Economic and Clinical Health Act",
    code: "HITECH",
    description:
      "Strengthens HIPAA protections through breach notification requirements, business associate accountability, and safeguards for electronic health information.",
  },
  {
    title: "Health IT Certification and Interoperability",
    code: "21st Century Cures",
    description:
      "Guides applicable health IT certification, standardized data exchange, patient access, and information-blocking requirements under the 21st Century Cures Act.",
  },
  {
    title: "Market and Intended-Use Alignment",
    code: "FDA/CE",
    description:
      "Map privacy, clinical-safety, interoperability, and medical-device obligations where relevant to the product and its deployment.",
  },
  {
    title: "Information Security Management",
    code: "ISO 27001",
    description:
      "Certified management system supports information protection, access control, risk management, and incident response.",
  },
  {
    title: "Quality Management System",
    code: "ISO 9001",
    description:
      "Supports consistent delivery quality, process discipline, documentation, and continuous improvement across healthcare product engineering.",
  },
  {
    title: "IT Service Management",
    code: "ITIL",
    description:
      "Service planning, change management, incident handling, and monitoring support controlled production operations.",
  },
];

const HealthcareCompliance = () => {
  return (
    <section className="bg-gray-50 py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 max-w-3xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Healthcare Technology Services Built Around Applicable Compliances
          </h2>
          <p className="text-lg text-gray-600">
            Our healthcare technology services incorporate security and compliance planning from discovery onward. Requirements depend on the market, organization, data, and product&apos;s intended use.
          </p>
        </div>

        {/* Compliance Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {complianceItems.map((item, index) => (
            <div
              key={index}
              className="group bg-white rounded-xl p-5 border border-gray-100 hover:border-primary/20 hover:shadow-lg transition-all duration-300"
            >
              <div className="text-lg font-bold text-primary mb-2">
                {item.code}
              </div>
              <h3 className="text-sm font-semibold text-gray-900 mb-2 line-clamp-2">
                {item.title}
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed line-clamp-4">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HealthcareCompliance;
