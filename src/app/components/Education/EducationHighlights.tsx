"use client";

const highlights = [
  {
    title: "Student Tracking & Safety",
    description: "Complete school security solution with RFID-based attendance, real-time location tracking, geofencing, and emergency SOS alerts.",
    outcome: "90% reduction in safety incidents across 500+ schools.",
    outcomeLabel: "Outcome",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: "Parent Communication App",
    description: "Mobile app for parents with real-time bus tracking, attendance notifications, school announcements, and direct messaging with teachers.",
    outcome: "98% parent satisfaction with communication.",
    outcomeLabel: "Outcome",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: "School Bus Management",
    description: "Fleet management for school buses with route optimization, driver behavior monitoring, fuel tracking, and maintenance alerts.",
    outcome: "25% reduction in transport costs.",
    outcomeLabel: "Outcome",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
      </svg>
    ),
  },
  {
    title: "Virtual Classroom Platform",
    description: "Video conferencing for online classes, virtual PTMs, and remote learning sessions with recording, whiteboard, and breakout rooms.",
    outcome: "Seamless hybrid learning for 1M+ students.",
    outcomeLabel: "Outcome",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: "Campus Security & Access",
    description: "Visitor management, access control, CCTV integration, and security alerts for safe campus operations.",
    outcome: "Complete campus security with audit trails.",
    outcomeLabel: "Outcome",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
  },
  {
    title: "School ERP & Administration",
    description: "Complete school management system for admissions, fees, attendance, examinations, timetables, and HR management.",
    outcome: "60% reduction in administrative workload.",
    outcomeLabel: "Outcome",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
];

const EducationHighlights = () => {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-3xl">
          <div className="mb-6">
            <span className="m-0 inline-flex items-center gap-2.5 rounded-[2px] border border-gray-200 bg-gray-50 px-3 py-1.5 text-[13px] font-medium text-gray-600">
              Highlights
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Where Education Teams Need Us Most
          </h2>
          <p className="text-lg text-gray-600">
            Comprehensive EdTech solutions across student safety, parent engagement, transport management, virtual learning, and campus operations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {highlights.map((highlight, index) => (
            <div
              key={index}
              className="group bg-gray-50 rounded-2xl p-6 lg:p-8 hover:bg-white hover:shadow-xl border border-transparent hover:border-gray-100 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-white transition-colors">
                {highlight.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {highlight.title}
              </h3>
              <p className="text-gray-600 leading-relaxed mb-5">
                {highlight.description}
              </p>
              
              <div className="pt-5 border-t border-gray-200">
                <span className="inline-block text-xs font-semibold text-primary uppercase tracking-wider mb-2">
                  {highlight.outcomeLabel}
                </span>
                <p className="text-sm font-medium text-gray-900">
                  {highlight.outcome}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationHighlights;
