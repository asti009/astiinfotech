"use client";

const complianceItems = [
  {
    code: "NPCI",
    title: "National Payments Corporation of India",
    description: "NPCI compliance is critical for UPI-enabled products, payment platforms, wallets, and transaction-led financial systems.",
  },
  {
    code: "FinCEN",
    title: "Financial Crimes Enforcement Network",
    description: "For financial services operating in or serving the US market, FinCEN expectations shape AML controls, suspicious activity monitoring, and customer risk management.",
  },
  {
    code: "BaFin",
    title: "Federal Financial Supervisory Authority",
    description: "BaFin compliance matters for financial products operating in Germany or working with regulated European financial services.",
  },
  {
    code: "PCI DSS",
    title: "Payment Card Industry Data Security Standard",
    description: "PCI DSS is essential for products that store, process, or transmit cardholder data.",
  },
  {
    code: "GDPR",
    title: "General Data Protection Regulation",
    description: "Helps BFSI products protect personal data through consent, access control, privacy, and secure data handling across the EU region.",
  },
  {
    code: "SOC 2",
    title: "System and Organization Controls 2",
    description: "Validates security, availability, confidentiality, and privacy controls for enterprise-grade financial technology platforms.",
  },
  {
    code: "ISO 9001",
    title: "Quality Management System",
    description: "Supports consistent delivery quality, process discipline, documentation, and continuous improvement across BFSI product engineering.",
  },
  {
    code: "ISO 27001",
    title: "Information Security Management System",
    description: "Strengthens information security, risk management, access control, and data protection for regulated financial systems.",
  },
  {
    code: "ISO 20000",
    title: "IT Service Management Standard",
    description: "Supports reliable service delivery, incident management, change control, and operational continuity for production BFSI platforms.",
  },
  {
    code: "RBI",
    title: "Reserve Bank of India Guidelines",
    description: "Essential for Indian banks, NBFCs, and payment service providers operating under RBI regulatory framework.",
  },
];

const BFSICompliance = () => {
  return (
    <section className="bg-gray-50 py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 max-w-3xl">
          <div className="mb-6">
            <span className="m-0 inline-flex items-center gap-2.5 rounded-[2px] border border-gray-200 bg-white px-3 py-1.5 text-[13px] font-medium text-gray-600">
              Highlights
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            BFSI Solutions Built for Regulated Markets
          </h2>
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

export default BFSICompliance;
