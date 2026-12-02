"use client";

const HealthcareServices = () => {
  return (
    <section className="bg-gray-900 py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-4xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-2 h-2 rounded-full bg-primary" />
            <span className="text-sm font-medium text-gray-400 tracking-wider uppercase">
              Healthcare Product Engineering Services
            </span>
          </div>
          <p className="text-xl sm:text-2xl text-gray-300 leading-relaxed">
            Our healthcare product engineering services help providers, payers, digital health companies, and life sciences teams build, modernize, and connect platforms across care delivery, patient engagement, clinical operations, and AI-enabled workflows.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HealthcareServices;
