"use client";

const highlights = [
  {
    title: "Legacy Modernization",
    description:
      "Banks, NBFCs, and insurers running on OBP, FlexCube, Oracle, or custom monoliths cannot keep pace with market demands. We use phased Strangler Fig modernization to replace legacy components incrementally with fallback safety, rollback capability, and zero-downtime release planning.",
    outcome: "56% latency reduction for a leading Indian bank.",
    outcomeLabel: "Outcome",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
  },
  {
    title: "Payment Orchestration",
    description:
      "Payment products lose revenue when gateway health, routing logic, fraud checks, and reconciliation flows are brittle. We build multi-gateway orchestration with cost-aware routing, retry logic, fraud scoring, fallback paths, and transaction visibility for high-volume payment systems.",
    outcome: "50M+ daily transactions handled across BFSI platforms.",
    outcomeLabel: "Outcome",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    title: "KYC and AML Automation",
    description:
      "Manual KYC processes delay onboarding and create compliance risk. We integrate 13+ KYC providers into a single automated workflow, combining identity verification, sanctions screening, AML rules, risk scoring, and audit logs.",
    outcome: "Approval time reduced from days to minutes, with RBI, FinCEN, and BaFin compliance embedded.",
    outcomeLabel: "Outcome",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
      </svg>
    ),
  },
  {
    title: "Mobile Banking",
    description:
      "Mobile banking users expect instant access, secure sessions, and reliable journeys across onboarding, payments, servicing, and support. We build React Native and Flutter banking products with offline-first flows, biometrics, voice banking, secure session handling, dynamic content, and AI-ready customer experiences.",
    outcome: "Real-time banking features shipped with zero-downtime deployments.",
    outcomeLabel: "Outcome",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: "Security and RASP",
    description:
      "Financial apps face device risk, SIM swaps, account takeover, runtime attacks, and fraud attempts that can break customer trust quickly. We embed RASP, SIM binding, device integrity checks, SSL pinning, encryption, biometrics, fraud controls, and audit trails into sensitive banking, payments, and insurance journeys.",
    outcome: "Production-grade security patterns applied across regulated financial products.",
    outcomeLabel: "Outcome",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: "Observability",
    description:
      "When financial platforms fail silently, teams lose time, customers lose trust, and incidents become harder to control. We set up full-stack monitoring, APM dashboards, tracing, alerting, incident workflows, and performance tuning so product teams can see issues early and resolve them faster.",
    outcome: "99.9% system uptime supported through production monitoring and reliability engineering.",
    outcomeLabel: "Outcome",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
];

const BFSIHighlights = () => {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 max-w-3xl">
          <div className="mb-6">
            <span className="m-0 inline-flex items-center gap-2.5 rounded-[2px] border border-gray-200 bg-gray-50 px-3 py-1.5 text-[13px] font-medium text-gray-600">
              Highlights
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Where BFSI Teams Need Us Most
          </h2>
          <p className="text-lg text-gray-600">
            AI Product engineering depth across the BFSI lifecycle, from modernization and compliance to payments, mobile banking, AI, and post-launch scale.
          </p>
        </div>

        {/* Highlights Grid */}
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
              
              {/* Outcome */}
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

export default BFSIHighlights;
